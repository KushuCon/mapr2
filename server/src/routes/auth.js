import { Router } from "express";
import User from "../models/User.js";
import { setTokenCookie, clearTokenCookie } from "../lib/jwt.js";
import { protect } from "../middleware/auth.js";
import crypto from "crypto";
import { sendVerificationEmail, sendPasswordResetEmail } from "../lib/email.js";
import { upload, uploadAvatarToR2, getR2SignedUrl, deleteFromR2 } from "../lib/storage.js";

const router = Router();

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(409).json({ message: "Email already registered" });

    // Generate verification token
    const verifyToken = crypto.randomBytes(32).toString("hex");
    const verifyTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24hrs

    const user = await User.create({
  name, email, password,
  verifyToken,
  verifyTokenExpiry,
  isVerified: false,
});

sendVerificationEmail(email, verifyToken).catch(console.error);

// DO NOT set cookie — user must verify email before logging in
res.status(201).json({ message: "Account created! Check your email to verify before signing in." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: "Invalid email or password" });

    if (!user.isVerified)
      return res.status(403).json({ message: "Please verify your email before logging in" });

    setTokenCookie(res, user._id);
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  clearTokenCookie(res);
  res.json({ message: "Logged out" });
});

// GET /api/auth/me — requires token
router.get("/me", protect, (req, res) => {
  res.json(req.user);
});

// GET /api/auth/verify-email?token=xxx
router.get("/verify-email", async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).json({ message: "Token required" });

    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: new Date() }, // not expired
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired verification link" });

    user.isVerified = true;
    user.verifyToken = "";
    user.verifyTokenExpiry = undefined;
    await user.save({ validateModifiedOnly: true });

    res.json({ message: "Email verified! You can now log in." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/forgot-password
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const user = await User.findOne({ email });
    if (!user) return res.json({ message: "If that email exists, a reset link has been sent" });

    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetToken = resetToken;
    user.resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000);
    await user.save({ validateModifiedOnly: true });

    // TEMPORARILY log the error to find what's failing
    sendPasswordResetEmail(email, resetToken).catch(console.error);

    res.json({ message: "If that email exists, a reset link has been sent" });
  } catch (err) {
    console.error("FORGOT PASSWORD ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/reset-password
router.post("/reset-password", async (req, res) => {
  try {
    const { token, password } = req.body;
    if (!token || !password)
      return res.status(400).json({ message: "Token and new password required" });
    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    const user = await User.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: new Date() },
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired reset link" });

    user.password = password; // pre-save hook will hash it
    user.resetToken = "";
    user.resetTokenExpiry = undefined;
    await user.save({ validateModifiedOnly: true });

    res.json({ message: "Password reset successful. You can now log in." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// POST /api/auth/push-subscribe
router.post("/push-subscribe", protect, async (req, res) => {
  try {
    const { subscription } = req.body;
    await User.findByIdAndUpdate(req.user._id, { pushSubscription: subscription });
    res.json({ message: "Subscribed to push notifications" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/auth/vapid-key
router.get("/vapid-key", (req, res) => {
  res.json({ publicKey: process.env.VAPID_PUBLIC_KEY });
});


// POST /api/auth/avatar
router.post("/avatar", protect, upload.single("avatar"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    
    // Delete old avatar if exists
    if (req.user.avatarPublicId) {
  await deleteFromR2(req.user.avatarPublicId).catch(() => {});
}

const key = await uploadAvatarToR2(req.file.buffer, req.file.mimetype);
const avatarUrl = await getR2SignedUrl(key);

const user = await User.findById(req.user._id);
user.avatar = avatarUrl;
user.avatarPublicId = key;
await user.save({ validateModifiedOnly: true });

res.json({ avatar: avatarUrl });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;