import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../utils/constants";
import useOnlineStatus from "../utils/useOnlineStatus";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";

const Body = () => {
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [status, setStatus] = useState("loading"); // loading | ready | failed

  // LOAD ALL RESTAURANTS
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_URL}/api/restaurants?limit=100`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      setFilteredRestaurant(json.data || []);
      setStatus("ready");
    } catch (err) {
      console.error("Fetch error:", err);
      setStatus("failed");
    }
  };

  const onlineStatus = useOnlineStatus();

  if (onlineStatus === false)
    return (
      <h1 className="text-3xl text-center font-bold text-red-600 mt-10 p-5 bg-yellow-100 rounded-lg shadow-lg mx-auto max-w-lg">
        You're Offline... Please check your internet connection!!
      </h1>
    );

  // =====================================================
  // BACKEND SEARCH API
  // =====================================================
  const handleSearch = async () => {
    try {
      const query = searchText.trim();

      if (!query) return fetchData(); // empty → reload full

      const res = await fetch(
        `${API_URL}/api/restaurants/search?query=${encodeURIComponent(
          query
        )}`
      );

      const json = await res.json();
      setFilteredRestaurant(json.data || []);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  // =====================================================
  // BACKEND TOP-RATED FILTER
  // =====================================================
  const handleTopRatedFilter = async () => {
    try {
      const res = await fetch(
        `${API_URL}/api/restaurants/filter?minRating=4`
      );

      const json = await res.json();
      setFilteredRestaurant(json.data || []);
    } catch (err) {
      console.error("Filter error:", err);
    }
  };

  // =====================================================
  // RESET FILTERS
  // =====================================================
  const handleResetFilters = () => {
    setSearchText("");
    fetchData();
  };

  if (status === "loading") return <Shimmer />;

  if (status === "failed")
    return (
      <div className="text-center mt-20" role="alert">
        <h1 className="text-2xl font-bold">Could not load restaurants</h1>
        <button
          className="mt-4 px-5 py-3 bg-red-600 text-white font-bold rounded-full hover:bg-red-700"
          onClick={fetchData}
        >
          Try again
        </button>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-2 sm:p-4 lg:p-6 xl:px-4">
      <div className="w-full mx-auto bg-white shadow-2xl rounded-xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col md:flex-row justify-between items-center pb-6 mb-8 border-b-2 border-red-600/10">
          <div className="flex w-full md:w-1/2 lg:w-2/5 mb-6 md:mb-0 order-1">
            <input
              type="text"
              className="flex-grow border-2 border-gray-200 rounded-l-lg p-3 shadow-inner text-lg placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-red-500/50 focus:border-red-500 duration-300 text-gray-800 transition-shadow"
              placeholder="Search for restaurants..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button
              className="px-6 py-3 bg-red-600 text-white font-bold text-lg rounded-r-lg hover:bg-red-700 transition duration-300 shadow-md transform hover:scale-[1.01]"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-3 order-2 md:order-2">
            <button
              className="flex items-center px-5 py-3 bg-red-700 text-white text-base font-bold rounded-full shadow-lg hover:bg-red-800 transition"
              onClick={handleTopRatedFilter}
            >
              <span className="text-yellow-300 mr-2 text-xl">★</span>
              Top Rated Restaurants
            </button>

            <button
              className="px-5 py-3 bg-white/90 text-gray-700 text-base font-semibold rounded-full border border-gray-300 shadow-md hover:bg-gray-100"
              onClick={handleResetFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* RESTAURANT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredRestaurant.length === 0 ? (
            <div className="col-span-full text-center p-12 bg-white rounded-2xl shadow-xl border border-gray-200">
              <p className="text-6xl mb-4">😔</p>
              <h2 className="text-3xl font-bold">No Restaurants Found</h2>
              <p className="text-gray-500 mt-2">
                Try searching again or clearing filters.
              </p>
            </div>
          ) : (
            filteredRestaurant.map((restaurant) => (
              <Link
                key={restaurant._id}
                to={`/restaurants/${restaurant._id}`}
                className="transition transform hover:scale-[1.03]"
              >
                <RestaurantCard resData={restaurant} />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Body;
