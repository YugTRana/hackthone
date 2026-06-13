const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../db");
const { sendOtpEmail } = require("../utils/mailer");

// GET /login - Render login page (Admin or User layout)
router.get("/login", async (req, res) => {
  const token = req.cookies.token;
  if (token) {
    try {
      jwt.verify(token, process.env.JWT_SECRET || "super-secret-key-12345!");
      return res.redirect("/");
    } catch (err) {
      res.clearCookie("token");
    }
  }

  const isAdmin = req.query.admin === "true";
  let successMsg = null;
  if (req.query.signup_success) {
    successMsg = "Account created successfully! Please sign in below.";
  } else if (req.query.reset_success) {
    successMsg = "Password updated successfully. Please sign in with your new password.";
  }

  res.render("login", { error: null, success: successMsg, isAdmin });
});

// POST /login - Handle authentication
router.post("/login", async (req, res) => {
  const { loginId, password, isAdminPortal } = req.body;
  const isAdmin = isAdminPortal === "true";

  if (!loginId || !password) {
    return res.render("login", { 
      error: "Please enter both Login ID and Password.", 
      success: null,
      isAdmin 
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { loginId: loginId.trim() }
    });

    if (!user) {
      return res.render("login", { 
        error: "Invalid Login Id or Password.", 
        success: null,
        isAdmin 
      });
    }

    if (isAdmin && user.role !== "ADMIN") {
      return res.render("login", { 
        error: "Access Denied: You do not have administrator privileges.", 
        success: null,
        isAdmin 
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render("login", { 
        error: "Invalid Login Id or Password.", 
        success: null,
        isAdmin 
      });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || "super-secret-key-12345!",
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    res.redirect("/");
  } catch (error) {
    console.error("Login error:", error);
    res.render("login", { 
      error: "An error occurred. Please try again.", 
      success: null,
      isAdmin 
    });
  }
});

// GET /signup - Render registration page
router.get("/signup", (req, res) => {
  res.render("signup", { error: null });
});

// POST /signup - Handle user registration
router.post("/signup", async (req, res) => {
  const { loginId, email, password, confirmPassword } = req.body;

  if (!loginId || !email || !password || !confirmPassword) {
    return res.render("signup", { error: "All fields are required." });
  }

  const normalizedLoginId = loginId.trim();
  const normalizedEmail = email.toLowerCase().trim();

  if (normalizedLoginId.length < 6 || normalizedLoginId.length > 12) {
    return res.render("signup", { error: "Login ID must be between 6 and 12 characters." });
  }

  if (password !== confirmPassword) {
    return res.render("signup", { error: "Passwords do not match." });
  }

  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  if (password.length <= 8 || !hasLower || !hasUpper || !hasSpecial) {
    return res.render("signup", { 
      error: "Password must be more than 8 characters and contain at least one lowercase letter, one uppercase letter, and one special character." 
    });
  }

  try {
    const existingLogin = await prisma.user.findUnique({
      where: { loginId: normalizedLoginId }
    });
    if (existingLogin) {
      return res.render("signup", { error: "Login ID is already registered." });
    }

    const existingEmail = await prisma.user.findUnique({
      where: { email: normalizedEmail }
    });
    if (existingEmail) {
      return res.render("signup", { error: "Email ID is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: {
        loginId: normalizedLoginId,
        email: normalizedEmail,
        password: hashedPassword,
        name: normalizedLoginId,
        role: "USER"
      }
    });

    res.redirect("/login?signup_success=true");
  } catch (error) {
    console.error("Signup error:", error);
    res.render("signup", { error: "Internal server error. Please try again." });
  }
});

// GET /forgot-password - Recovery page (asks for Email)
router.get("/forgot-password", (req, res) => {
  res.render("forgot-password", { error: null, success: null });
});

// POST /forgot-password - Generate and send OTP code
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.render("forgot-password", { error: "Please enter your Email Address.", success: null });
  }

  const queryEmail = email.toLowerCase().trim();

  try {
    const user = await prisma.user.findUnique({
      where: { email: queryEmail }
    });

    if (!user) {
      return res.render("forgot-password", { 
        error: "No user account was found with that Email Address.", 
        success: null 
      });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiration

    // Save OTP to user record
    await prisma.user.update({
      where: { id: user.id },
      data: {
        otpCode: otp,
        otpExpires: expiresAt
      }
    });

    // Send email containing OTP (logs to console for local testing)
    await sendOtpEmail(user.email, otp);

    // Redirect to Verify OTP page
    res.redirect(`/verify-otp?email=${encodeURIComponent(user.email)}`);
  } catch (error) {
    console.error("Forgot password OTP generation error:", error);
    res.render("forgot-password", { error: "Failed to generate security code. Please try again.", success: null });
  }
});

// GET /verify-otp - OTP verification page
router.get("/verify-otp", async (req, res) => {
  const email = req.query.email;
  if (!email) {
    return res.redirect("/forgot-password");
  }

  // Developer Helper: Fetch the current user's OTP directly from the database for display
  let devOtp = null;
  try {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    });
    if (user && user.otpExpires && user.otpExpires > new Date()) {
      devOtp = user.otpCode;
    }
  } catch (err) {
    console.error("Dev helper fetch error:", err);
  }

  res.render("verify-otp", { error: null, email, devOtp });
});

