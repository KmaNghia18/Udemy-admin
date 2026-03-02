import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import AdminLayout from './components/Layout/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './features/auth/LoginPage';
import DashboardPage from './features/dashboard/DashboardPage';
import CourseListPage from './features/courses/CourseListPage';
import InstructorListPage from './features/instructors/InstructorListPage';
import OrderListPage from './features/orders/OrderListPage';
import CategoryPage from './features/categories/CategoryPage';
import PriceTierPage from './features/priceTiers/PriceTierPage';
import PromotionPage from './features/promotions/PromotionPage';
import FaqPage from './features/faqs/FaqPage';
import NotificationPage from './features/notifications/NotificationPage';
import CouponListPage from './features/coupons/CouponListPage';

function App() {
  return (
    <ConfigProvider locale={viVN} theme={{
      token: {
        colorPrimary: '#667eea',
        borderRadius: 8,
        fontFamily: "'Inter', -apple-system, sans-serif",
      },
    }}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<DashboardPage />} />
            <Route path="courses" element={<CourseListPage />} />
            <Route path="instructors" element={<InstructorListPage />} />
            <Route path="orders" element={<OrderListPage />} />
            <Route path="categories" element={<CategoryPage />} />
            <Route path="price-tiers" element={<PriceTierPage />} />
            <Route path="promotions" element={<PromotionPage />} />
            <Route path="coupons" element={<CouponListPage />} />
            <Route path="faqs" element={<FaqPage />} />
            <Route path="notifications" element={<NotificationPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
