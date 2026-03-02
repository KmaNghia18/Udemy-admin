import { baseApi } from '../../app/baseApi';
import type { ApiResponse, Notification } from '../../types';

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getMyNotifications: b.query<ApiResponse<{ notifications: Notification[]; total: number; unreadCount: number }>, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 20 }) => `/notifications?page=${page}&limit=${limit}`,
      providesTags: ['Notification'],
    }),
    getUnreadCount: b.query<ApiResponse<{ count: number }>, void>({
      query: () => '/notifications/unread-count',
      providesTags: ['Notification'],
    }),
    markAsRead: b.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/notifications/${id}/read`, method: 'PATCH' }),
      invalidatesTags: ['Notification'],
    }),
    markAllAsRead: b.mutation<ApiResponse<null>, void>({
      query: () => ({ url: '/notifications/read-all', method: 'PATCH' }),
      invalidatesTags: ['Notification'],
    }),
    deleteNotification: b.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/notifications/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Notification'],
    }),
    clearRead: b.mutation<ApiResponse<null>, void>({
      query: () => ({ url: '/notifications/clear', method: 'DELETE' }),
      invalidatesTags: ['Notification'],
    }),
  }),
});

export const {
  useGetMyNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
  useDeleteNotificationMutation,
  useClearReadMutation,
} = notificationApi;
