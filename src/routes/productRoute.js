import express from "express"
import { createproduct } from "../controllers/productController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import upload from "../utils/common.js";

const router = express.Router();

router.post("/create", authMiddleware ,  upload.fields([
      { name: "images", maxCount: 10 },
      { name: "variantImages", maxCount: 50 }
   ]),createproduct);


export default router;