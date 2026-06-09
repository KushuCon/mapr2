// import { Router } from "express";
// import Memory from "../models/Memory.js";
// import { protect } from "../middleware/auth.js";
// import { upload, cloudinary, getSignedUrl } from "../lib/cloudinary.js";
// import crypto from "crypto";

// const router = Router();

// const ALLOWED_UPDATE_FIELDS = ["title", "body", "place", "date", "category"];
// const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"];

// router.use(protect);

// // GET /api/memories
// router.get("/", async (req, res) => {
//   try {
//     const memories = await Memory.find({ userId: req.user._id }).sort({ createdAt: -1 });

//     const withSignedUrls = memories.map((m) => {
//       const obj = m.toObject();

//       if (obj.imagePublicId) {
//         const deliveryType = obj.imageDeliveryType || "authenticated";
//         obj.imageUrl = getSignedUrl(obj.imagePublicId, deliveryType);
//       } else if (!obj.imageUrl) {
//         obj.imageUrl = "";
//       }

//       if (obj.images?.length) {
//         obj.images = obj.images.map((img) => ({
//           ...img,
//           url: img.publicId ? getSignedUrl(img.publicId, img.deliveryType || "authenticated") : img.url,
//         }));
//       }

//       return obj;
//     });

//     res.json(withSignedUrls);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET /api/memories/search?q=paris&category=love
// router.get("/search", async (req, res) => {
//   try {
//     const { q, category } = req.query;
//     const filter = { userId: req.user._id };

//     if (q) filter.$text = { $search: q };
//     if (category) filter.category = category;

//     const memories = await Memory.find(filter)
//       .sort(q ? { score: { $meta: "textScore" } } : { createdAt: -1 })
//       .limit(50);

//     const withSignedUrls = memories.map((m) => {
//       const obj = m.toObject();
//       if (obj.imagePublicId) {
//         obj.imageUrl = getSignedUrl(obj.imagePublicId, obj.imageDeliveryType || "authenticated");
//       }
//       if (obj.images?.length) {
//         obj.images = obj.images.map((img) => ({
//           ...img,
//           url: img.publicId ? getSignedUrl(img.publicId, img.deliveryType || "authenticated") : img.url,
//         }));
//       }
//       return obj;
//     });

//     res.json(withSignedUrls);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // POST /api/memories
// router.post("/", upload.array("images", 10), async (req, res) => {
//   try {
//     // Validate MIME types for all uploaded files
//     const files = req.files || [];
//     for (const file of files) {
//       if (!ALLOWED_MIME.includes(file.mimetype)) {
//         await cloudinary.v2.uploader.destroy(file.filename).catch(() => {});
//         return res.status(400).json({ message: "Invalid file type. Only JPG, PNG, WebP allowed." });
//       }
//     }

//     const { title, body, place, date, category, lat, lng } = req.body;
//     if (!title || !lat || !lng)
//       return res.status(400).json({ message: "title, lat, lng required" });

//     const images = files.map((f) => ({
//       url: f.path,
//       publicId: f.filename,
//       deliveryType: "authenticated",
//     }));

//     const memory = await Memory.create({
//       userId: req.user._id,
//       title, body, place, date, category,
//       lat: parseFloat(lat),
//       lng: parseFloat(lng),
//       imageUrl: images[0]?.url || "",
//       imagePublicId: images[0]?.publicId || "",
//       imageDeliveryType: images.length ? "authenticated" : "",
//       images,
//     });

//     const obj = memory.toObject();
//     obj.images = (obj.images || []).map((img) => ({
//       ...img,
//       url: img.publicId ? getSignedUrl(img.publicId, "authenticated") : img.url,
//     }));
//     if (obj.imagePublicId) obj.imageUrl = obj.images[0]?.url || "";

//     res.status(201).json(obj);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // PATCH /api/memories/:id
// router.patch("/:id", async (req, res) => {
//   try {
//     const memory = await Memory.findOne({ _id: req.params.id, userId: req.user._id });
//     if (!memory) return res.status(404).json({ message: "Not found" });

//     const safeUpdate = {};
//     for (const field of ALLOWED_UPDATE_FIELDS) {
//       if (req.body[field] !== undefined) safeUpdate[field] = req.body[field];
//     }

//     Object.assign(memory, safeUpdate);
//     await memory.save();
//     res.json(memory);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // DELETE /api/memories/:id
// router.delete("/:id", async (req, res) => {
//   try {
//     const memory = await Memory.findOne({ _id: req.params.id, userId: req.user._id });
//     if (!memory) return res.status(404).json({ message: "Not found" });

