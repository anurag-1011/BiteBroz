import express from "express";

import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

// POST /api/orders/checkout -> turn the active cart into an order (payment is mocked)
router.post("/checkout", async (req, res) => {
  try {
    const { paymentMethod = "COD" } = req.body;

    const cart = await Cart.findOne({ userId: req.user.id, status: "active" });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      userId: req.user.id,
      items: cart.items,
      totalAmount,
      paymentMethod,
      status: paymentMethod === "COD" ? "pending" : "paid",
    });

    cart.status = "ordered";
    await cart.save();

    res.json({ order });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Checkout failed" });
  }
});

// GET /api/orders -> the user's orders, newest first
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ data: orders });
  } catch (err) {
    console.error("Orders error:", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

export default router;
