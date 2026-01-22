import React, { useContext, useState, useEffect } from "react";

// MOCKED for your isolated testing environment
const useSelector = (selector) => {
  const [mockCartItems] = useState([{ id: 1 }, { id: 2 }, { id: 3 }]);
  const mockStore = { cart: { items: mockCartItems } };
  return selector(mockStore);
};

// Router Link mock
const Link = ({ to, children, ...props }) => (
  <a href={to} {...props}>{children}</a>
);

// Mock assets & hooks
const logoUrl = "https://placehold.co/60x60/f87171/ffffff?text=FOOD";
const useOnlineStatus = () => true;
const UserContext = React.createContext({ loggedInUser: "GuestUser" });

const Header = () => {
  const displayLocation = "Lucknow, UP";
  const onlineStatus = useOnlineStatus();
  const cartItems = useSelector((store) => store.cart.items);

  // ===== USER STATE HANDLING =====
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/"; // refresh navbar
  };

  return (
    <div className="sticky top-0 z-50 flex justify-between items-center bg-white shadow-xl py-3 px-4 md:px-10 lg:px-12 font-['Inter']">
      <div className="flex items-center space-x-4 md:space-x-6">
        <div className="logo-container">
          <img
            className="w-14 md:w-16 rounded-full border-2 border-red-600 shadow-md hover:shadow-lg transition-shadow duration-300"
            src={logoUrl}
            alt="Tastio Logo"
          />
        </div>

        <div className="flex items-center group hover:text-red-600 transition duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
            fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
            className="mr-2 text-red-600 group-hover:text-red-700 hidden sm:block">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <div className="flex flex-col text-xs md:text-sm leading-tight">
            <span className="font-semibold text-gray-800 group-hover:text-red-700">Deliver to</span>
            <span className="text-gray-600 font-bold border-b border-dashed border-gray-400 group-hover:border-red-600 transition duration-200 whitespace-nowrap">
              {displayLocation}
            </span>
          </div>
        </div>
      </div>

      <div className="flex text-gray-800 font-semibold">
        <ul className="flex items-center space-x-2 md:space-x-6">

          {/* Home */}
          <li className="hidden lg:flex items-center px-1 text-base text-gray-600 hover:text-red-600">
            <Link to="/" className="flex items-center">
              Home
            </Link>
          </li>

          {/* Contact */}
          <li className="hidden lg:flex items-center px-1 text-base text-gray-600 hover:text-red-600">
            <Link to="/contact" className="flex items-center">
              Contact Us
            </Link>
          </li>

          {/* About */}
          <li className="hidden lg:flex items-center px-1 text-base text-gray-600 hover:text-red-600">
            <Link to="/about" className="flex items-center">
              About
            </Link>
          </li>

          {/* ===== AUTH SECTION (Login / Signup / Logout) ===== */}
          <li className="flex items-center text-base font-bold text-gray-600">

            {/* If USER is logged in */}
            {user ? (
              <>
                <span className="text-sm font-semibold text-red-600 mr-3 hidden sm:block truncate max-w-[80px]">
                  Hi, {user.name}!
                </span>

                <button
                  onClick={logout}
                  className="px-4 py-1 rounded bg-red-600 text-white hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* LOGIN BUTTON */}
                <Link
                  to="/login"
                  className="px-4 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Login
                </Link>

                {/* SIGNUP BUTTON */}
                <Link
                  to="/signup"
                  className="px-4 py-1 rounded bg-green-600 text-white hover:bg-green-700 transition ml-2"
                >
                  Sign Up
                </Link>
              </>
            )}
          </li>

          {/* Cart */}
          <li className="flex items-center text-base font-bold text-gray-600 hover:text-red-600">
            <Link to="/cart" className="flex items-center relative p-2 transition hover:scale-105">
              🛒
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-600 text-white text-xs font-bold ring-2 ring-white transform translate-x-1/3 -translate-y-1/4">
                  {cartItems.length}
                </span>
              )}
            </Link>
          </li>

          {/* Online-Offline */}
          <li className="hidden lg:flex items-center px-1 text-base text-gray-500 font-medium">
            {onlineStatus ? "✅ Online" : "🔴 Offline"}
          </li>

        </ul>
      </div>
    </div>
  );
};

export default Header;
