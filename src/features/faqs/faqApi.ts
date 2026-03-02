import { baseApi } from '../../app/baseApi';
import type { ApiResponse, Faq } from '../../types';

export const faqApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getFaqs: b.query<ApiResponse<Faq[]>, void>({
      query: () => '/faqs',
      providesTags: ['Faq'],
    }),
    createFaq: b.mutation<ApiResponse<Faq>, Partial<Faq>>({
      query: (body) => ({ url: '/faqs', method: 'POST', body }),
      invalidatesTags: ['Faq'],
    }),
    updateFaq: b.mutation<ApiResponse<Faq>, { id: number; body: Partial<Faq> }>({
      query: ({ id, body }) => ({ url: `/faqs/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Faq'],
    }),
    deleteFaq: b.mutation<ApiResponse<null>, number>({
      query: (id) => ({ url: `/faqs/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Faq'],
    }),
  }),
});

export const { useGetFaqsQuery, useCreateFaqMutation, useUpdateFaqMutation, useDeleteFaqMutation } = faqApi;
