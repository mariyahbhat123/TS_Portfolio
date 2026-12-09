import { configureStore } from "@reduxjs/toolkit";
import navigationReducer from "../features/navigation/navgationSlice";

export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
  },
});

// Infer the types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
