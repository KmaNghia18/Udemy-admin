import { useState } from 'react';
import { Table, Card, Tag, Button, Space, Input, Select, Typography, Popconfirm, message, Image } from 'antd';
import { CheckOutlined, CloseOutlined, DeleteOutlined, SearchOutlined, EyeOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useGetCoursesQuery, useApproveCourseMutation, useRejectCourseMutation, useDeleteCourseMutation } from './courseApi';
import type { Course } from '../../types';

const statusColors: Record<string, string> = {
  draft: 'default', pending: 'orange', active: 'green', rejected: 'red', locked: 'volcano',
};
const fmt = (v: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(v);

export default function CourseListPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string | undefined>();

  const { data, isLoading } = useGetCoursesQuery({ page, limit: 10, status, search: search || undefined });
  const [approve, { isLoading: approving }] = useApproveCourseMutation();
  const [reject, { isLoading: rejecting }] = useRejectCourseMutation();
  const [deleteCourse] = useDeleteCourseMutation();

  const courses = data?.data?.courses || [];
  const total = data?.data?.total || 0;

  const handleApprove = async (id: string) => {
    await approve(id).unwrap();
    message.success('Đã duyệt');
  };
  const handleReject = async (id: string) => {
    await reject(id).unwrap();
    message.success('Đã từ chối');
  };
  const handleDelete = async (id: string) => {
    await deleteCourse(id).unwrap();
    message.success('Đã xóa');
  };

  return (
    <div>
      <Typography.Title level={4}>📚 Quản lý khóa học</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <Space style={{ marginBottom: 16 }} wrap>
          <Input placeholder="Tìm kiếm..." prefix={<SearchOutlined />} allowClear
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} style={{ width: 250 }} />
          <Select placeholder="Trạng thái" allowClear style={{ width: 150 }}
            onChange={(v) => { setStatus(v); setPage(1); }}
            options={[
              { value: 'draft', label: 'Draft' },
              { value: 'pending', label: 'Pending' },
              { value: 'active', label: 'Active' },
              { value: 'rejected', label: 'Rejected' },
              { value: 'locked', label: 'Locked' },
            ]}
          />
        </Space>
        <Table dataSource={courses} rowKey="id" loading={isLoading}
          pagination={{ current: page, pageSize: 10, total, onChange: setPage, showSizeChanger: false }}
          columns={[
            {
              title: 'Ảnh', dataIndex: 'thumbnailUrl', width: 80,
              render: (v) => v ? <Image src={v} width={60} height={34} style={{ borderRadius: 4, objectFit: 'cover' }} /> : '—',
            },
            { title: 'Tên', dataIndex: 'name', ellipsis: true },
            { title: 'Giá', dataIndex: 'price', width: 120, render: (v, r: Course) => r.isFree ? <Tag color="green">Free</Tag> : fmt(v) },
            { title: 'Rating', dataIndex: 'averageRating', width: 80, render: (v) => `⭐ ${v}` },
            { title: 'Đã mua', dataIndex: 'purchased', width: 80, align: 'center' },
            { title: 'Status', dataIndex: 'status', width: 100, render: (v) => <Tag color={statusColors[v]}>{v.toUpperCase()}</Tag> },
            { title: 'Ngày tạo', dataIndex: 'createdAt', width: 100, render: (v) => dayjs(v).format('DD/MM/YY') },
            {
              title: 'Hành động', width: 160, align: 'center',
              render: (_, r: Course) => (
                <Space size="small">
                  {r.status === 'pending' && (
                    <>
                      <Button type="primary" size="small" icon={<CheckOutlined />} onClick={() => handleApprove(r.id)} loading={approving}></Button>
                      <Button danger size="small" icon={<CloseOutlined />} onClick={() => handleReject(r.id)} loading={rejecting}></Button>
                    </>
                  )}
                  <Popconfirm title="Xóa khóa học này?" onConfirm={() => handleDelete(r.id)}>
                    <Button size="small" danger icon={<DeleteOutlined />} />
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}
