// src/utils/cartSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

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

      const res = await fetch("http://localhost:5000/api/cart", {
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
      if (!token) return rejectWithValue("Not authenticated");

      const res = await fetch("http://localhost:5000/api/cart", {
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

      const res = await fetch(`http://localhost:5000/api/cart/${menuItemId}`, {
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

      const res = await fetch(`http://localhost:5000/api/cart/${menuItemId}`, {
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

      const res = await fetch(`http://localhost:5000/api/cart`, {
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
      });
  }
});

export default cartSlice.reducer;
