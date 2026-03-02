import { baseApi } from '../../app/baseApi';
import type { ApiResponse, Order } from '../../types';

export const orderApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    // Backend returns Order[] (flat array), not { orders, total }
    getAllOrders: b.query<ApiResponse<Order[]>, { status?: string } | void>({
      query: (params) => {
        let url = '/orders';
        if (params?.status) url += `?status=${params.status}`;
        return url;
      },
      providesTags: ['Order'],
    }),
    getOrderById: b.query<ApiResponse<Order>, string>({
      query: (id) => `/orders/${id}`,
      providesTags: ['Order'],
    }),
    refundOrder: b.mutation<ApiResponse<Order>, string>({
      query: (id) => ({ url: `/orders/${id}/refund`, method: 'PATCH' }),
      invalidatesTags: ['Order', 'Stats'],
    }),
  }),
});

export const { useGetAllOrdersQuery, useGetOrderByIdQuery, useRefundOrderMutation } = orderApi;
