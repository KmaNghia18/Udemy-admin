import { baseApi } from '../../app/baseApi';
import type { ApiResponse, AdminOverview, RevenueByMonth, TopCourse, NewUsersDaily, Order } from '../../types';

export const statsApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getAdminOverview: b.query<ApiResponse<AdminOverview>, void>({
      query: () => '/stats/admin/overview',
      providesTags: ['Stats'],
    }),
    getRevenueByMonth: b.query<ApiResponse<RevenueByMonth[]>, void>({
      query: () => '/stats/admin/revenue-by-month',
      providesTags: ['Stats'],
    }),
    getTopCourses: b.query<ApiResponse<TopCourse[]>, number | void>({
      query: (limit = 10) => `/stats/admin/top-courses?limit=${limit}`,
      providesTags: ['Stats'],
    }),
    getRecentOrders: b.query<ApiResponse<Order[]>, number | void>({
      query: (limit = 10) => `/stats/admin/recent-orders?limit=${limit}`,
      providesTags: ['Stats'],
    }),
    getNewUsersDaily: b.query<ApiResponse<NewUsersDaily[]>, void>({
      query: () => '/stats/admin/new-users-daily',
      providesTags: ['Stats'],
    }),
  }),
});

export const {
  useGetAdminOverviewQuery,
  useGetRevenueByMonthQuery,
  useGetTopCoursesQuery,
  useGetRecentOrdersQuery,
  useGetNewUsersDailyQuery,
} = statsApi;