//     // Delete all images from Cloudinary
//     if (memory.images?.length) {
//       for (const img of memory.images) {
//         if (img.publicId) {
//           await cloudinary.v2.uploader.destroy(img.publicId, {
//             type: img.deliveryType || "authenticated",
//             invalidate: true,
//           }).catch(() => {});
//         }
//       }
//     } else if (memory.imagePublicId) {
//       // Fallback for old single-image memories
//       await cloudinary.v2.uploader.destroy(memory.imagePublicId, {
//         type: memory.imageDeliveryType || "authenticated",
//         invalidate: true,
//       }).catch(() => {});
//     }

//     await memory.deleteOne();
//     res.json({ message: "Deleted" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // POST /api/memories/:id/share — generate share link
// router.post("/:id/share", async (req, res) => {
//   try {
//     const memory = await Memory.findOne({ _id: req.params.id, userId: req.user._id });
//     if (!memory) return res.status(404).json({ message: "Not found" });

//     if (!memory.shareToken) {
//       memory.shareToken = crypto.randomUUID();
//       await memory.save({ validateModifiedOnly: true });
//     }

//     res.json({ shareToken: memory.shareToken });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET /api/shared/:token — public, no auth
// router.get("/shared/:token", async (req, res) => {
//   try {
//     const memory = await Memory.findOne({ shareToken: req.params.token });
//     if (!memory) return res.status(404).json({ message: "Memory not found or sharing disabled" });

//     const obj = memory.toObject();
//     if (obj.imagePublicId) {
//       obj.imageUrl = getSignedUrl(obj.imagePublicId, obj.imageDeliveryType || "authenticated");
//     }
//     if (obj.images?.length) {
//       obj.images = obj.images.map((img) => ({
//         ...img,
//         url: img.publicId ? getSignedUrl(img.publicId, img.deliveryType || "authenticated") : img.url,
//       }));
//     }
//     delete obj.userId;
//     delete obj.shareToken;
//     delete obj.imagePublicId;

//     res.json(obj);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;


import { Router } from "express";
import Memory from "../models/Memory.js";
import { protect } from "../middleware/auth.js";
import { upload, uploadToR2, getR2SignedUrl, deleteFromR2 } from "../lib/storage.js";
import crypto from "crypto";

const router = Router();

const ALLOWED_UPDATE_FIELDS = ["title", "body", "place", "date", "category"];
const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"];

// ── Helper: sign all image URLs on a memory object ────────────────────────────
async function signMemoryUrls(obj) {
  if (obj.imagePublicId) {
    if (obj.imageDeliveryType === "r2") {
      // New R2 image — generate presigned URL
      obj.imageUrl = await getR2SignedUrl(obj.imagePublicId);
    }
    // Old Cloudinary images — keep existing imageUrl as-is
    // (they'll be migrated by the migration script)
  } else if (!obj.imageUrl) {
    obj.imageUrl = "";
  }

  if (obj.images?.length) {
    obj.images = await Promise.all(obj.images.map(async (img) => ({
      ...img,
      url: img.deliveryType === "r2" && img.publicId
        ? await getR2SignedUrl(img.publicId)
        : img.url, // keep old Cloudinary URL for non-R2 images
    })));
  }
  return obj;
}

// ── Helper: strip private fields for public display ───────────────────────────
function toPublicMemory(obj) {
  const pub = { ...obj };
  delete pub.userId;
  delete pub.shareToken;
  delete pub.imagePublicId;
  delete pub.imageDeliveryType;
  delete pub.date;        // no date shown on global
  // keep: _id, title, body, place, lat, lng, imageUrl, images, category
  return pub;
}

// ── All routes below require auth EXCEPT /global ──────────────────────────────

