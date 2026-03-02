import { useState } from 'react';
import { Table, Card, Button, Space, Typography, Modal, Form, Input, InputNumber, Select, DatePicker, Switch, Tag, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useGetPromotionsQuery, useCreatePromotionMutation, useUpdatePromotionMutation, useDeletePromotionMutation } from './promotionApi';
import type { Promotion } from '../../types';

export default function PromotionPage() {
  const { data, isLoading } = useGetPromotionsQuery();
  const [create] = useCreatePromotionMutation();
  const [update] = useUpdatePromotionMutation();
  const [del] = useDeletePromotionMutation();
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Promotion | null>(null);
  const [form] = Form.useForm();

  const list = data?.data || [];

  const openCreate = () => { setEditing(null); form.resetFields(); form.setFieldsValue({ scope: 'all', isActive: true, discountPercent: 10 }); setModal(true); };
  const openEdit = (p: Promotion) => {
    setEditing(p);
    form.setFieldsValue({ ...p, isActive: !!p.isActive, startsAt: dayjs(p.startsAt), endsAt: dayjs(p.endsAt) });
    setModal(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    const body = { ...values, startsAt: values.startsAt?.toISOString(), endsAt: values.endsAt?.toISOString() };
    try {
      if (editing) {
        await update({ id: editing.id, body }).unwrap();
        message.success('Cập nhật thành công');
      } else {
        await create(body).unwrap();
        message.success('Tạo thành công');
      }
      setModal(false);
    } catch (err: any) {
      message.error(err?.data?.message || 'Có lỗi xảy ra!');
    }
  };

  return (
    <div>
      <Typography.Title level={4}>🏷 Quản lý khuyến mãi</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate} style={{ marginBottom: 16 }}>Thêm khuyến mãi</Button>
        <Table dataSource={list} rowKey="id" loading={isLoading}
          columns={[
            { title: 'Tên', dataIndex: 'name', ellipsis: true },
            { title: 'Mô tả', dataIndex: 'description', ellipsis: true, render: (v) => v || '—' },
            { title: 'Giảm %', dataIndex: 'discountPercent', width: 100, render: (v) => `${v}%` },
            { title: 'Phạm vi', dataIndex: 'scope', width: 150, render: (v) => {
              const labels: Record<string, string> = { all: 'Tất cả', specific_tiers: 'Theo tier', specific_categories: 'Theo danh mục' };
              return labels[v] || v;
            }},
            { title: 'Bắt đầu', dataIndex: 'startsAt', width: 120, render: (v) => dayjs(v).format('DD/MM/YYYY') },
            { title: 'Kết thúc', dataIndex: 'endsAt', width: 120, render: (v) => dayjs(v).format('DD/MM/YYYY') },
            { title: 'Trạng thái', dataIndex: 'isActive', width: 120, render: (v) => !!v ? <Tag color="green">ON</Tag> : <Tag>OFF</Tag> },
            {
              title: '', width: 120, align: 'center' as const,
              render: (_: any, r: Promotion) => (
                <Space>
                  <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(r)} />
                  <Popconfirm title="Xóa?" onConfirm={async () => { await del(r.id).unwrap(); message.success('Đã xóa'); }}>
                    <Button size="small" danger icon={<DeleteOutlined />} />
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      </Card>

      <Modal title={editing ? 'Sửa KM' : 'Thêm KM'} open={modal} onOk={handleSubmit} onCancel={() => setModal(false)} okText="Lưu" width={500}>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="discountPercent" label="Giảm (%)" rules={[{ required: true }]}>
            <InputNumber min={0} max={100} addonAfter="%" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="scope" label="Phạm vi">
            <Select options={[
              { value: 'all', label: 'Tất cả' },
              { value: 'specific_tiers', label: 'Theo Tier giá' },
              { value: 'specific_categories', label: 'Theo danh mục' },
            ]} />
          </Form.Item>
          <Space>
            <Form.Item name="startsAt" label="Bắt đầu" rules={[{ required: true }]}><DatePicker /></Form.Item>
            <Form.Item name="endsAt" label="Kết thúc" rules={[{ required: true }]}><DatePicker /></Form.Item>
          </Space>
          <Form.Item name="isActive" label="Active" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
