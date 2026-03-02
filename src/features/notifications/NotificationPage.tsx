import { useState } from 'react';
import { Card, List, Typography, Button, Badge, Space, Tag, Empty, Popconfirm, message } from 'antd';
import { CheckOutlined, ClearOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';
import {
  useGetMyNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
  useDeleteNotificationMutation,
  useClearReadMutation,
} from './notificationApi';

dayjs.extend(relativeTime);
dayjs.locale('vi');

export default function NotificationPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetMyNotificationsQuery({ page, limit: 20 });
  const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead] = useMarkAllAsReadMutation();
  const [del] = useDeleteNotificationMutation();
  const [clearRead] = useClearReadMutation();

  const notifications = data?.data?.notifications || [];
  const total = data?.data?.total || 0;
  const unreadCount = data?.data?.unreadCount || 0;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          🔔 Thông báo <Badge count={unreadCount} style={{ marginLeft: 8 }} />
        </Typography.Title>
        <Space>
          <Button icon={<CheckOutlined />} onClick={async () => { await markAllAsRead().unwrap(); message.success('Đã đọc tất cả'); }}>
            Đọc tất cả
          </Button>
          <Popconfirm title="Xóa tất cả đã đọc?" onConfirm={async () => { await clearRead().unwrap(); message.success('Đã xóa'); }}>
            <Button danger icon={<ClearOutlined />}>Xóa đã đọc</Button>
          </Popconfirm>
        </Space>
      </div>

      <Card style={{ borderRadius: 12 }}>
        <List
          loading={isLoading}
          dataSource={notifications}
          locale={{ emptyText: <Empty description="Không có thông báo" /> }}
          pagination={{ current: page, pageSize: 20, total, onChange: setPage }}
          renderItem={(item) => (
            <List.Item
              style={{ background: item.isRead ? 'transparent' : 'rgba(102,126,234,0.04)', borderRadius: 8, padding: '12px 16px', marginBottom: 4 }}
              actions={[
                !item.isRead && <Button size="small" type="link" onClick={() => markAsRead(item.id)}>Đánh dấu đọc</Button>,
                <Button size="small" type="link" danger onClick={() => del(item.id)}>Xóa</Button>,
              ].filter(Boolean)}
            >
              <List.Item.Meta
                title={
                  <Space>
                    {!item.isRead && <Badge status="processing" />}
                    <span>{item.title}</span>
                    <Tag>{item.type}</Tag>
                  </Space>
                }
                description={
                  <>
                    <div>{item.message}</div>
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>{dayjs(item.createdAt).fromNow()}</Typography.Text>
                  </>
                }
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}
