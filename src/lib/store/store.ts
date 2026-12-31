import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./base-api";

export const makeStore = () =>
  configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
