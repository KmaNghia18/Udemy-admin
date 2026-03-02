import { useState } from 'react';
import { Table, Card, Tag, Button, Typography, Popconfirm, message, Select, Space } from 'antd';
import { DollarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useGetAllOrdersQuery, useRefundOrderMutation } from './orderApi';
import type { Order } from '../../types';

const statusColors: Record<string, string> = { pending: 'orange', completed: 'green', cancelled: 'default', refunded: 'red' };
const fmt = (v: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(v);

export default function OrderListPage() {
  const [status, setStatus] = useState<string | undefined>();
  const { data, isLoading } = useGetAllOrdersQuery(status ? { status } : undefined);
  const [refund] = useRefundOrderMutation();

  // Backend returns flat array Order[]
  const orders = data?.data || [];

  return (
    <div>
      <Typography.Title level={4}>📦 Quản lý đơn hàng</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <Space style={{ marginBottom: 16 }}>
          <Select placeholder="Lọc theo trạng thái" allowClear style={{ width: 200 }}
            onChange={(v) => setStatus(v)}
            options={[
              { value: 'pending', label: 'Pending' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
              { value: 'refunded', label: 'Refunded' },
            ]}
          />
        </Space>
        <Table dataSource={orders} rowKey="id" loading={isLoading}
          columns={[
            { title: 'Người dùng', dataIndex: ['user', 'name'], ellipsis: true, render: (v) => v || '—' },
            { title: 'Email', dataIndex: ['user', 'email'], ellipsis: true, render: (v) => v || '—' },
            { title: 'Khóa học', dataIndex: ['course', 'name'], ellipsis: true, render: (v) => v || '—' },
            { title: 'Gốc', dataIndex: 'price', width: 110, render: (v) => fmt(Number(v)) },
            { title: 'Giảm', dataIndex: 'discountAmount', width: 100, render: (v) => Number(v) > 0 ? `-${fmt(Number(v))}` : '—' },
            { title: 'Thanh toán', dataIndex: 'finalPrice', width: 120, render: (v) => <strong>{fmt(Number(v))}</strong> },
            { title: 'Mã giảm giá', dataIndex: 'couponCode', width: 100, render: (v) => v || '—' },
            { title: 'Trạng thái', dataIndex: 'status', width: 100, render: (v) => <Tag color={statusColors[v]}>{v.toUpperCase()}</Tag> },
            { title: 'Ngày', dataIndex: 'createdAt', width: 100, render: (v) => dayjs(v).format('DD/MM/YY') },
            {
              title: '', width: 100, align: 'center' as const,
              render: (_: any, r: Order) => r.status === 'completed' ? (
                <Popconfirm title="Hoàn tiền đơn này?" onConfirm={async () => { await refund(r.id).unwrap(); message.success('Đã hoàn tiền'); }}>
                  <Button size="small" danger icon={<DollarOutlined />}>Refund</Button>
                </Popconfirm>
              ) : null,
            },
          ]}
        />
      </Card>
    </div>
  );
}
