import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import authReducer from "./slices/authSlice";
import productReducer from "./slices/productSlice";

console.log("🔥 STORE INSTANCE CREATED");
const logger = store => next => action => {
  console.log("ACTION DISPATCHED:", action.type, action.payload);
  const result = next(action);
  console.log("NEW STATE:", store.getState());
  return result;
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    products: productReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),
});

