import { baseApi } from '../../app/baseApi';
import type { ApiResponse, User } from '../../types';

interface LoginRequest { email: string; password: string; }
interface LoginResponse { accessToken: string; refreshToken: string; user: User; }

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiResponse<LoginResponse>, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    getMe: builder.query<ApiResponse<User>, void>({
      query: () => '/auth/me',
    }),
  }),
});

export const { useLoginMutation, useGetMeQuery } = authApi;
