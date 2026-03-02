import { useState } from 'react';
import { Form, Input, Button, Card, Typography, message, Space } from 'antd';
import { LockOutlined, MailOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation } from './authApi';
import { setCredentials } from './authSlice';
import { useAppDispatch } from '../../app/hooks';

const { Title, Text } = Typography;

export default function LoginPage() {
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onFinish = async (values: { email: string; password: string }) => {
    try {
      const result = await login(values).unwrap();
      const { accessToken, refreshToken, user } = result.data;
      if (user.role !== 'admin') {
        message.error('Bạn không có quyền truy cập trang quản trị');
        return;
      }
      dispatch(setCredentials({ token: accessToken, refreshToken, user }));
      message.success('Đăng nhập thành công!');
      navigate('/');
    } catch (err: any) {
      message.error(err?.data?.message || 'Email hoặc mật khẩu không đúng');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }}>
      <Card
        style={{ width: 420, borderRadius: 12, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
        styles={{ body: { padding: '40px 32px' } }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
          <BookOutlined style={{ fontSize: 48, color: '#667eea' }} />
          <div>
            <Title level={3} style={{ margin: 0 }}>LMS Admin</Title>
            <Text type="secondary">Đăng nhập để quản trị hệ thống</Text>
          </div>
        </Space>

        <Form layout="vertical" onFinish={onFinish} style={{ marginTop: 32 }} size="large">
          <Form.Item name="email" rules={[{ required: true, message: 'Nhập email' }, { type: 'email' }]}>
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: 'Nhập mật khẩu' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={isLoading}
              style={{ height: 48, borderRadius: 8, background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
