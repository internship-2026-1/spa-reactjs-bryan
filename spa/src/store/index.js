import { configureStore } from "@reduxjs/toolkit";
import ordersReducer from "./slices/ordersSlice";
import homeReducer from "./slices/homeSlice";
import cartReducer from "./slices/cartSlice";
import productsReducer from "./slices/productsSlice";
import categoriesReducer from "./slices/categoriesSlice";
import usersReducer from "./slices/usersSlice";
import checkoutReducer from "./slices/checkoutSlice";

export const store = configureStore({
  reducer: {
    orders: ordersReducer,
    home: homeReducer,
    cart: cartReducer,
    products: productsReducer,
    categories: categoriesReducer,
    users: usersReducer,
    checkout: checkoutReducer,
  },
});
