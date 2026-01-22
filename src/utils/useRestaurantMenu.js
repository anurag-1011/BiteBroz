import { useEffect, useState } from "react";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, [resId]);

  const fetchMenu = async () => {
    try {
      const data = await fetch(
        `http://localhost:5000/api/restaurants/${resId}`
      );

      if (!data.ok) {
        throw new Error(`HTTP error! Status: ${data.status}`);
      }

      const json = await data.json();
      console.log("Backend menu response:", json);

      // Your RestaurantMenu.js expects resInfo.cards[...] so we pass json.data
      setResInfo(json.data);
    } catch (error) {
      console.error("Failed to fetch restaurant menu:", error);
      setResInfo(null);
    }
  };

  return resInfo;
};

export default useRestaurantMenu;
