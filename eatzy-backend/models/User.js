import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    passwordHash: String,   // ✅ Correct field name
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
