// eatzy-backend/routes/cartRoutes.js
import express from "express";
import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import MenuItem from "../models/MenuItem.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Every cart route requires login
router.use(authMiddleware);

// helper to get or create active cart for user
const getActiveCart = async (userId) => {
  let cart = await Cart.findOne({ userId, status: "active" });

  if (!cart) {
    cart = await Cart.create({ userId, items: [], status: "active" });
  }

  return cart;
};

// GET /api/cart  -> get current user's cart
router.get("/", async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || req.user?.userId;

    const cart = await getActiveCart(userId);
    res.json(cart);
  } catch (err) {
    console.error("GET /api/cart error:", err);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});

// POST /api/cart  -> add item to cart
// body: { menuItemId, quantity }
router.post("/", async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || req.user?.userId;
    const { menuItemId, quantity = 1 } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: "Quantity must be a whole number of 1 or more" });
    }

    const menuItem = mongoose.isValidObjectId(menuItemId)
      ? await MenuItem.findById(menuItemId)
      : null;
    if (!menuItem) {
      return res.status(404).json({ error: "Menu item not found" });
    }

    const cart = await getActiveCart(userId);

    // check if item already in cart
    const existing = cart.items.find((i) => i.menuItemId.toString() === menuItemId);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({
        menuItemId,
        restaurantId: menuItem.restaurantId,
        name: menuItem.name,
        price: menuItem.price,
        quantity,
      });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error("POST /api/cart error:", err);
    res.status(500).json({ error: "Failed to add item to cart" });
  }
});

// PUT /api/cart/:menuItemId  -> update quantity
// body: { quantity }
router.put("/:menuItemId", async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || req.user?.userId;
    const { menuItemId } = req.params;
    const { quantity } = req.body;

    if (!Number.isInteger(quantity)) {
      return res.status(400).json({ error: "Quantity must be a whole number" });
    }

    const cart = await getActiveCart(userId);

    const item = cart.items.find((i) => i.menuItemId.toString() === menuItemId);
    if (!item) {
      return res.status(404).json({ error: "Item not found in cart" });
    }

    if (quantity <= 0) {
      // remove item if quantity <= 0
      cart.items = cart.items.filter((i) => i.menuItemId.toString() !== menuItemId);
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error("PUT /api/cart/:menuItemId error:", err);
    res.status(500).json({ error: "Failed to update cart item" });
  }
});

// DELETE /api/cart/:menuItemId  -> remove a single item
router.delete("/:menuItemId", async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || req.user?.userId;
    const { menuItemId } = req.params;

    const cart = await getActiveCart(userId);
    cart.items = cart.items.filter((i) => i.menuItemId.toString() !== menuItemId);
    await cart.save();

    res.json(cart);
  } catch (err) {
    console.error("DELETE /api/cart/:menuItemId error:", err);
    res.status(500).json({ error: "Failed to remove item from cart" });
  }
});

// DELETE /api/cart  -> clear entire cart
router.delete("/", async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || req.user?.userId;

    const cart = await getActiveCart(userId);
    cart.items = [];
    await cart.save();

    res.json(cart);
  } catch (err) {
    console.error("DELETE /api/cart error:", err);
    res.status(500).json({ error: "Failed to clear cart" });
  }
});

export default router;