// GET /api/memories/global — public, no auth, 3 most recent public memories
router.get("/global", async (req, res) => {
  try {
    const memories = await Memory.find({ isPublic: true })
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();

    const result = await Promise.all(memories.map(async (m) => toPublicMemory(await signMemoryUrls(m))));
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── Auth required for everything below ───────────────────────────────────────
router.use(protect);

// GET /api/memories — user's own memories
router.get("/", async (req, res) => {
  try {
    const memories = await Memory.find({ userId: req.user._id }).sort({ createdAt: -1 }).lean();
    const withSignedUrls = await Promise.all(memories.map((m) => signMemoryUrls(m)));
res.json(withSignedUrls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/memories/global-auth — all public memories for logged-in map view
// Returns more fields than the public /global endpoint (used on map)
router.get("/global-auth", async (req, res) => {
  try {
    const memories = await Memory.find({ isPublic: true })
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    const result = await Promise.all(memories.map(async (m) => {
  const obj = await signMemoryUrls(m);
      return {
        _id: obj._id,
        title: obj.title,
        body: obj.body,
        place: obj.place,
        lat: obj.lat,
        lng: obj.lng,
        imageUrl: obj.imageUrl,
        images: obj.images,
        category: obj.category,
        isPublic: true,
      };
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/memories/search
router.get("/search", async (req, res) => {
  try {
    const { q, category } = req.query;
    const filter = { userId: req.user._id };
    if (q) filter.$text = { $search: q };
    if (category) filter.category = category;

    const memories = await Memory.find(filter)
      .sort(q ? { score: { $meta: "textScore" } } : { createdAt: -1 })
      .limit(50)
      .lean();

    const signed = await Promise.all(memories.map((m) => signMemoryUrls(m)));
res.json(signed);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/memories
router.post("/", upload.array("images", 10), async (req, res) => {
  try {
    const files = req.files || [];
    for (const file of files) {
      if (!ALLOWED_MIME.includes(file.mimetype)) {
        // await cloudinary.v2.uploader.destroy(file.filename).catch(() => {});
        return res.status(400).json({ message: "Invalid file type. Only JPG, PNG, WebP allowed." });
      }
    }

    const { title, body, place, date, category, lat, lng, isPublic } = req.body;
    if (!title || !lat || !lng)
      return res.status(400).json({ message: "title, lat, lng required" });

    const images = await Promise.all(files.map(async (f) => {
  const key = await uploadToR2(f.buffer, f.mimetype);
  return { url: "", publicId: key, deliveryType: "r2" };
}));

    const memory = await Memory.create({
      userId: req.user._id,
      title, body, place, date, category,
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      imageUrl: images[0]?.url || "",
      imagePublicId: images[0]?.publicId || "",
      imageDeliveryType: images.length ? "r2" : "",
      images,
      isPublic: isPublic === "true", // comes as string from FormData
    });

    const obj = await signMemoryUrls(memory.toObject());
    res.status(201).json(obj);
  } catch (err) {
  console.error("POST /memories error:", err);
  res.status(500).json({ message: err.message, stack: err.stack });
}
});

// PATCH /api/memories/:id
router.patch("/:id", async (req, res) => {
  try {
    const memory = await Memory.findOne({ _id: req.params.id, userId: req.user._id });
    if (!memory) return res.status(404).json({ message: "Not found" });

    const safeUpdate = {};
    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (req.body[field] !== undefined) safeUpdate[field] = req.body[field];
    }
    // Allow toggling visibility after creation too
    if (req.body.isPublic !== undefined) safeUpdate.isPublic = req.body.isPublic;

    Object.assign(memory, safeUpdate);
    await memory.save();
    res.json(memory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/memories/:id
router.delete("/:id", async (req, res) => {
  try {
    const memory = await Memory.findOne({ _id: req.params.id, userId: req.user._id });
    if (!memory) return res.status(404).json({ message: "Not found" });

    // Delete all images from R2
    if (memory.images?.length) {
      for (const img of memory.images) {
        if (img.publicId) await deleteFromR2(img.publicId).catch(() => {});
      }
    } else if (memory.imagePublicId) {
      await deleteFromR2(memory.imagePublicId).catch(() => {});
    }

    await memory.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/memories/:id/share
router.post("/:id/share", async (req, res) => {
  try {
    const memory = await Memory.findOne({ _id: req.params.id, userId: req.user._id });
    if (!memory) return res.status(404).json({ message: "Not found" });

    if (!memory.shareToken) {
      memory.shareToken = crypto.randomUUID();
      await memory.save({ validateModifiedOnly: true });
    }

    res.json({ shareToken: memory.shareToken });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/shared/:token — public, no auth
router.get("/shared/:token", async (req, res) => {
  try {
    const memory = await Memory.findOne({ shareToken: req.params.token }).lean();
    if (!memory) return res.status(404).json({ message: "Memory not found or sharing disabled" });

    const obj = await signMemoryUrls(memory);
    delete obj.userId;
    delete obj.shareToken;
    delete obj.imagePublicId;

    res.json(obj);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;