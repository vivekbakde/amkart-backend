import nodemailer from "nodemailer"

const  transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});;

export const sendMail = async (email,otp) => {
    try{
    await transport.sendMail({
        from: process.env.MAIL_USER,
        to: email,
        subject: "OTP Verification",
        html: `
            <h2>Your OTP Code</h2>
            <h1>${otp}</h1>
            <p>This OTP will expire in 5 minutes.</p>
            `
    })
    }catch{
        console.log("mail not sent ")
    }
}