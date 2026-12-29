import express from "express";

import MenuItem from "../models/MenuItem.js";
import Restaurant from "../models/Restaurant.js";

const router = express.Router();

// ===============================
//  RESTAURANTS LIST WITH PAGINATION + SORT
//  /api/restaurants?page=1&limit=10&sortBy=avgRating&sortOrder=desc
// ===============================
router.get("/", async (req, res) => {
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
router.get("/search", async (req, res) => {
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
router.get("/filter", async (req, res) => {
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
router.get("/:id", async (req, res) => {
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

export default router;
