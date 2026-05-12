import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",

  async () => {
    const res = await axios.get("https://fakestoreapi.com/products");

    return res.data;
  }
);

const ProductSlice = createSlice({
  name: "products",

  initialState: {
    items: [],
    loading: false,
    error: "",
  },

  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });

    builder.addCase(fetchProducts.rejected, (state) => {
      state.loading = false;
      state.error = "Failed to fetch products";
    });
  },
});

export default ProductSlice.reducer;