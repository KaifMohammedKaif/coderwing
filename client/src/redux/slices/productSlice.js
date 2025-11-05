import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axiosConfig";
import { toast } from "react-toastify";

// Fetch all products
export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (query = "", { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`/products`);
      return data.products;
    } catch (err) {
      toast.error("Failed to load products");
      return rejectWithValue(err.response?.data);
    }
  }
);

// Fetch single product
export const fetchProductDetails = createAsyncThunk(
  "products/fetchOne",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`/products/${id}`);

      return data;
    } catch (err) {
      toast.error("Product not found");
      return rejectWithValue(err.response?.data);
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    productDetails: null,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.productDetails = action.payload;
      })
      .addCase(fetchProductDetails.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default productSlice.reducer;
