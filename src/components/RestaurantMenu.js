import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import Shimmer from "./Shimmer";
import RestaurantCategory from "./RestaurantCategories";
import { API_URL } from "../utils/constants";

// Redux → add item to cart
import { addItemToCart } from "../utils/cartSlice";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const dispatch = useDispatch();

  const [menuData, setMenuData] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [showIndex, setShowIndex] = useState(null);
  const [addingItem, setAddingItem] = useState(null); // track loading for a specific item

  // Fetch menu
  useEffect(() => {
    const fetchMenu = async () => {
      setLoadFailed(false);
      try {
        const response = await fetch(`${API_URL}/api/restaurants/${resId}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const json = await response.json();
        setMenuData(json);
      } catch (err) {
        console.error("Menu fetch failed:", err);
        setMenuData(null);
        setLoadFailed(true);
      }
    };

    fetchMenu();
  }, [resId]);

  if (loadFailed)
    return (
      <h1 className="text-2xl font-bold text-center mt-20" role="alert">
        Could not load this menu
      </h1>
    );

  if (!menuData) return <Shimmer />;

  const { restaurant, categories } = menuData;
  if (!restaurant) return <Shimmer />;

  // Add item handler
  const handleAddToCart = async (item) => {
    try {
      setAddingItem(item._id);

      await dispatch(
        addItemToCart({
          menuItemId: item._id,
          quantity: 1,
        })
      ).unwrap();
    } catch (message) {
      alert(message);
    }

    setAddingItem(null);
  };

  return (
    <div className="text-center mb-20">
      <h1 className="font-bold my-6 text-2xl">{restaurant.name}</h1>

      <h3 className="font-bold text-lg">
        {restaurant.cuisines?.join(", ") || "Cuisines N/A"} –{" "}
        {restaurant.costForTwo || "Cost N/A"}
      </h3>

      {/* CATEGORY ACCORDIONS */}
      {categories.map((cat, index) => (
        <RestaurantCategory
          key={cat.title}
          data={{
            title: cat.title,
            items: cat.items,
          }}
          showItems={index === showIndex}
          setShowIndex={() => setShowIndex(index)}
          renderItem={(item) => (
            <div className="flex justify-between items-center p-3 border-b">
              <div className="text-left">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-600">₹{item.price}</p>
              </div>

              <button
                onClick={() => handleAddToCart(item)}
                disabled={addingItem === item._id}
                className={`px-4 py-1 rounded-lg font-semibold text-white 
                  ${addingItem === item._id ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"}`}
              >
                {addingItem === item._id ? "Adding..." : "Add +"}
              </button>
            </div>
          )}
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;
