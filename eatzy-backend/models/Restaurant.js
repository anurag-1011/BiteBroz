import mongoose from "mongoose";

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  areaName: String,
  city: String,
  cuisines: [String],
  avgRating: Number,
  costForTwo: String,
  deliveryTime: Number,

  // Remove old Cloudinary ID
  // cloudinaryImageId: String,

  // Use Unsplash image instead
  imageUrl: String,
}, { timestamps: true });

export default mongoose.model("Restaurant", RestaurantSchema);
