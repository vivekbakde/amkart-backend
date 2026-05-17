import mongoose from "mongoose";

const shopSchema = new mongoose.Schema(
  {
    shopName: {
      type: String,
      required: true,
      trim: true,
    },

    ownerName: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    gstNumber: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    idType: {
      type: String,
      enum: ["Aadhar", "PAN", "Driving License"],
      required: true,
    },

    idNumber: {
      type: String,
      required: true,
    },

    isApproved: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    rejectionReason: {
      type: String,
      required: function () {
        return this.isApproved === "rejected";
      },
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    logo:{
        type:String,
        required:true
    }
  },
  {
    timestamps: true,
  }
);

const Shop = mongoose.model("Shop", shopSchema);

export default Shop;