// POST /verify-otp - Validate verification code
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.render("verify-otp", { error: "Please enter the 6-digit verification code.", email, devOtp: null });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    });

    if (!user || !user.otpCode) {
      return res.render("verify-otp", { error: "Invalid or expired verification code.", email, devOtp: null });
    }

    // Check code match and expiry
    const now = new Date();
    if (user.otpCode !== otp.trim() || user.otpExpires < now) {
      return res.render("verify-otp", { error: "Invalid or expired verification code.", email, devOtp: null });
    }

    // Clear verification codes from user record
    await prisma.user.update({
      where: { id: user.id },
      data: {
        otpCode: null,
        otpExpires: null
      }
    });

    // Authorize reset via a temporary signed token stored in cookies (lasts 10m)
    const resetToken = jwt.sign(
      { id: user.id, purpose: "password-reset" },
      process.env.JWT_SECRET || "super-secret-key-12345!",
      { expiresIn: "10m" }
    );

    res.cookie("reset_token", resetToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 10 * 60 * 1000 // 10 minutes
    });

    res.redirect("/reset-password");
  } catch (error) {
    console.error("Verify OTP error:", error);
    res.render("verify-otp", { error: "Verification failed. Please try again.", email, devOtp: null });
  }
});

// GET /reset-password - Render password reset view
router.get("/reset-password", async (req, res) => {
  const resetToken = req.cookies.reset_token;
  if (!resetToken) {
    return res.redirect("/forgot-password");
  }

  try {
    const decoded = jwt.verify(resetToken, process.env.JWT_SECRET || "super-secret-key-12345!");
    if (decoded.purpose !== "password-reset") {
      res.clearCookie("reset_token");
      return res.redirect("/forgot-password");
    }

    res.render("reset-password", { error: null });
  } catch (error) {
    console.error("Reset password token error:", error);
    res.clearCookie("reset_token");
    res.redirect("/forgot-password");
  }
});

// POST /reset-password - Update password in database
router.post("/reset-password", async (req, res) => {
  const resetToken = req.cookies.reset_token;
  if (!resetToken) {
    return res.redirect("/forgot-password");
  }

  const { password, confirmPassword } = req.body;

  if (!password || !confirmPassword) {
    return res.render("reset-password", { error: "Please enter and confirm your new password." });
  }

  if (password !== confirmPassword) {
    return res.render("reset-password", { error: "Passwords do not match." });
  }

  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  if (password.length <= 8 || !hasLower || !hasUpper || !hasSpecial) {
    return res.render("reset-password", { 
      error: "Password must be more than 8 characters and contain at least one lowercase letter, one uppercase letter, and one special character." 
    });
  }

  try {
    const decoded = jwt.verify(resetToken, process.env.JWT_SECRET || "super-secret-key-12345!");
    if (decoded.purpose !== "password-reset") {
      res.clearCookie("reset_token");
      return res.redirect("/forgot-password");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password in database
    await prisma.user.update({
      where: { id: decoded.id },
      data: { password: hashedPassword }
    });

    // Clear reset authorization cookie
    res.clearCookie("reset_token");
    res.redirect("/login?reset_success=true");
  } catch (error) {
    console.error("Reset password update error:", error);
    res.clearCookie("reset_token");
    res.redirect("/forgot-password");
  }
});

// GET /logout
router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
});

module.exports = router;
