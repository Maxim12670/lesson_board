import { configureStore } from "@reduxjs/toolkit";
import { filterApi } from "./slice/filter.slice";
import { programApi } from "./slice/program.slice";

export const store = configureStore({
  reducer: {
    [filterApi.reducerPath]: filterApi.reducer,
    [programApi.reducerPath]: programApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(filterApi.middleware).concat(programApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
