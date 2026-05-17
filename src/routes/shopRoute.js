import express from "express"
import { createShop } from "../controllers/shopController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import upload from "../utils/common.js";
const router = express.Router();



router.post('/create',authMiddleware,upload.single('logo'),createShop)







export default router;
