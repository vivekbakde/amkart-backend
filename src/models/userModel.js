import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:[true,"first name is required"],
        lowercase: true,
        trim: true
    },
    lastName:{
        type:String,
        required:[true,"last name is required"],
        lowercase: true,
        trim: true
    },
    email:{
        type:String,
        required: [true, "email is required"],
        unique:true,
        lowercase: true,
        trim: true,
    
    },
    dialcode:{
        type:String,
        required:[true,"dialCode is required"]
    },
    phone:{
       type: String,
        required: [true, "phone is required"],
        trim: true
    },
    password:{
        type:String,
        required: [true, "password is required"],
        trim: true,
        min:8,
        select:false
    },
    isVerified:{
        type:Boolean,
        default:function(){
            if(this.role === "admin"  ){
                return true
            }
            return false
        }
    },
   
    role:{
        type:String,
        enum:["customer","vendor","admin"],
        default:"customer"
    },
     isApproved:{
        type:Boolean,
        default:function(){
            if(this.role === "customer" || this.role === "admin"  ){
                return true
            }
            return false
        }
    },
},{
    timestamps:true
})

const User = mongoose.model("users",userSchema);

export default User