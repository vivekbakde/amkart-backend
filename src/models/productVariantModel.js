import mongoose from "mongoose";

const productVariantSchema = new mongoose.Schema({
    product:{
         type:String,
        id:mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required:true

    },
   // attributes: {
   //    type: Map,
   //    of: String,
   // },
      attributes: {
      type: Map,
      of: [String]
   },
   sku: {
      type: String,
      required: true,
      unique: true,
   },
      stock: {
      type: Number,
      required: true,
   },
    price:{
        type:Number,
        required:true
    },
    images: [String],
  
},{
   timestamps: true,
})


const ProductVariant = mongoose.model(
   "ProductVariant",
   productVariantSchema
);

export default ProductVariant;
