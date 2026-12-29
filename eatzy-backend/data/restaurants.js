// eatzy-backend/data/restaurants.js

// REAL SWIGGY IMAGE IDS (kept for compatibility / fallback if you ever need CDN)
const IMAGE_IDS = {
  burger: "bb7b1f71d234f8d92b33d0f50b2e9c5c",
  pizza: "o8t0uv4jq3bwurezzmku",
  dhaba: "lv6mxhsgf33rwgvswywp",
  health: "jyk1teqafawxhscr7crf",
  chinese: "j7fb4c2kp8dp5xjip9u1"
};

const photo = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

const UNSPLASH_IMAGES = {
  burger: photo("1568901346375-23c9450c58cd"),
  pizza: photo("1565299624946-b28f40a0ae38"),
  dhaba: photo("1585937421612-70a008356fbe"),
  health: photo("1512621776951-a57141f2eefd"),
  chinese: photo("1563245372-f21724e3856d")
};

// Base templates with REAL image IDs + UNSPLASH restaurant images
const baseRestaurants = [
  {
    name: "Burger Hub",
    areaName: "Sector 62",
    city: "Noida",
    cuisines: ["Burgers", "Fast Food"],
    cloudinaryImageId: IMAGE_IDS.burger,
    imageUrl: UNSPLASH_IMAGES.burger,
    avgRating: 4.3,
    costForTwo: "₹250 for two",
    deliveryTime: 25,
    categories: [
      {
        title: "Burgers",
        items: [
          {
            name: "Veg Supreme Burger",
            price: 129,
            isVeg: true,
            description: "Crispy veg patty with cheese and fresh veggies.",
            imageId: IMAGE_IDS.burger // dish images we'll rewire later
          },
          {
            name: "Chicken Crispy Burger",
            price: 159,
            isVeg: false,
            description: "Juicy chicken patty with crunchy lettuce.",
            imageId: IMAGE_IDS.burger
          }
        ]
      },
      {
        title: "Sides",
        items: [
          {
            name: "Masala Fries",
            price: 89,
            isVeg: true,
            description: "Crispy fries tossed in chatpata masala.",
            imageId: IMAGE_IDS.burger
          },
          {
            name: "Cheese Garlic Bread",
            price: 99,
            isVeg: true,
            description: "Toasted bread loaded with garlic and cheese.",
            imageId: IMAGE_IDS.burger
          }
        ]
      }
    ]
  },

  {
    name: "Pizza Plaza",
    areaName: "Gomti Nagar",
    city: "Lucknow",
    cuisines: ["Pizzas", "Italian"],
    cloudinaryImageId: IMAGE_IDS.pizza,
    imageUrl: UNSPLASH_IMAGES.pizza,
    avgRating: 4.5,
    costForTwo: "₹400 for two",
    deliveryTime: 30,
    categories: [
      {
        title: "Veg Pizzas",
        items: [
          {
            name: "Margherita Pizza",
            price: 199,
            isVeg: true,
            description: "Cheesy pizza topped with basil and tomatoes.",
            imageId: IMAGE_IDS.pizza
          },
          {
            name: "Farmhouse Pizza",
            price: 249,
            isVeg: true,
            description: "Loaded with veggies and extra cheese.",
            imageId: IMAGE_IDS.pizza
          }
        ]
      }
    ]
  },

  {
    name: "Desi Dhaba",
    areaName: "Aliganj",
    city: "Lucknow",
    cuisines: ["North Indian", "Thali"],
    cloudinaryImageId: IMAGE_IDS.dhaba,
    imageUrl: UNSPLASH_IMAGES.dhaba,
    avgRating: 4.1,
    costForTwo: "₹300 for two",
    deliveryTime: 35,
    categories: [
      {
        title: "Veg Thali",
        items: [
          {
            name: "Standard Veg Thali",
            price: 179,
            isVeg: true,
            description: "Dal, sabzi, rice, roti, salad and sweet.",
            imageId: IMAGE_IDS.dhaba
          }
        ]
      }
    ]
  },

  {
    name: "Health Bowl Co.",
    areaName: "Indira Nagar",
    city: "Lucknow",
    cuisines: ["Healthy Food", "Salads"],
    cloudinaryImageId: IMAGE_IDS.health,
    imageUrl: UNSPLASH_IMAGES.health,
    avgRating: 4.6,
    costForTwo: "₹350 for two",
    deliveryTime: 20,
    categories: [
      {
        title: "Salad Bowls",
        items: [
          {
            name: "Protein Power Salad",
            price: 249,
            isVeg: true,
            description: "Sprouts, paneer, veggies, and seeds.",
            imageId: IMAGE_IDS.health
          }
        ]
      }
    ]
  },

  {
    name: "Chinese Wok",
    areaName: "Hazratganj",
    city: "Lucknow",
    cuisines: ["Chinese", "Asian"],
    cloudinaryImageId: IMAGE_IDS.chinese,
    imageUrl: UNSPLASH_IMAGES.chinese,
    avgRating: 4.0,
    costForTwo: "₹300 for two",
    deliveryTime: 28,
    categories: [
      {
        title: "Starters",
        items: [
          {
            name: "Veg Manchurian",
            price: 159,
            isVeg: true,
            description: "Crispy veg balls tossed in spicy sauce.",
            imageId: IMAGE_IDS.chinese
          }
        ]
      }
    ]
  }
];

