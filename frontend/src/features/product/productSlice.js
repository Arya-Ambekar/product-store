import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

//BASE_URL will be dynamic based on the environment
const BASE_URL =
  import.meta.env.MODE === "development" ? "http://localhost:3000" : "";

// fetch all the products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await axios.get(`${BASE_URL}/api/products`);
    return response.data;
  }
);

// delete product
export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    const response = await axios.delete(`${BASE_URL}/api/products/${id}`);
    return [{ id }];
  }
);

// add product
export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (product) => {
    const response = await axios.post(`${BASE_URL}/api/products`, product);
    return response.data;
  }
);

// get product by id
export const fetchProduct = createAsyncThunk(
  "products/fetchProduct",
  async (id) => {
    const response = await axios.get(`${BASE_URL}/api/products/${id}`);
    return response.data;
  }
);

// update product
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, product }) => {
    const response = await axios.put(`${BASE_URL}/api/products/${id}`, product);
    return response.data;
  }
);

const initialState = {
  items: [],
  status: undefined,
  error: null,
  currentProduct: null,
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        (state.status = "succeeded"), (state.items = action.payload.data);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        {
          state.status = "failed";
          state.error = action.error.message;
        }
      })
      .addCase(deleteProduct.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        (state.status = "succeeded"),
          (state.items = state.items.filter(
            (item) => item.id !== action.payload.id
          ));
        toast.success("Product deleted successfully");
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        {
          state.status = "failed";
          console.log("Error in deleteProduct function: ", action.error);
          toast.error("Something went wrong");
        }
      })
      .addCase(addProduct.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items.push(action.payload.data);
        toast.success("Product added successfully");
        document.getElementById("add_product_modal").close();
      })
      .addCase(addProduct.rejected, (state, action) => {
        {
          state.status = "failed";
          console.log("Error in addProduct function: ", action.error);
          toast.error("Something went wrong");
        }
      })
      .addCase(fetchProduct.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentProduct = action.payload.data;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.status = "failed";
        console.log("Error in addProduct function: ", action.error);
        toast.error("Something went wrong");
      })
      .addCase(updateProduct.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.currentProduct = action.payload.data.data;
        state.status = "succeeded";
        toast.success("Product updated successfully");
      })
      .addCase(updateProduct.rejected, (state) => {
        state.status = "failed";
        console.log("Error in addProduct function: ", action.error);
        toast.error("Something went wrong");
      });
  },
});

export default productsSlice.reducer;
