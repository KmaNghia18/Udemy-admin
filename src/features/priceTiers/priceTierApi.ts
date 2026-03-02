import { baseApi } from '../../app/baseApi';
import type { ApiResponse, PriceTier } from '../../types';

export const priceTierApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getPriceTiers: b.query<ApiResponse<PriceTier[]>, void>({
      query: () => '/price-tiers',
      providesTags: ['PriceTier'],
    }),
    createPriceTier: b.mutation<ApiResponse<PriceTier>, Partial<PriceTier>>({
      query: (body) => ({ url: '/price-tiers', method: 'POST', body }),
      invalidatesTags: ['PriceTier'],
    }),
    updatePriceTier: b.mutation<ApiResponse<PriceTier>, { id: number; body: Partial<PriceTier> }>({
      query: ({ id, body }) => ({ url: `/price-tiers/${id}`, method: 'PUT', body }),
      invalidatesTags: ['PriceTier'],
    }),
    deletePriceTier: b.mutation<ApiResponse<null>, number>({
      query: (id) => ({ url: `/price-tiers/${id}`, method: 'DELETE' }),
      invalidatesTags: ['PriceTier'],
    }),
  }),
});

export const { useGetPriceTiersQuery, useCreatePriceTierMutation, useUpdatePriceTierMutation, useDeletePriceTierMutation } = priceTierApi;
