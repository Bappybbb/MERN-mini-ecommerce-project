import nodemailer from "nodemailer";
import "dotenv/config";

export const verifyEmail = async (email, token) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailConfiguration = {
      from: process.env.MAIL_USER,
      to: email,
      subject: "Email Verification",
      text: `Click to verify: http://localhost:5173/verify/${token}`,
    };

    await transporter.sendMail(mailConfiguration);
    console.log("Email sent successfully");
  } catch (error) {
    console.log("Email error:", error.message);
  }
};