// Deep clone helper
const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

function generateRestaurants(total = 50) {
  const restaurants = [];
  let id = 1;

  while (restaurants.length < total) {
    for (const base of baseRestaurants) {
      if (restaurants.length >= total) break;

      const r = deepClone(base);
      r.id = id.toString();
      r.name = `${r.name} #${id}`;

      restaurants.push(r);
      id++;
    }
  }
  return restaurants;
}

export const restaurants = generateRestaurants();

// List response (full list)
export function buildRestaurantListResponse() {
  const cards = restaurants.map((r) => ({
    info: {
      id: r.id,
      name: r.name,
      areaName: r.areaName,
      city: r.city,
      cuisines: r.cuisines,
      avgRating: r.avgRating,
      cloudinaryImageId: r.cloudinaryImageId,
      imageUrl: r.imageUrl,
      costForTwo: r.costForTwo,
      sla: { deliveryTime: r.deliveryTime }
    }
  }));

  return {
    data: {
      cards: [
        {},
        {
          card: {
            card: {
              gridElements: {
                infoWithStyle: { restaurants: cards }
              }
            }
          }
        }
      ]
    }
  };
}

// List response from a custom array (for search/filter)
export function buildRestaurantListFromArray(list) {
  const cards = list.map((r) => ({
    info: {
      id: r.id,
      name: r.name,
      areaName: r.areaName,
      city: r.city,
      cuisines: r.cuisines,
      avgRating: r.avgRating,
      cloudinaryImageId: r.cloudinaryImageId,
      imageUrl: r.imageUrl,
      costForTwo: r.costForTwo,
      sla: { deliveryTime: r.deliveryTime }
    }
  }));

  return {
    data: {
      cards: [
        {},
        {
          card: {
            card: {
              gridElements: {
                infoWithStyle: { restaurants: cards }
              }
            }
          }
        }
      ]
    }
  };
}

// Menu response
export function buildRestaurantMenuResponse(resId) {
  const r = restaurants.find((x) => x.id === resId);
  if (!r) return null;

  return {
    data: {
      cards: [
        {
          card: {
            card: {
              info: {
                id: r.id,
                name: r.name,
                cuisines: r.cuisines,
                costForTwoMessage: r.costForTwo,
                areaName: r.areaName,
                city: r.city,
                avgRating: r.avgRating,
                sla: { deliveryTime: r.deliveryTime }
              }
            }
          }
        },
        {
          groupedCard: {
            cardGroupMap: {
              REGULAR: {
                cards: r.categories.map((cat) => ({
                  card: {
                    card: {
                      "@type":
                        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                      title: cat.title,
                      itemCards: cat.items.map((item, idx) => ({
                        card: {
                          info: {
                            id: `${r.id}-${idx + 1}`,
                            name: item.name,
                            description: item.description,
                            imageId: item.imageId, // for now, still Swiggy-style
                            isVeg: item.isVeg ? 1 : 0,
                            price: item.price * 100
                          }
                        }
                      }))
                    }
                  }
                }))
              }
            }
          }
        }
      ]
    }
  };
}
