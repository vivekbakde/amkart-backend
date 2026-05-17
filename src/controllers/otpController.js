import OTP from "../models/otpModel.js";
import { mailQueue } from "../queues/mailQueue.js";
import { sendMail } from "../utils/nodemalier.js";

export const createSendOtp = async (email) => {
    // generate 6 digit otp
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // expiry time (5 mins)
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // remove old otp
    await OTP.deleteMany({ email });

    // save new otp
    await OTP.create({
        email,
        otp,
        expiresAt
    });
    console.log("OTP:", otp);
    // await sendMail(email, otp);
    // await mailQueue.add("sendMail",{email,otp});
    // email sending logic here
    return otp;
};


