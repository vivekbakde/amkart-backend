import jwt from "jsonwebtoken";
const JWT_SECRETE = process.env.JWT_SECRETE

export const authMiddleware  = (req,res,next) => {
    try {

    const authToken  = req.headers.authorization 
    const token = authToken.split(" ")[1]
    if(token){
      const isverifed = jwt.verify(token,JWT_SECRETE)
      if(isverifed){
        req.user = isverifed
        next();
      }else{
        res.status(401).json({
            status:"failed",
            message:"User is not authorised"
        })
      }  
    }else{
        res.status(401).json({
            status:"failed",
            message:"User is not authorised"
        })
    }
     } catch (error) {
         return res.status(401).json({
            status: "failed",
            message: "Unauthorized"
        });
    }
}

