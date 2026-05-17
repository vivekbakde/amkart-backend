import mongoose from "mongoose";


const productSchema = new mongoose.Schema({

   name: {
      type: String,
      required: true,
      trim: true,
   },

   category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
   },

   subCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
   },

   brand: {
      type: String,
      required: true,
      trim: true,
   },

   shortDescription: {
      type: String,
      required: true,
      trim: true,
   },

   longDescription: {
      type: String,
      default: "",
   },

   tags: [
      {
         type: String,
         trim: true,
      }
   ],

   images: [
      {
         type: String,
      }
   ],

   isVariant: {
      type: Boolean,
      default: false,
   },

   status: {
      type: String,
      enum: [
         "draft",
         "published",
         "inactive"
      ],
      default: "draft",
   },

   isDeleted: {
      type: Boolean,
      default: false,
   },

   user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
   },

   shop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
   },

}, {
   timestamps: true,
});

const Product = mongoose.model(
   "Product",
   productSchema
);

export default Product;