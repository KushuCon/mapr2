// server/migrate-images.js
// Run once: node migrate-images.js
// What it does:
// 1. Finds all memories with imageUrl but wrong/missing imagePublicId
// 2. Extracts the publicId from the old imageUrl if needed
// 3. Tags each record as "upload" (old public) or "authenticated" (new private)
//    so the GET route knows which signed URL type to generate

import "dotenv/config";
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGODB_URI);
const col = mongoose.connection.db.collection("memories");

const all = await col.find({
  $or: [
    { imageUrl: { $ne: "" } },
    { imagePublicId: { $ne: "" } }
  ]
}).toArray();

console.log(`Found ${all.length} memories with images to check`);

let fixed = 0;
let skipped = 0;

for (const m of all) {
  // Already tagged as authenticated (new format) — skip
  if (m.imageDeliveryType === "authenticated") { skipped++; continue; }

  // Already tagged as upload (old format) — skip  
  if (m.imageDeliveryType === "upload") { skipped++; continue; }

  // New memory: has a UUID-style publicId (no slashes except folder prefix)
  // Old memory: publicId might be empty, or imageUrl is a full https:// URL

  let publicId = m.imagePublicId || "";
  let deliveryType = "upload"; // assume old = public

  // If imagePublicId is empty but imageUrl has a cloudinary URL, extract publicId from URL
  if (!publicId && m.imageUrl && m.imageUrl.includes("cloudinary.com")) {
    // URL format: https://res.cloudinary.com/{cloud}/image/upload/v{version}/{folder}/{publicId}
    const match = m.imageUrl.match(/\/(?:upload|authenticated)\/(?:s--[^/]+--\/)?v\d+\/(.+)$/);
    if (match) {
      publicId = match[1]; // e.g. "echomap/rcjooo4vg5r5r4e0vqn6"
    }
  }

  // Check if URL contains "authenticated" — means it was already uploaded as private
  if (m.imageUrl && m.imageUrl.includes("/authenticated/")) {
    deliveryType = "authenticated";
  }

  await col.updateOne(
    { _id: m._id },
    {
      $set: {
        imagePublicId: publicId,
        imageDeliveryType: deliveryType,
      }
    }
  );

  console.log(`✅ "${m.title}" → type: ${deliveryType}, publicId: ${publicId || "(empty)"}`);
  fixed++;
}

console.log(`\n✅ Done. Fixed: ${fixed}, Already tagged: ${skipped}`);
await mongoose.disconnect();