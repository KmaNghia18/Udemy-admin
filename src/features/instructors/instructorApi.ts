import { baseApi } from '../../app/baseApi';
import type { ApiResponse, Instructor } from '../../types';

export const instructorApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getInstructors: b.query<ApiResponse<Instructor[]>, void>({
      query: () => '/instructors/admin/all',
      providesTags: ['Instructor'],
    }),
    approveInstructor: b.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/instructors/${id}/approve`, method: 'PATCH' }),
      invalidatesTags: ['Instructor', 'Stats'],
    }),
    deleteInstructor: b.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/instructors/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Instructor', 'Stats'],
    }),
  }),
});

export const { useGetInstructorsQuery, useApproveInstructorMutation, useDeleteInstructorMutation } = instructorApi;
