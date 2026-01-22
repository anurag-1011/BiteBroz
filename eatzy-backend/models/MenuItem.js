import mongoose from "mongoose";

const MenuItemSchema = new mongoose.Schema({
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" },

  categoryTitle: String,

  name: String,
  description: String,
  price: Number, // store in rupees
  isVeg: Boolean,
  imageUrl: String, // Unsplash-style item images later
}, { timestamps: true });

export default mongoose.model("MenuItem", MenuItemSchema);
