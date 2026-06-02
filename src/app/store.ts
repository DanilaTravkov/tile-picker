import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/features/cart/cartSlice";
import designReducer from "@/features/design/designSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
      design: designReducer
    }
  });

export const store = makeStore();

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
