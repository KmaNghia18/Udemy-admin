import { Table, Card, Tag, Button, Space, Typography, Popconfirm, message, Avatar } from 'antd';
import { CheckOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useGetInstructorsQuery, useApproveInstructorMutation, useDeleteInstructorMutation } from './instructorApi';
import type { Instructor } from '../../types';

export default function InstructorListPage() {
  const { data, isLoading } = useGetInstructorsQuery();
  const [approve, { isLoading: approving }] = useApproveInstructorMutation();
  const [del] = useDeleteInstructorMutation();

  const list = data?.data || [];

  return (
    <div>
      <Typography.Title level={4}>🎓 Quản lý Instructors</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <Table dataSource={list} rowKey="id" loading={isLoading}
          columns={[
            {
              title: 'Ảnh', width: 60,
              render: (_, r: Instructor) => <Avatar src={r.user?.avatarUrl} icon={<UserOutlined />} />,
            },
            { title: 'Tên', render: (_, r: Instructor) => r.user?.name || '—' },
            { title: 'Email', render: (_, r: Instructor) => r.user?.email || '—' },
            { title: 'Chuyên môn', dataIndex: 'bio', ellipsis: true, render: (v) => v || '—' },
            { title: 'Kinh nghiệm', dataIndex: 'experience', width: 120, render: (v) => v ? `${v} năm` : '—' },
            { title: 'Đánh giá', dataIndex: 'averageRating', width: 80, render: (v) => v > 0 ? `⭐ ${v}` : '—' },
            {
              title: 'Trạng thái', dataIndex: 'approved', width: 120,
              render: (v) => v ? <Tag color="green">Đã duyệt</Tag> : <Tag color="orange">Chờ duyệt</Tag>,
            },
            { title: 'Ngày ĐK', dataIndex: 'createdAt', width: 100, render: (v) => dayjs(v).format('DD/MM/YY') },
            {
              title: 'Hành động', width: 160, align: 'center' as const,
              render: (_: any, r: Instructor) => (
                <Space>
                  {!r.approved && (
                    <Button type="primary" size="small" icon={<CheckOutlined />} loading={approving}
                      onClick={async () => { await approve(r.id).unwrap(); message.success('Đã duyệt'); }}>
                      Duyệt
                    </Button>
                  )}
                  <Popconfirm title="Xóa instructor?" onConfirm={async () => { await del(r.id).unwrap(); message.success('Đã xóa'); }}>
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
