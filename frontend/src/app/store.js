import { configureStore } from "@reduxjs/toolkit";
import themeSelectorReducer from "../features/themeSelector/themeSelectorSlice";
import productsReducer from "../features/product/productSlice";

export const store = configureStore({
  reducer: {
    themeSelector: themeSelectorReducer,
    products: productsReducer,
  },
});
