import bcrypt from "bcrypt"
import OTP from "../models/otpModel.js"
import User from "../models/userModel.js"
import { generateToken, hashPassword } from "../utils/auth.js"
import {  createSendOtp } from "./otpController.js"
import Shop from "../models/shopModel.js"


export const registerUser = async (req,res) => {
    const {
         firstName,
         lastName,
         email,
         dialcode,
         phone,
         password,
         type
    } = req.body

    try {
        
        const userExits = await User.findOne({email})
        if(!userExits){
           const generatePass = await hashPassword(password)
           await User.create({
            firstName,lastName,email,dialcode,phone,type,password:generatePass,isVerified:false
           })
          const otp = await createSendOtp(email)
          res.status(201).json({ status: "success", message: "OTP sent" })
        }else{
            res.status(500).json({
                status:"failed",
                message:"user already exits"
            })
        }    
    } catch (error) {
        res.status(500).json({
            status:"failed",
            message:error.message
        })
    }
    
} 

export const verfiyUser = async (req,res) => {
    const {email,otp} = req.body
    try{
        const userExits = await OTP.findOne({email})
        if(userExits){
            if(userExits.otp.toString() === otp){
               let verifyUser  = await User.findOneAndUpdate({email},{isVerified:true},{new:true})
               res.status(200).json({
                status:"Success",
                message:"OTP verifed success fully",
                data:verifyUser
            })
            await OTP.deleteMany({ email });

            }else{
                 res.status(500).json({
                status:"failed",
                message:"OTP does not match"
            })
            }
        }else{
             res.status(500).json({
                status:"failed",
                message:"user does not exits"
            })
        }    
    }    
    catch{
             res.status(500).json({
            status:"failed",
            message:error.message
        })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if user exists
        const userExists = await User.findOne({ email }).select("+password");

        if (!userExists) {
            return res.status(404).json({
                status: "failed",
                message: "User does not exist",
            });
        }

        // Compare password
        const isMatched = await bcrypt.compare(password, userExists.password);

        if (!isMatched) {
            return res.status(401).json({
                status: "failed",
                message: "Invalid password",
            });
        }

        // Generate token
        const token = await generateToken(userExists);

        // Remove password from response
        let userData = userExists.toObject();
        delete userData.password;
        userData.token = token;

       if(userData.role === "vendor"){
        let ShopData = await Shop.findOne({ user: userExists._id });
        userData.shop = ShopData
       }
        
        return res.status(200).json({
            status: "success",
            message: "User logged in successfully",
            data: userData,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: "failed",
            message: "Internal server error",
        });
    }
};

export const resendOtp = async(req,res) => {
    try{
    const {email} = req.body

    const otp = await createSendOtp(email)
    res.status(201).json({ status: "success", message: "OTP sent" })
    }catch (error) {
            res.status(500).json({
            status:"failed",
            message:error
        })   
        }  
}




