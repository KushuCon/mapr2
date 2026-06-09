import { verifyToken, COOKIE_NAME } from "../lib/jwt.js";
import User from "../models/User.js";

export async function protect(req, res, next) {
  let token = null;

  // 1. Prefer httpOnly cookie (secure path)
  if (req.cookies?.[COOKIE_NAME]) {
    token = req.cookies[COOKIE_NAME];
  }
  // 2. Fallback: Bearer header (remove this block after full migration)
  else {
    const header = req.headers.authorization;
    if (header?.startsWith("Bearer ")) {
      token = header.split(" ")[1];
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const { id } = verifyToken(token);
    req.user = await User.findById(id).select("-password");
    if (!req.user) return res.status(401).json({ message: "User not found" });
    next();
  } catch {
    res.status(401).json({ message: "Token invalid or expired" });
  }
}