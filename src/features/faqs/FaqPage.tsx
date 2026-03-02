import { useState } from 'react';
import { Table, Card, Button, Space, Typography, Modal, Form, Input, Switch, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useGetFaqsQuery, useCreateFaqMutation, useUpdateFaqMutation, useDeleteFaqMutation } from './faqApi';
import type { Faq } from '../../types';

export default function FaqPage() {
  const { data, isLoading } = useGetFaqsQuery();
  const [create] = useCreateFaqMutation();
  const [update] = useUpdateFaqMutation();
  const [del] = useDeleteFaqMutation();
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Faq | null>(null);
  const [form] = Form.useForm();

  const list = data?.data || [];

  const openCreate = () => { setEditing(null); form.resetFields(); form.setFieldsValue({ isActive: true }); setModal(true); };
  const openEdit = (f: Faq) => { setEditing(f); form.setFieldsValue({ ...f, isActive: !!f.isActive }); setModal(true); };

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
      <Typography.Title level={4}>❓ Quản lý FAQ</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate} style={{ marginBottom: 16 }}>Thêm FAQ</Button>
        <Table dataSource={list} rowKey="id" loading={isLoading}
          columns={[
            { title: 'Danh mục', dataIndex: 'category', width: 120 },
            { title: 'Câu hỏi', dataIndex: 'question', ellipsis: true },
            { title: 'Câu trả lời', dataIndex: 'answer', ellipsis: true },
            { title: 'Trạng thái', dataIndex: 'isActive', width: 120, render: (v) => !v ? '✅' : '❌' },
            {
              title: '', width: 120, align: 'center' as const,
              render: (_: any, r: Faq) => (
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

      <Modal title={editing ? 'Sửa FAQ' : 'Thêm FAQ'} open={modal} onOk={handleSubmit} onCancel={() => setModal(false)} okText="Lưu" width={600}>
        <Form form={form} layout="vertical">
          <Form.Item name="category" label="Danh mục" rules={[{ required: true }]}><Input placeholder='Ví dụ: Thanh toán, Tài khoản...' /></Form.Item>
          <Form.Item name="question" label="Câu hỏi" rules={[{ required: true }]}><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="answer" label="Câu trả lời" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
          <Form.Item name="isActive" label="Active" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
