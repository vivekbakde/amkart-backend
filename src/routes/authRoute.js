import express from "express"
import { login, registerUser, resendOtp, verfiyUser } from "../controllers/authController.js";

const router = express.Router()

router.post("/register", registerUser);
router.post("/verify-otp", verfiyUser);
router.post('/login',login)
router.post('/resend-otp',resendOtp)


export default router;
