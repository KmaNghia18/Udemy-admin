import { useState } from 'react';
import { Layout, Menu, Typography, Avatar, Dropdown, Badge, Button, Space } from 'antd';
import {
  DashboardOutlined, BookOutlined, UserOutlined, TeamOutlined,
  AppstoreOutlined, DollarOutlined, ShoppingCartOutlined,
  TagOutlined, QuestionCircleOutlined, BellOutlined,
  LogoutOutlined, BarChartOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { logout } from '../../features/auth/authSlice';

const { Header, Sider, Content } = Layout;

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/courses', icon: <BookOutlined />, label: 'Khóa học' },
  { key: '/instructors', icon: <TeamOutlined />, label: 'Giảng viên' },
  { key: '/orders', icon: <ShoppingCartOutlined />, label: 'Đơn hàng' },
  { key: '/categories', icon: <AppstoreOutlined />, label: 'Danh mục' },
  { key: '/price-tiers', icon: <DollarOutlined />, label: 'Bảng giá' },
  { key: '/promotions', icon: <TagOutlined />, label: 'Khuyến mãi' },
  { key: '/coupons', icon: <TagOutlined />, label: 'Mã giảm giá' },
  { key: '/faqs', icon: <QuestionCircleOutlined />, label: 'FAQs' },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const userMenu = {
    items: [
      { key: 'profile', icon: <UserOutlined />, label: user?.name || 'Admin' },
      { type: 'divider' as const },
      { key: 'logout', icon: <LogoutOutlined />, label: 'Đăng xuất', danger: true, onClick: handleLogout },
    ],
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="dark"
        style={{ position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 10 }}
        width={240}
      >
        <div style={{
          height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}>
          <BarChartOutlined style={{ fontSize: 24, color: '#667eea' }} />
          {!collapsed && (
            <Typography.Title level={4} style={{ color: '#fff', margin: '0 0 0 12px', whiteSpace: 'nowrap' }}>
              LMS Admin
            </Typography.Title>
          )}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0, marginTop: 8 }}
        />
      </Sider>

      <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: 'all 0.2s' }}>
        <Header style={{
          background: '#fff',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          position: 'sticky', top: 0, zIndex: 9,
          gap: 16,
        }}>
          <Badge count={0} size="small">
            <BellOutlined style={{ fontSize: 20, cursor: 'pointer' }} onClick={() => navigate('/notifications')} />
          </Badge>
          <Dropdown menu={userMenu} placement="bottomRight">
            <Space style={{ cursor: 'pointer' }}>
              <Avatar src={user?.avatarUrl} icon={<UserOutlined />} />
              <span>{user?.name}</span>
            </Space>
          </Dropdown>
        </Header>

        <Content style={{ margin: 24, minHeight: 'calc(100vh - 64px - 48px)' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
