import Product from "../models/productModel.js";
import ProductVariant from "../models/productVariantModel.js"
import Inventory from "../models/inventoryModel.js";
import mongoose from "mongoose";

export const createproduct = async (req, res) => {
//   const session = await mongoose.startSession();

  try {
    
    const {
      name,
      category,
      subCategory,
      brand,
      shortDescription,
      longDescription,
      tags,
      isVariant,
      status,
      isDeleted,
      user,
      shop,
      variants,
      price,
      sku,
      stock,
      lowstockalert
    } = req.body;

    const productImages = req.files?.images || [];
    const variantImages = req.files?.variantImages || [];

    const imagePaths = productImages.map((img) => img.path);
    // console.log("Product Images:", req.body);
    // Create Product
    const product = await Product.create(
      [
        {
          name,
          category,
          subCategory,
          brand,
          shortDescription,
          longDescription,
          tags,
          isVariant,
          status,
          isDeleted,
          user,
          shop,
          images: imagePaths
          
        }
      ],
    
    );

    const createdProduct = product[0];

    // Parse Variants
    let parsedVariants 
    let variantData 
    if(isVariant === "true" || isVariant === true){
        parsedVariants = JSON.parse(variants);
           variantData = parsedVariants.map((variant) => {
            const images = variant.imageIndexes.map((index) => {
            return variantImages[index]?.path;
            });

            return {
            ...variant,
            images,
            product: createdProduct._id
            };
        });
    }else{

        variantData = [{  product: createdProduct._id,sku, stock, lowstockalert,price,images: imagePaths }];
      
      
    }

    // Create Variants
    const createdVariants = await ProductVariant.insertMany(
      variantData,
     );
    
    // Create Inventory
    const inventoryData = createdVariants.map((variant) => ({
      variant: variant._id,
      product: variant.product,
      stock: variant.stock,
      sku: variant.sku,
      lowStockAlert: variant.lowStockAlert || 0
    }));
 
    await Inventory.insertMany(inventoryData);

    
    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: createdProduct
    });

  } catch (error) {

    // await session.abortTransaction();

    console.error("Create Product Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  } finally {
    // session.endSession();
  }
};