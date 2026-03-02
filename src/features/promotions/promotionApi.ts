import { baseApi } from '../../app/baseApi';
import type { ApiResponse, Promotion } from '../../types';

export const promotionApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getPromotions: b.query<ApiResponse<Promotion[]>, void>({
      query: () => '/promotions',
      providesTags: ['Promotion'],
    }),
    createPromotion: b.mutation<ApiResponse<Promotion>, Partial<Promotion>>({
      query: (body) => ({ url: '/promotions', method: 'POST', body }),
      invalidatesTags: ['Promotion'],
    }),
    updatePromotion: b.mutation<ApiResponse<Promotion>, { id: number; body: Partial<Promotion> }>({
      query: ({ id, body }) => ({ url: `/promotions/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Promotion'],
    }),
    deletePromotion: b.mutation<ApiResponse<null>, number>({
      query: (id) => ({ url: `/promotions/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Promotion'],
    }),
  }),
});

export const { useGetPromotionsQuery, useCreatePromotionMutation, useUpdatePromotionMutation, useDeletePromotionMutation } = promotionApi;
