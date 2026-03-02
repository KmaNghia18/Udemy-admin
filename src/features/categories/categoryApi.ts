import { baseApi } from '../../app/baseApi';
import type { ApiResponse, Category } from '../../types';

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getCategories: b.query<ApiResponse<Category[]>, void>({
      query: () => '/categories',
      providesTags: ['Category'],
    }),
    getCategoryTree: b.query<ApiResponse<Category[]>, void>({
      query: () => '/categories/tree',
      providesTags: ['Category'],
    }),
    createCategory: b.mutation<ApiResponse<Category>, FormData>({
      query: (body) => ({ url: '/categories', method: 'POST', body }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: b.mutation<ApiResponse<Category>, { id: string; body: FormData }>({
      query: ({ id, body }) => ({ url: `/categories/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: b.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/categories/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Category'],
    }),
  }),
});

export const { useGetCategoriesQuery, useGetCategoryTreeQuery, useCreateCategoryMutation, useUpdateCategoryMutation, useDeleteCategoryMutation } = categoryApi;
