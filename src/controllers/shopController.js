import User from "../models/userModel.js"
import Shop from "../models/shopModel.js"

export const createShop = async (req,res) => {
    // Handle POST request for creating a new shop
    try {
     const { shopName, ownerName, address, country, city, state, pincode, gstNumber, idType, idNumber } = req.body;      
     const logo = req.file;
        console.log(logo)
  
     const user = req.user;

    const userData = await User.findById(user.id);
   
    if(userData.isVerified){
        const shopData = await Shop.create({shopName, ownerName, address, country, city, state, pincode, gstNumber, idType, idNumber,isApproved:"pending", user: user.id, logo: logo.path})
        if(shopData){
            res.status(201).json({ message: "Shop created successfully", shop: shopData });
        }

    }else{
       res.status(400).json({ message: "User is not verified" });
    }
   
 } catch (error) {
        console.error("Error creating shop:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}