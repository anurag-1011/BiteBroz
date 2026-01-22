// eatzy-backend/models/Cart.js
import mongoose from "mongoose";

const CartItemSchema = new mongoose.Schema(
  {
    menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
    name: String,        // snapshot of item name
    price: Number,       // snapshot of price (single unit)
    quantity: { type: Number, default: 1, min: 1 }
  },
  { _id: false }
);

const CartSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [CartItemSchema],
    status: {
      type: String,
      enum: ["active", "ordered"],
      default: "active"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Cart", CartSchema);
