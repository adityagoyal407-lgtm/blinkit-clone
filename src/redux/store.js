import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./reducer/cartSlice";
import { loadCartState, saveCartState } from "../utils/cartStorage";

const preloadedCart = loadCartState();

export const store = configureStore({
  reducer: {
    cart: cartReducer,

  },
  preloadedState: preloadedCart ? { cart: preloadedCart } : undefined,
});


let saveTimer;
store.subscribe(() => {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveCartState(store.getState().cart);
  }, 200);
});
