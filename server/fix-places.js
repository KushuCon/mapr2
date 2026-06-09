import "dotenv/config";
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;
const col = db.collection("memories");

// Find all memories with missing/unknown place
const toFix = await col.find({
  $or: [
    { place: { $exists: false } },
    { place: "" },
    { place: "Unknown place" },
  ]
}).toArray();

console.log(`Found ${toFix.length} memories needing a place name`);

for (const m of toFix) {
  if (!m.lat || !m.lng) { console.log(`Skipping ${m.title} — no coords`); continue; }

  try {
    const r = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${m.lat}&lon=${m.lng}&format=json&accept-language=en`,
      { headers: { "User-Agent": "EchoMap/1.0" } }
    );
    const geo = await r.json();
    const a = geo.address || {};

    const city = a.city || a.town || a.village || a.suburb || a.county || a.state_district || "";
    const country = a.country || "";
    const place = [city, country].filter(Boolean).join(", ") || geo.display_name?.split(",").slice(0,2).join(",").trim() || "Unknown place";

    await col.updateOne({ _id: m._id }, { $set: { place } });
    console.log(`✅ "${m.title}" → ${place}`);

    await new Promise(res => setTimeout(res, 1200)); // Nominatim rate limit
  } catch (e) {
    console.log(`❌ Failed for ${m.title}:`, e.message);
  }
}

console.log("\n✅ Done! Restart the app and refresh.");
await mongoose.disconnect();