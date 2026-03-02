import { baseApi } from '../../app/baseApi';
import type { ApiResponse, Course } from '../../types';

export const courseApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getCourses: b.query<ApiResponse<{ courses: Course[]; total: number }>, { page?: number; limit?: number; status?: string; search?: string }>({
      query: ({ page = 1, limit = 10, status, search }) => {
        let url = `/courses/admin?page=${page}&limit=${limit}`;
        if (status) url += `&status=${status}`;
        if (search) url += `&search=${search}`;
        return url;
      },
      providesTags: ['Course'],
    }),
    approveCourse: b.mutation<ApiResponse<Course>, string>({
      query: (id) => ({ url: `/courses/${id}/approve`, method: 'PATCH' }),
      invalidatesTags: ['Course', 'Stats'],
    }),
    rejectCourse: b.mutation<ApiResponse<Course>, string>({
      query: (id) => ({ url: `/courses/${id}/reject`, method: 'PATCH' }),
      invalidatesTags: ['Course', 'Stats'],
    }),
    deleteCourse: b.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/courses/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Course', 'Stats'],
    }),
  }),
});

export const { useGetCoursesQuery, useApproveCourseMutation, useRejectCourseMutation, useDeleteCourseMutation } = courseApi;
