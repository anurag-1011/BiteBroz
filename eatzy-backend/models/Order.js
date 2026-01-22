// eatzy-backend/models/Order.js
import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" },
    name: String,
    price: Number,
    quantity: Number
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [OrderItemSchema],
    totalAmount: Number,
    paymentMethod: {
      type: String,
      enum: ["COD", "CARD", "UPI"],
      default: "COD"
    },
    status: {
      type: String,
      enum: ["pending", "paid", "delivered", "cancelled"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", OrderSchema);
