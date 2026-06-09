import "dotenv/config";
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;
const col = db.collection("memories");

// Find ALL old-format memories (anything with latitude field)
const old = await col.find({ latitude: { $exists: true } }).toArray();
console.log(`Found ${old.length} old memories to migrate`);

for (const m of old) {
  // Handle images — multiple old formats
  let imageUrl = "";
  let imagePublicId = "";

  if (m.images && m.images.length > 0) {
    const firstImg = m.images[0];
    imageUrl = firstImg.url || "";
    imagePublicId = firstImg.publicId || firstImg.public_id || "";
  }

  // Handle date — multiple old formats
  const rawDate = m.memoryDate || m.memory_date || m.createdAt;
  const parsedDate = rawDate
    ? new Date(rawDate).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    : "Unknown date";

  // Handle place — reverse geocode from coordinates
  let place = m.location_name || "";
  if (!place) {
    try {
      const r = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${m.latitude}&lon=${m.longitude}&format=json`,
        { headers: { "User-Agent": "EchoMap/1.0" } }
      );
      const geo = await r.json();
      const a = geo.address || {};
      place = [
        a.city || a.town || a.village || a.county || "",
        a.country || "",
      ].filter(Boolean).join(", ") || geo.display_name?.split(",").slice(0, 2).join(",") || "Unknown place";
      // Nominatim rate limit — 1 req/sec
      await new Promise(res => setTimeout(res, 1100));
    } catch {
      place = "Unknown place";
    }
  }

  // Handle category mapping
  const catMap = { general: "wander", love: "love", other: "wander", café: "café", music: "music", frame: "frame" };
  const category = catMap[m.category] || "wander";

  await col.updateOne(
    { _id: m._id },
    {
      $set: {
        lat: m.latitude,
        lng: m.longitude,
        body: m.description || "",
        place,
        date: parsedDate,
        imageUrl,
        imagePublicId,
        category,
      },
      $unset: {
        latitude: "",
        longitude: "",
        description: "",
        username: "",
        memoryDate: "",
        memory_date: "",
        images: "",
        isPublic: "",
        is_public: "",
        location_name: "",
        created_by: "",
        collaborators: "",
        is_locked: "",
        is_sealed: "",
        share_token: "",
        password_hash: "",
        unlock_date: "",
        mood: "",
      },
    }
  );
  console.log(`✅ Migrated: "${m.title}" → ${place}`);
}

console.log("\n✅ All done! Refresh the app.");
await mongoose.disconnect();