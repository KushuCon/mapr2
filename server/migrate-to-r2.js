import "dotenv/config";
import mongoose from "mongoose";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";

await mongoose.connect(process.env.MONGODB_URI);
const col = mongoose.connection.db.collection("memories");

const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

const BUCKET = process.env.R2_BUCKET;
const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;

// Generate Cloudinary signed URL for authenticated images

async function downloadImage(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to download ${url}: ${res.status}`);
  const buffer = await res.arrayBuffer();
  const contentType = res.headers.get("content-type") || "image/jpeg";
  return { buffer: Buffer.from(buffer), contentType };
}

async function uploadToR2(buffer, contentType) {
  const key = `memories/${randomUUID()}`;
  await s3.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  }));
  return key;
}

// Find all memories with Cloudinary images (not yet migrated to R2)
const toMigrate = await col.find({
  imageDeliveryType: { $in: ["upload", "authenticated"] },
  imagePublicId: { $ne: "" },
}).toArray();

console.log(`Found ${toMigrate.length} memories to migrate`);

let success = 0;
let failed = 0;

for (const memory of toMigrate) {
  try {
    const imageUrl = memory.imageUrl;
    if (!imageUrl) { console.log(`⚠️  Skipping ${memory._id} — no imageUrl`); continue; }

    console.log(`Migrating: "${memory.title}" (${memory._id})`);

    // Download from Cloudinary
    const { buffer, contentType } = await downloadImage(imageUrl);

    // Upload to R2
    const key = await uploadToR2(buffer, contentType);

    // Also migrate images array if exists
    const newImages = [];
    if (memory.images?.length) {
      for (const img of memory.images) {
        if (!img.url || img.deliveryType === "r2") {
          newImages.push(img); // already R2 or no URL
          continue;
        }
        try {
          const { buffer: imgBuf, contentType: imgType } = await downloadImage(img.url);
          const imgKey = await uploadToR2(imgBuf, imgType);
          newImages.push({ url: "", publicId: imgKey, deliveryType: "r2" });
        } catch (imgErr) {
          console.error(`  ⚠️  Failed to migrate image ${img.publicId}:`, imgErr.message);
          newImages.push(img); // keep old
        }
      }
    }

    // Update DB record
    await col.updateOne(
      { _id: memory._id },
      {
        $set: {
          imageUrl: "",           // will be generated on-demand via signed URL
          imagePublicId: key,
          imageDeliveryType: "r2",
          images: newImages,
        }
      }
    );

    console.log(`  ✅ Done → R2 key: ${key}`);
    success++;

    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 200));
  } catch (err) {
    console.error(`  ❌ Failed: ${memory._id} — ${err.message}`);
    failed++;
  }
}

console.log(`\n✅ Migrated: ${success}`);
console.log(`❌ Failed: ${failed}`);
await mongoose.disconnect();