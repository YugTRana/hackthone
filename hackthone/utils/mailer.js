const nodemailer = require("nodemailer");

// Create standard transporter
// Uses environment variables if present, otherwise falls back to a dummy setup
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.mailtrap.io",
  port: parseInt(process.env.SMTP_PORT, 10) || 2525,
  auth: {
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || ""
  }
});

/**
 * Send OTP Verification Email
 * @param {string} toEmail - Recipient email
 * @param {string} otp - 6-digit OTP code
 */
const sendOtpEmail = async (toEmail, otp) => {
  const mailOptions = {
    from: '"Shiv Furniture System" <noreply@shivfurniture.local>',
    to: toEmail,
    subject: "Password Reset - OTP Verification Code",
    text: `Your One-Time Password (OTP) for resetting your password is: ${otp}\n\nThis code is valid for 5 minutes. If you did not request this, please ignore this email.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #143109; text-align: center;">Shiv Furniture Password Recovery</h2>
        <p>Hello,</p>
        <p>We received a request to reset your password. Use the following One-Time Password (OTP) to verify your account:</p>
        <div style="text-align: center; margin: 30px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 4px; color: #1f2937; background: #f3f4f6; padding: 10px 24px; border-radius: 6px; border: 1px solid #d1d5db;">
            ${otp}
          </span>
        </div>
        <p>This code is valid for <strong>5 minutes</strong>. If you did not request a password reset, you can safely ignore this email.</p>
        <hr style="border: 0; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        <p style="font-size: 12px; color: #6b7280; text-align: center;">
          This is an automated system message. Please do not reply.
        </p>
      </div>
    `
  };

  // Always log code directly to terminal console for local developers to test easily
  console.log("--------------------------------------------------");
  console.log(`📨 [MAIL DISPATCH] TO: ${toEmail}`);
  console.log(`🔑 OTP VERIFICATION CODE: ${otp}`);
  console.log("--------------------------------------------------");

  // If credentials exist, send real email
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      await transporter.sendMail(mailOptions);
      console.log(`✅ Real email sent successfully to ${toEmail}`);
    } catch (err) {
      console.error("❌ Failed to send email via SMTP transporter:", err);
    }
  } else {
    console.log("ℹ️ SMTP credentials not set in .env. Logged to console instead.");
  }
};

module.exports = {
  sendOtpEmail
};
