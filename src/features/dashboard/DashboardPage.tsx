import { Card, Col, Row, Statistic, Table, Typography, Spin } from 'antd';
import {
  UserOutlined, BookOutlined, ShoppingCartOutlined,
  DollarOutlined, TeamOutlined, ArrowUpOutlined,
} from '@ant-design/icons';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import dayjs from 'dayjs';
import {
  useGetAdminOverviewQuery,
  useGetRevenueByMonthQuery,
  useGetTopCoursesQuery,
  useGetRecentOrdersQuery,
  useGetNewUsersDailyQuery,
} from './statsApi';

const fmt = (v: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(v);

export default function DashboardPage() {
  const { data: ov, isLoading: l1 } = useGetAdminOverviewQuery();
  const { data: rev } = useGetRevenueByMonthQuery();
  const { data: top } = useGetTopCoursesQuery(5);
  const { data: recent } = useGetRecentOrdersQuery(5);
  const { data: newUsers } = useGetNewUsersDailyQuery();

  const overview = ov?.data;
  const revenueData = rev?.data || [];
  const topCourses = top?.data || [];
  const recentOrders = recent?.data || [];
  const newUsersData = newUsers?.data || [];

  if (l1) return <Spin size="large" style={{ display: 'block', marginTop: 100 }} />;

  const cards = [
    { title: 'Tổng Users', value: overview?.totalUsers, icon: <UserOutlined />, color: '#667eea' },
    { title: 'Giảng viên', value: overview?.totalInstructors, icon: <TeamOutlined />, color: '#764ba2' },
    { title: 'Khóa học', value: overview?.totalCourses, icon: <BookOutlined />, color: '#f093fb' },
    { title: 'Đơn hàng', value: overview?.totalOrders, icon: <ShoppingCartOutlined />, color: '#4facfe' },
    { title: 'Doanh thu', value: overview?.totalRevenue, icon: <DollarOutlined />, color: '#43e97b', prefix: '' },
    { title: 'Người dùng mới (30 ngày)', value: overview?.newUsersLast30Days, icon: <ArrowUpOutlined />, color: '#fa709a' },
  ];

  return (
    <div>
      <Typography.Title level={4} style={{ marginBottom: 24 }}>📊 Dashboard</Typography.Title>

      {/* Stat Cards */}
      <Row gutter={[16, 16]}>
        {cards.map((c, i) => (
          <Col xs={24} sm={12} lg={8} xl={4} key={i}>
            <Card hoverable style={{ borderRadius: 12, borderLeft: `4px solid ${c.color}` }}>
              <Statistic
                title={c.title}
                value={c.title === 'Doanh thu' ? fmt(c.value || 0) : c.value}
                prefix={c.icon}
                valueStyle={{ color: c.color, fontSize: 20 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={14}>
          <Card title="📈 Doanh thu 12 tháng" style={{ borderRadius: 12 }}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `${(v / 1e6).toFixed(0)}M`} />
                <Tooltip formatter={(v) => fmt(Number(v))} />
                <Area type="monotone" dataKey="revenue" stroke="#667eea" fill="rgba(102,126,234,0.2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="👤 Users mới (30 ngày)" style={{ borderRadius: 12 }}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={newUsersData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(v) => dayjs(v).format('DD/MM')} />
                <YAxis allowDecimals={false} />
                <Tooltip labelFormatter={(v) => dayjs(v).format('DD/MM/YYYY')} />
                <Bar dataKey="count" fill="#764ba2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* Tables */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="🏆 Top khóa học bán chạy" style={{ borderRadius: 12 }}>
            <Table dataSource={topCourses} rowKey="id" pagination={false} size="small"
              columns={[
                { title: 'Khóa học', dataIndex: 'name', ellipsis: true },
                { title: 'Đã bán', dataIndex: 'totalSold', width: 80, align: 'center' as const },
                { title: 'Doanh thu', dataIndex: 'totalRevenue', width: 130, render: (v) => fmt(Number(v)) },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="🕐 Đơn hàng gần đây" style={{ borderRadius: 12 }}>
            <Table dataSource={recentOrders} rowKey="id" pagination={false} size="small"
              columns={[
                { title: 'Người dùng', dataIndex: ['user', 'name'], ellipsis: true },
                { title: 'Khóa học', dataIndex: ['course', 'name'], ellipsis: true },
                { title: 'Giá', dataIndex: 'finalPrice', width: 120, render: (v) => fmt(Number(v)) },
                { title: 'Ngày', dataIndex: 'createdAt', width: 100, render: (v) => dayjs(v).format('DD/MM/YY') },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
