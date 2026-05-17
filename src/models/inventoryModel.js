import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({

   variant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProductVariant",
      required: true,
      unique: true,
   },

   product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
   },

   stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
   },

   lowStockAlert: {
      type: Number,
      default: 5,
      min: 0,
   },

}, {
   timestamps: true,
});

const Inventory = mongoose.model(
   "Inventory",
   inventorySchema
);

export default Inventory;