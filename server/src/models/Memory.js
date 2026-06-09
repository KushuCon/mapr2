// import mongoose from "mongoose";

// const memorySchema = new mongoose.Schema(
//   {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     title: { type: String, required: true, trim: true },
//     body: { type: String, default: "" },
//     place: { type: String, default: "" },
//     date: { type: String, required: true },
//     category: {
//       type: String,
//       enum: ["love", "café", "music", "wander", "frame", "happy", "sad", "depressed", "confused", "grateful", "anxious"],
//       default: "wander",
//     },
//     lat: { type: Number, required: true },
//     lng: { type: Number, required: true },
//     imageUrl: { type: String, default: "" },
//     imagePublicId: { type: String, default: "" },
//     imageDeliveryType: { type: String, enum: ["upload", "authenticated", ""], default: "" },
//     images: [{
//       url: { type: String, default: "" },
//       publicId: { type: String, default: "" },
//       deliveryType: { type: String, enum: ["upload", "authenticated", ""], default: "authenticated" },
//     }],
//     shareToken: { type: String, default: "" },
//   },
//   { timestamps: true }
// );

// memorySchema.index({ userId: 1, createdAt: -1 });
// memorySchema.index({ title: "text", body: "text", place: "text" });

// export default mongoose.model("Memory", memorySchema);

import mongoose from "mongoose";

const memorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    body: { type: String, default: "" },
    place: { type: String, default: "" },
    date: { type: String, required: true },
    category: {
      type: String,
      enum: ["love", "café", "music", "wander", "frame", "happy", "sad", "depressed", "confused", "grateful", "anxious"],
      default: "wander",
    },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    imageUrl: { type: String, default: "" },
    imagePublicId: { type: String, default: "" },
    imageDeliveryType: { type: String, enum: ["upload", "authenticated", "r2", ""], default: "" },
    images: [{
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      deliveryType: { type: String, enum: ["upload", "authenticated", "r2", ""], default: "r2" },
    }],
    shareToken: { type: String, default: "" },
    isPublic: { type: Boolean, default: false }, // ← new: global memories
  },
  { timestamps: true }
);

memorySchema.index({ userId: 1, createdAt: -1 });
memorySchema.index({ isPublic: 1, createdAt: -1 }); // ← for fast global queries
memorySchema.index({ title: "text", body: "text", place: "text" });

export default mongoose.model("Memory", memorySchema);