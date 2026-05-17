import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    email:{
        type:String,
        required: [true, "email is required"],
        unique:true,
        lowercase: true,
        trim: true,
        
    },
    otp:{
        type:Number,
        required: [true, "OTP is required"],
        unique:true,
        trim: true,
    },
  expiresAt: {
        type: Date,
        required: true
    }
},{
    timestamps:true
})

const Otp = mongoose.model("Otp",otpSchema);

export default Otp