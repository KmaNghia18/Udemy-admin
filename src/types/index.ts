export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'instructor' | 'admin';
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Instructor {
  id: string;
  userId: string;
  bio: string | null;
  experience: number;
  averageRating: number;
  approved: boolean;
  createdAt: string;
  user?: User;
}

export interface Course {
  id: string;
  instructorId: string | null;
  name: string;
  description: string;
  tags: string | null;
  level: 'beginner' | 'intermediate' | 'advanced' | null;
  price: number;
  priceTierId: number | null;
  estimatedPrice: number | null;
  isFree: boolean;
  thumbnailUrl: string | null;
  demoUrl: string | null;
  averageRating: number;
  totalReviews: number;
  purchased: number;
  status: 'draft' | 'pending' | 'active' | 'rejected' | 'locked';
  createdAt: string;
  updatedAt: string;
  instructor?: Instructor;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  iconUrl: string | null;
  parentId: string | null;
  order: number;
  children?: Category[];
  createdAt: string;
}

export interface PriceTier {
  id: number;
  label: string;
  price: number;
  currency: string;
  isActive: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  courseId: string;
  price: number;
  discountAmount: number;
  finalPrice: number;
  couponCode: string | null;
  paymentMethod: string | null;
  status: 'pending' | 'completed' | 'cancelled' | 'refunded';
  createdAt: string;
  user?: User;
  course?: Course;
}

export interface Promotion {
  id: number;
  name: string;
  description: string | null;
  discountPercent: number;
  scope: 'all' | 'specific_tiers' | 'specific_categories';
  scopeIds: string | null;
  minPriceTierId: number | null;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
  createdAt: string;
}

export interface Faq {
  id: number;
  category: string | null;
  question: string;
  answer: string;
  isActive: boolean;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  data: Record<string, any> | null;
  isRead: boolean;
  createdAt: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

// Stats
export interface AdminOverview {
  totalUsers: number;
  totalInstructors: number;
  totalCourses: number;
  totalLessons: number;
  totalOrders: number;
  totalRevenue: number;
  ordersByStatus: { status: string; count: number }[];
  newUsersLast30Days: number;
  ordersLast30Days: number;
}

export interface RevenueByMonth {
  month: string;
  totalOrders: number;
  revenue: number;
}

export interface TopCourse {
  id: string;
  name: string;
  thumbnailUrl: string | null;
  totalSold: number;
  totalRevenue: number;
}

export interface NewUsersDaily {
  date: string;
  count: number;
}
