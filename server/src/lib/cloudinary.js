import cloudinary from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import { randomUUID } from "crypto";

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary.v2,
  params: {
    folder: "echomap",
    public_id: () => randomUUID(),
    type: "authenticated",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 1200, crop: "limit", quality: "auto" }],
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
});

// Smart signed URL — handles both old public images and new authenticated ones
// deliveryType: "upload" = old public images, "authenticated" = new private images
export const getSignedUrl = (publicId, deliveryType = "authenticated") => {
  if (!publicId) return "";

  if (deliveryType === "upload") {
    // Old images — were uploaded publicly, generate a signed URL over public delivery
    // This still expires, giving time-limited access even to old images
    return cloudinary.v2.url(publicId, {
      sign_url: true,
      type: "upload",
      expires_at: Math.floor(Date.now() / 1000) + 3600,
    });
  }

  // New images — authenticated delivery
  return cloudinary.v2.url(publicId, {
    sign_url: true,
    type: "authenticated",
    expires_at: Math.floor(Date.now() / 1000) + 3600,
  });
};

export { cloudinary };