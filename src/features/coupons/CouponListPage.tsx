import { Table, Card, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import { useGetAllCouponsQuery, type CouponItem } from './couponApi';

const fmt = (v: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(v);

export default function CouponListPage() {
  const { data, isLoading } = useGetAllCouponsQuery();
  const list = data?.data || [];

  return (
    <div>
      <Typography.Title level={4}>🎟 Coupon (chỉ xem)</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <Table dataSource={list} rowKey="id" loading={isLoading}
          columns={[
            { title: 'Mã', dataIndex: 'code', width: 130, render: (v) => <Tag color="blue" style={{ fontWeight: 600 }}>{v}</Tag> },
            { title: 'Giảng viên', dataIndex: ['creator', 'name'], ellipsis: true, render: (v) => v || '—' },
            { title: 'Email', dataIndex: ['creator', 'email'], ellipsis: true, render: (v) => v || '—' },
            { title: 'Khóa học', dataIndex: ['course', 'name'], ellipsis: true, render: (v) => v || '—' },
            {
              title: 'Giảm giá', width: 120,
              render: (_: any, r: CouponItem) => r.discountType === 'percent' ? `${Number(r.discountValue)}%` : fmt(Number(r.discountValue)),
            },
            { title: 'Đã dùng', width: 90, align: 'center' as const, render: (_: any, r: CouponItem) => r.maxUses ? `${r.usesCount}/${r.maxUses}` : r.usesCount },
            { title: 'Bắt đầu', dataIndex: 'startsAt', width: 110, render: (v) => v ? dayjs(v).format('DD/MM/YYYY') : '—' },
            { title: 'Hết hạn', dataIndex: 'expiresAt', width: 110, render: (v) => v ? dayjs(v).format('DD/MM/YYYY') : 'Không' },
            { title: 'Trạng thái', dataIndex: 'isActive', width: 70, render: (v) => !!v ? <Tag color="green">ON</Tag> : <Tag>OFF</Tag> },
            { title: 'Tạo lúc', dataIndex: 'createdAt', width: 100, render: (v) => dayjs(v).format('DD/MM/YY') },
          ]}
        />
      </Card>
    </div>
  );
}
