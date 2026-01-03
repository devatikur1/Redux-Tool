import { configureStore } from "@reduxjs/toolkit";
import emailReducer from "./features/emailSlice";
import passReducer from "./features/passSlice";

export const store = configureStore({
  reducer: {
    email: emailReducer,
    password: passReducer,
  },
});
