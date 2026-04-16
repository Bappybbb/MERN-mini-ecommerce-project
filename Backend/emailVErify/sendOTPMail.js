import nodemailer from "nodemailer";
import "dotenv/config";

const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
                    user: process.env.MAIL_USER,
                    pass: process.env.MAIL_PASS,
          },
});

export const sendOTPMail = async (otp, email) => {
          try {
                    const mailOptions = {
                              from: `"E-commerce App" <${process.env.MAIL_USER}>`,
                              to: email,
                              subject: "Password Reset OTP",
                              html: `
        <div style="font-family: Arial; text-align: center;">
          <h2>Password Reset OTP</h2>
          <p>Your OTP is:</p>
          <h1 style="color: #4CAF50; letter-spacing: 5px;">${otp}</h1>
          <p>This OTP will expire in 5 minutes.</p>
        </div>
      `,
                    };

                    await transporter.sendMail(mailOptions);

                    console.log(`OTP sent to ${email}`);

          } catch (error) {
                    console.log("Email error:", error.message);
                    throw error;
          }
};