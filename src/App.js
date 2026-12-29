import { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from "react-router-dom";

import About from "./components/About";
import Body from "./components/Body";
import Cart from "./components/Cart";
import Contact from "./components/Contact";
import Error from "./components/Error";
import Header from "./components/Header";
import RestaurantMenu from "./components/RestaurantMenu";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

import appStore from "./utils/appStore";

// Lazy loading
const Grocery = lazy(() => import("./components/Grocery"));

const AppLayout = () => {
  const location = useLocation();

  // ⭐ Hide header on login & signup routes
  const hideHeader =
    location.pathname === "/login" || location.pathname === "/signup";

  return (
    <Provider store={appStore}>
      <div className="app">
        {/* ⭐ Only show Header when NOT on login/signup */}
        {!hideHeader && <Header />}
        <Outlet />
      </div>
    </Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,

    children: [
      // ⭐ PROTECTED HOME ROUTE
      {
        path: "/",
        element: (
          <ProtectedRoute>
            <Body />
          </ProtectedRoute>
        ),
      },

      // other pages (NOT protected)
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<h1>Loading.....</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/restaurants/:resId",
        element: <RestaurantMenu />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },

      // ⭐ LOGIN + SIGNUP ROUTES (Public)
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
