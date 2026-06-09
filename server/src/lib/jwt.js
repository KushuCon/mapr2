import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = "echo_token";
const MAX_AGE = 30 * 24 * 60 * 60 * 1000; // 30 days in ms

export const signToken = (userId) =>
  jwt.sign({ id: userId }, SECRET, { expiresIn: "30d" });

export const verifyToken = (token) =>
  jwt.verify(token, SECRET);

// Sets a secure httpOnly cookie on the response
export const setTokenCookie = (res, userId) => {
  const token = signToken(userId);
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,          // JS can't touch this — XSS protection
    secure: process.env.NODE_ENV === "production", // HTTPS only in prod
    sameSite: "none",      // CSRF protection
    maxAge: MAX_AGE,
  });
  return token;
};

// Clears the cookie on logout
export const clearTokenCookie = (res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
  });
};

export { COOKIE_NAME };