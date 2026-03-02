import { baseApi } from '../../app/baseApi';
import type { ApiResponse } from '../../types';

export interface CouponItem {
  id: number;
  code: string;
  courseId: string;
  createdBy: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  maxUses: number | null;
  usesCount: number;
  startsAt: string | null;
  expiresAt: string | null;
  isActive: boolean;
  createdAt: string;
  course?: { id: string; name: string };
  creator?: { id: string; name: string; email: string };
}

export const couponApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getAllCoupons: b.query<ApiResponse<CouponItem[]>, void>({
      query: () => '/coupons/all',
    }),
  }),
});

export const { useGetAllCouponsQuery } = couponApi;
