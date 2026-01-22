import { useDispatch } from "react-redux";
import { addItemToCart } from "../utils/cartSlice";

const ItemList = ({ items }) => {
  const dispatch = useDispatch();

  const handleAddItems = (item) => {
    dispatch(addItemToCart({ menuItemId: item._id, quantity: 1 }));
 // Now item is simple Mongo object
  };

  const truncateDescription = (description) => {
    if (!description) return "";
    return description.length > 70
      ? description.slice(0, 70) + "..."
      : description;
  };

  return (
    <div className="p-4">
      {items.map((item) => (
        <div
          key={item._id}
          className="flex p-2 m-2 border border-gray-300 rounded-lg bg-white hover:shadow-md transition-shadow duration-200"
        >
          {/* LEFT SIDE — TEXT */}
          <div className="w-8/12 text-left pr-4">
            <div className="py-2">
              <span className="text-base font-semibold">{item.name}</span>
              <span className="text-base font-bold"> — ₹{item.price}</span>
            </div>

            <p className="text-sm text-gray-600">
              {truncateDescription(item.description)}
            </p>

            {/* Veg/Non-Veg Indicator */}
            <p className="text-xs mt-1">
              {item.isVeg ? (
                <span className="text-green-600 font-bold">🟢 Veg</span>
              ) : (
                <span className="text-red-600 font-bold">🔴 Non-Veg</span>
              )}
            </p>
          </div>

          {/* RIGHT SIDE — IMAGE + BUTTON */}
          <div className="w-4/12 relative">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-32 rounded-lg object-cover"
            />

            <button
              className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-white text-green-700 font-bold rounded-md shadow-md hover:bg-gray-200 transition-colors duration-200"
              onClick={() => handleAddItems(item)}
            >
              ADD+
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
