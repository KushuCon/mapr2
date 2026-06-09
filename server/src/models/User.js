import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    avatar: { type: String, default: "" },
    avatarPublicId: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    pushSubscription: { type: Object, default: null },
    verifyToken:      { type: String, default: "" },
verifyTokenExpiry: { type: Date },
resetToken:       { type: String, default: "" },
resetTokenExpiry: { type: Date },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
userSchema.methods.matchPassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

// Never send password in JSON
userSchema.set("toJSON", {
  transform(_, obj) {
    delete obj.password;
    return obj;
  },
});

export default mongoose.model("User", userSchema);