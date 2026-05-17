import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRETE = process.env.JWT_SECRETE
export const hashPassword = async (password) => {
    if(!password){
        throw new Error("Password is required for hashing");
    }
    const saltrounds = 10
    const hashedPassowrd = await bcrypt.hash(password,saltrounds);
    return hashedPassowrd
}

export const generateToken = async (user) => {
    const token = jwt.sign({id:user._id,email:user.email},JWT_SECRETE,{expiresIn:"1d"})
    return token 
} 
