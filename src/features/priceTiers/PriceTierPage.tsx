import { useState } from 'react';
import { Table, Card, Button, Space, Typography, Modal, Form, Input, InputNumber, Switch, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useGetPriceTiersQuery, useCreatePriceTierMutation, useUpdatePriceTierMutation, useDeletePriceTierMutation } from './priceTierApi';
import type { PriceTier } from '../../types';

const fmt = (v: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(v);

export default function PriceTierPage() {
  const { data, isLoading } = useGetPriceTiersQuery();
  const [create] = useCreatePriceTierMutation();
  const [update] = useUpdatePriceTierMutation();
  const [del] = useDeletePriceTierMutation();
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<PriceTier | null>(null);
  const [form] = Form.useForm();

  const list = data?.data || [];

  const openCreate = () => { setEditing(null); form.resetFields(); form.setFieldsValue({ isActive: true }); setModal(true); };
  const openEdit = (t: PriceTier) => { setEditing(t); form.setFieldsValue({ ...t, isActive: !!t.isActive }); setModal(true); };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) {
      await update({ id: editing.id, body: values }).unwrap();
      message.success('Cập nhật thành công');
    } else {
      await create(values).unwrap();
      message.success('Tạo thành công');
    }
    setModal(false);
  };

  return (
    <div>
      <Typography.Title level={4}>💰 Quản lý bảng giá</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate} style={{ marginBottom: 16 }}>Thêm bảng giá</Button>
        <Table dataSource={list} rowKey="id" loading={isLoading}
          columns={[
            { title: 'Tên', dataIndex: 'label' },
            { title: 'Giá', dataIndex: 'price', render: (v) => fmt(Number(v)) },
            { title: 'Tiền tệ', width: 80, render: () => 'VND' },
            { title: 'Kích hoạt', dataIndex: 'isActive', width: 80, render: (v) => !v ? '✅' : '❌' },
            {
              title: '', width: 120, align: 'center' as const,
              render: (_: any, r: PriceTier) => (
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

      <Modal title={editing ? 'Sửa bảng giá' : 'Thêm bảng giá'} open={modal} onOk={handleSubmit} onCancel={() => setModal(false)} okText="Lưu">
        <Form form={form} layout="vertical">
          <Form.Item name="label" label="Label" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="price" label="Giá (VND)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} min={0} /></Form.Item>
          <Form.Item name="isActive" label="Active" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
