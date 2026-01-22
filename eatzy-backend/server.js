// eatzy-backend/server.js
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";


dotenv.config();

import Restaurant from "./models/Restaurant.js";
import MenuItem from "./models/MenuItem.js";
import User from "./models/User.js";
import Cart from "./models/Cart.js";
import Order from "./models/Order.js";

import { authMiddleware } from "./middleware/auth.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cartRoutes from "./routes/cartRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);

// ===============================
//  CONNECT TO MONGODB ATLAS
// ===============================
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🍃 MongoDB Atlas connected successfully!");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  }
}
connectDB();

// ===============================
//  HEALTH CHECK
// ===============================
app.get("/", (req, res) => {
  res.send("Eatzy backend API is running 🚀");
});

// ===============================
//  AUTH ROUTES (JWT)
// ===============================

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ error: "Name, email, password required" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already in use" });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, passwordHash });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// CURRENT USER
app.get("/api/auth/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.id).select("-passwordHash");
  res.json(user);
});

// ===============================
//  RESTAURANTS LIST WITH PAGINATION + SORT
//  /api/restaurants?page=1&limit=10&sortBy=avgRating&sortOrder=desc
// ===============================
app.get("/api/restaurants", async (req, res) => {
  try {
    const page = parseInt(req.query.page || "1", 10);
    const limit = parseInt(req.query.limit || "20", 10);
    const sortBy = req.query.sortBy || "name"; // name | avgRating | deliveryTime
    const sortOrder = req.query.sortOrder === "desc" ? -1 : 1;

    const skip = (page - 1) * limit;

    const validSortFields = ["name", "avgRating", "deliveryTime", "createdAt"];
    const sortOptions = {};

    if (validSortFields.includes(sortBy)) {
      sortOptions[sortBy] = sortOrder;
    } else {
      sortOptions["name"] = 1;
    }

    const [restaurants, total] = await Promise.all([
      Restaurant.find().sort(sortOptions).skip(skip).limit(limit),
      Restaurant.countDocuments()
    ]);

    res.json({
      data: restaurants,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    console.error("Restaurant list error:", err);
    res.status(500).json({ error: "Failed to fetch restaurants" });
  }
});

// ===============================
//  SEARCH API (MongoDB)
//  /api/restaurants/search?query=pizza
// ===============================
app.get("/api/restaurants/search", async (req, res) => {
  const query = req.query.query || "";

  try {
    const restaurants = await Restaurant.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { cuisines: { $regex: query, $options: "i" } }
      ]
    }).limit(50);

    res.json({ data: restaurants });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: "Search failed" });
  }
});

// ===============================
//  FILTER API BY RATING
//  /api/restaurants/filter?minRating=4
// ===============================
app.get("/api/restaurants/filter", async (req, res) => {
  const minRating = parseFloat(req.query.minRating || 0);

  try {
    const restaurants = await Restaurant.find({
      avgRating: { $gte: minRating }
    });

    res.json({ data: restaurants });
  } catch (err) {
    console.error("Filter error:", err);
    res.status(500).json({ error: "Filter failed" });
  }
});

// ===============================
//  GET SINGLE RESTAURANT + MENU
// ===============================
app.get("/api/restaurants/:id", async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ error: "Restaurant not found" });
    }

    const items = await MenuItem.find({ restaurantId: restaurant._id });

    // Group items into categories
    const grouped = {};
    items.forEach((item) => {
      if (!grouped[item.categoryTitle]) grouped[item.categoryTitle] = [];
      grouped[item.categoryTitle].push(item);
    });

    const categories = Object.keys(grouped).map((title) => ({
      title,
      items: grouped[title]
    }));

    res.json({
      restaurant,
      categories
    });
  } catch (err) {
    console.error("Menu error:", err);
    res.status(500).json({ error: "Failed to fetch menu" });
  }
});

// ===============================
//  CART ROUTES (PROTECTED)
// ===============================

// Get active cart
app.get("/api/cart", authMiddleware, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id, status: "active" });
  res.json(cart || { items: [] });
});

// Add item to cart
app.post("/api/cart/add", authMiddleware, async (req, res) => {
  try {
    const { menuItemId, quantity = 1 } = req.body;

    const menuItem = await MenuItem.findById(menuItemId);
    if (!menuItem) return res.status(404).json({ error: "Menu item not found" });

    let cart = await Cart.findOne({ userId: req.user.id, status: "active" });
    if (!cart) {
      cart = await Cart.create({
        userId: req.user.id,
        items: []
      });
    }

    const existingItem = cart.items.find(
      (i) => i.menuItemId.toString() === menuItemId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        menuItemId: menuItem._id,
        restaurantId: menuItem.restaurantId,
        name: menuItem.name,
        price: menuItem.price,
        quantity
      });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ error: "Failed to add to cart" });
  }
});

// Clear cart
app.post("/api/cart/clear", authMiddleware, async (req, res) => {
  await Cart.deleteMany({ userId: req.user.id, status: "active" });
  res.json({ success: true });
});

// ===============================
//  ORDERS + "PAYMENT" FLOW (mocked)
// ===============================

// Checkout: convert cart -> order
app.post("/api/orders/checkout", authMiddleware, async (req, res) => {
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
      status: paymentMethod === "COD" ? "pending" : "paid"
    });

    cart.status = "ordered";
    await cart.save();

    res.json({ order });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Checkout failed" });
  }
});

// Get user orders
app.get("/api/orders", authMiddleware, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({
    createdAt: -1
  });
  res.json({ data: orders });
});

// ===============================
//  START SERVER
// ===============================
app.listen(PORT, () => {
  console.log(`Eatzy backend running on http://localhost:${PORT}`);
});
