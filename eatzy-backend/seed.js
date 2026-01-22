// eatzy-backend/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

import Restaurant from "./models/Restaurant.js";
import MenuItem from "./models/MenuItem.js";

// Local template restaurants BEFORE Mongo cloning
import { restaurants as templateRestaurants } from "./data/restaurants.js";

// ===== UNSPLASH IMAGE BASE URL =====
const UNSPLASH_BASE = "https://source.unsplash.com/800x600/?";

async function seedDatabase() {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🍃 MongoDB connected!");

    console.log("🔥 Clearing old data...");
    await Restaurant.deleteMany({});
    await MenuItem.deleteMany({});

    console.log("🍽 Inserting restaurants...");

    /**
     * IMPORTANT FIX:
     * templateRestaurants = array of ~50 restaurants (auto-generated duplicates)
     * We simply insert them by index and use the SAME index to attach categories.
     *
     * Because NAME MATCHING FAILS ("Burger Hub #1" vs "Burger Hub"),
     * so we instead map categories based on ORIGINAL TEMPLATE POSITION.
     */

    const restaurantDocs = await Restaurant.insertMany(
      templateRestaurants.map((r) => ({
        name: r.name,                // includes #ID automatically
        areaName: r.areaName,
        city: r.city,
        cuisines: r.cuisines,
        avgRating: r.avgRating,
        costForTwo: r.costForTwo,
        deliveryTime: r.deliveryTime,

        // UNIQUE, working Unsplash image
        imageUrl: `${UNSPLASH_BASE}${encodeURIComponent(r.name)}`
      }))
    );

    console.log(`✅ ${restaurantDocs.length} restaurants inserted.`);

    console.log("🍛 Inserting menu items...");

    const menuItemsToInsert = [];

    restaurantDocs.forEach((restaurant, index) => {
      const template = templateRestaurants[index]; // ← correct mapping

      if (!template?.categories) return;

      template.categories.forEach((category) => {
        category.items.forEach((item) => {
          menuItemsToInsert.push({
            restaurantId: restaurant._id,
            categoryTitle: category.title,
            name: item.name,
            description: item.description,
            price: item.price,
            isVeg: item.isVeg,

            // UNIQUE dish images
            imageUrl: `${UNSPLASH_BASE}${encodeURIComponent(item.name)}`
          });
        });
      });
    });

    const insertedMenuItems = await MenuItem.insertMany(menuItemsToInsert);

    console.log(`✅ ${insertedMenuItems.length} menu items inserted.`);
    console.log("🎉 SEEDING COMPLETED SUCCESSFULLY!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error during seeding:", error);
    process.exit(1);
  }
}

seedDatabase();
