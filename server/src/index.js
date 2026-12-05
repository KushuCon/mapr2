import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import memoryRoutes from "./routes/memories.js";

import { sendPushNotification } from "./lib/push.js";
import User from "./models/User.js";
import Memory from "./models/Memory.js";

const app = express();
app.set("trust proxy", 1); // trust Render's proxy
// ─── Security headers ────────────────────────────────────────────────────────
app.use(helmet());

// ─── CORS — only your frontend can talk to this API ──────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,  // required for cookies to be sent cross-origin
}));

// ─── Cookie parser — must be before routes ───────────────────────────────────
app.use(cookieParser());

// ─── Body parser ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: "1mb" })); // prevents giant JSON body attacks

// ─── Rate limiters ───────────────────────────────────────────────────────────
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 20,                    // max 20 auth attempts per IP per window
  message: { message: "Too many attempts, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});

const memoriesLimiter = rateLimit({
  windowMs: 60 * 1000,  // 1 minute
  max: 60,              // 60 requests per minute per IP
  message: { message: "Too many requests, slow down" },
  standardHeaders: true,
  legacyHeaders: false,
});

app.get("/api/shared/:token", async (req, res) => {
  try {
    const { getR2SignedUrl } = await import("./lib/storage.js");
    const memory = await Memory.findOne({ shareToken: req.params.token });
    if (!memory) return res.status(404).json({ message: "Not found" });
    const obj = memory.toObject();
    if (obj.imagePublicId) obj.imageUrl = await getR2SignedUrl(obj.imagePublicId);
    if (obj.images?.length) {
      obj.images = await Promise.all(obj.images.map(async (img) => ({
        ...img,
        url: img.publicId ? await getR2SignedUrl(img.publicId) : img.url,
      })));
    }
    delete obj.userId; delete obj.shareToken; delete obj.imagePublicId;
    res.json(obj);
  } catch (err) { res.status(500).json({ message: err.message }); }
});


// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/auth", authLimiter, authRoutes);

// Public global memories — no auth needed, used on landing page
// FIND and REMOVE the old block entirely, then REPLACE with:
app.get("/api/memories/global", async (req, res) => {
  try {
    const Memory = (await import("./models/Memory.js")).default;
    const { getR2SignedUrl } = await import("./lib/storage.js");
    const memories = await Memory.find({ isPublic: true }).sort({ createdAt: -1 }).limit(3).lean();
    const result = await Promise.all(memories.map(async (m) => {
      if (m.imagePublicId) m.imageUrl = await getR2SignedUrl(m.imagePublicId);
      if (m.images?.length) {
        m.images = await Promise.all(m.images.map(async (img) => ({
          ...img,
          url: img.publicId ? await getR2SignedUrl(img.publicId) : img.url,
        })));
      }
      delete m.userId; delete m.shareToken; delete m.imagePublicId; delete m.date;
      return m;
    }));
    res.json(result);
  } catch (err) { res.status(500).json({ message: err.message }); }
});


app.use("/api/memories", memoriesLimiter, memoryRoutes);

app.get("/api/health", (_, res) => res.json({ ok: true }));

// ─── DB + Start ──────────────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Server running on http://localhost:${process.env.PORT || 5000}`)
    );

    // Anniversary notifications — runs every day at 9am
    setInterval(async () => {
      const now = new Date();
      if (now.getHours() !== 9) return;

      const users = await User.find({ pushSubscription: { $ne: null } });
      for (const user of users) {
        const memories = await Memory.find({ userId: user._id });
        for (const memory of memories) {
          const created = new Date(memory.createdAt);
          const monthsAgo = (now.getFullYear() - created.getFullYear()) * 12 + (now.getMonth() - created.getMonth());
const sameDay = created.getDate() === now.getDate();
if (sameDay && monthsAgo > 0) {
  await sendPushNotification(user.pushSubscription, {
    title: monthsAgo >= 12
      ? `${Math.floor(monthsAgo / 12)} year${Math.floor(monthsAgo / 12) > 1 ? "s" : ""} ago today`
      : `${monthsAgo} month${monthsAgo > 1 ? "s" : ""} ago today`,
              body: `You were at ${memory.place} — "${memory.title}"`,
              icon: "/icon-192.png",
              url: `/app`,
            });
          }
        }
      }
    }, 60 * 60 * 1000);

  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });


