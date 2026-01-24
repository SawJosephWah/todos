import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/auth';
import { apiSlice } from './slices/apiSlice'; // Import the apiSlice

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // Add the apiSlice reducer here using its name [apiSlice.reducerPath]
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  // We MUST add the apiSlice middleware to enable caching and other features
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;