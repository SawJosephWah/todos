import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Accessing the variable from your .env file
const baseQuery = fetchBaseQuery({ 
  baseUrl: import.meta.env.VITE_LOCAL_API_URL 
});

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQuery,
  endpoints: () => ({

  }),
});