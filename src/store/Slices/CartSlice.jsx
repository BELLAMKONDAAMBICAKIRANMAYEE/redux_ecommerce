import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",

  initialState: {
    cartItems: JSON.parse(localStorage.getItem("cart")) || [],
  },

  reducers: {
    addToCart: (state, action) => {
      state.cartItems.push(action.payload);

      localStorage.setItem(
        "cart",
        JSON.stringify(state.cartItems)
      );
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );

      localStorage.setItem(
        "cart",
        JSON.stringify(state.cartItems)
      );
    },
  },
});

export const { addToCart, removeFromCart } =
  CartSlice.actions;

export default CartSlice.reducer;