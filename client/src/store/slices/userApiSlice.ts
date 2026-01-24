import { apiSlice } from "./apiSlice";

// The data we SEND to the server
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  name: string;
}

export interface UpdateProfileRequest {
  name: string;
  email: string;
  password?: string;
}

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // We use "mutation" because we are SENDING data to change/verify something
    login: builder.mutation({
      query: (data: LoginRequest) => ({
        url: '/login', // This appends to your VITE_API_URL
        method: 'POST',
        body: data, // This contains { email, password }
        credentials: "include"
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/logout',
        method: 'POST',
        credentials: "include"
      }),
    }),
    register: builder.mutation({
      query: (data: RegisterRequest) => ({
        url: '/register',
        method: 'POST',
        body: data,
        credentials: "include"
      }),
    }),
    updateProfile: builder.mutation({
      query: (data: UpdateProfileRequest) => ({
        url: '/update-profile',
        method: 'PUT',
        body: data,
        credentials: "include"
      }),
    })
  }),
});


// The name is "use" + [Endpoint Name] + "Mutation"
export const { useLoginMutation, useLogoutMutation, useRegisterMutation, useUpdateProfileMutation } = userApiSlice;