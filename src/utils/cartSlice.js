// src/utils/cartSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "./constants";

// Helper → get token safely
const getToken = () => localStorage.getItem("token") || "";

// -----------------------------------------
// 1️⃣ Fetch Cart from Backend
// -----------------------------------------
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const token = getToken();
      if (!token) return rejectWithValue("Not authenticated");

      const res = await fetch(`${API_URL}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) return rejectWithValue("Failed to load cart");

      const data = await res.json();
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// -----------------------------------------
// 2️⃣ Add Item to Cart
// -----------------------------------------
export const addItemToCart = createAsyncThunk(
  "cart/addItem",
  async ({ menuItemId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const token = getToken();
      if (!token) return rejectWithValue("Please log in to add items");

      const res = await fetch(`${API_URL}/api/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ menuItemId, quantity })
      });

      if (!res.ok) return rejectWithValue("Failed to add item");

      const data = await res.json();
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// -----------------------------------------
// 3️⃣ Update Quantity
// -----------------------------------------
export const updateCartQuantity = createAsyncThunk(
  "cart/updateQty",
  async ({ menuItemId, quantity }, { rejectWithValue }) => {
    try {
      const token = getToken();
      if (!token) return rejectWithValue("Not authenticated");

      const res = await fetch(`${API_URL}/api/cart/${menuItemId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ quantity })
      });

      if (!res.ok) return rejectWithValue("Failed to update quantity");

      const data = await res.json();
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// -----------------------------------------
// 4️⃣ Remove Item
// -----------------------------------------
export const removeItemFromCart = createAsyncThunk(
  "cart/removeItem",
  async (menuItemId, { rejectWithValue }) => {
    try {
      const token = getToken();
      if (!token) return rejectWithValue("Not authenticated");

      const res = await fetch(`${API_URL}/api/cart/${menuItemId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) return rejectWithValue("Failed to remove item");

      const data = await res.json();
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// -----------------------------------------
// 5️⃣ Clear Cart
// -----------------------------------------
export const clearCartBackend = createAsyncThunk(
  "cart/clearCartBackend",
  async (_, { rejectWithValue }) => {
    try {
      const token = getToken();
      if (!token) return rejectWithValue("Not authenticated");

      const res = await fetch(`${API_URL}/api/cart`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) return rejectWithValue("Failed to clear cart");

      const data = await res.json();
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// -----------------------------------------
// 6️⃣ Checkout (cash on delivery)
// -----------------------------------------
export const checkout = createAsyncThunk(
  "cart/checkout",
  async (_, { rejectWithValue }) => {
    try {
      const token = getToken();
      if (!token) return rejectWithValue("Please log in to place an order");

      const res = await fetch(`${API_URL}/api/orders/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ paymentMethod: "COD" })
      });

      const data = await res.json();
      if (!res.ok) return rejectWithValue(data.error || "Could not place the order");

      return data.order;
    } catch (err) {
      return rejectWithValue("Could not reach the server");
    }
  }
);

// -----------------------------------------
// Reducer
// -----------------------------------------
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    status: "idle",    // idle | loading | succeeded | failed
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // 📌 FETCH CART
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // 📌 ADD ITEM
      .addCase(addItemToCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      // 📌 UPDATE QUANTITY
      .addCase(updateCartQuantity.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      // 📌 REMOVE ITEM
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      // 📌 CLEAR CART
      .addCase(clearCartBackend.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      // 📌 CHECKOUT
      .addCase(checkout.fulfilled, (state) => {
        state.items = [];
      });
  }
});

export default cartSlice.reducer;
