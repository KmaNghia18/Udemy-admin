import { useState } from 'react';
import { Table, Card, Button, Space, Typography, Popconfirm, message, Modal, Form, Input, Select, Upload, Image } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UploadOutlined, SearchOutlined } from '@ant-design/icons';
import { useGetCategoriesQuery, useCreateCategoryMutation, useUpdateCategoryMutation, useDeleteCategoryMutation } from './categoryApi';
import type { Category } from '../../types';

export default function CategoryPage() {
  const { data, isLoading } = useGetCategoriesQuery();
  const [create] = useCreateCategoryMutation();
  const [update] = useUpdateCategoryMutation();
  const [del] = useDeleteCategoryMutation();
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm();

  const list = (data?.data || []).filter(c => !searchText || c.name.toLowerCase().includes(searchText.toLowerCase()));

  const openCreate = () => { setEditing(null); form.resetFields(); setModal(true); };
  const openEdit = (c: Category) => { setEditing(c); form.setFieldsValue({ name: c.name, description: c.description, parentId: c.parentId }); setModal(true); };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    const fd = new FormData();
    fd.append('name', values.name);
    if (values.description) fd.append('description', values.description);
    if (values.parentId) fd.append('parentId', values.parentId);
    if (values.icon?.file) fd.append('icon', values.icon.file);

    if (editing) {
      await update({ id: editing.id, body: fd }).unwrap();
      message.success('Cập nhật thành công');
    } else {
      await create(fd).unwrap();
      message.success('Tạo thành công');
    }
    setModal(false);
  };

  return (
    <div>
      <Typography.Title level={4}>📂 Quản lý danh mục</Typography.Title>
      <Card style={{ borderRadius: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, gap: 12 }}>
          <Input.Search
            placeholder="Tìm kiếm danh mục..."
            allowClear
            onSearch={setSearchText}
            onChange={e => setSearchText(e.target.value)}
            value={searchText}
            style={{ maxWidth: 320 }}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Thêm danh mục</Button>
        </div>
        <Table dataSource={list} rowKey="id" loading={isLoading}
          columns={[
            {
              title: 'Ảnh', dataIndex: 'iconUrl', width: 60,
              render: (v) => v ? <Image src={v} width={32} height={32} style={{ borderRadius: 4 }} /> : '—',
            },
            { title: 'Tên', dataIndex: 'name' },
            { title: 'Slug', dataIndex: 'slug', render: (v) => <code>{v}</code> },
            { title: 'Mô tả', dataIndex: 'description', ellipsis: true, render: (v) => v || '—' },
            {
              title: 'Danh mục cha', dataIndex: 'parentId', width: 150,
              render: (v) => { const p = list.find((c) => c.id === v); return p?.name || '—'; },
            },
            {
              title: '', width: 120, align: 'center' as const,
              render: (_: any, r: Category) => (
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

      <Modal title={editing ? 'Sửa danh mục' : 'Thêm danh mục'} open={modal} onOk={handleSubmit} onCancel={() => setModal(false)} okText="Lưu">
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="parentId" label="Danh mục cha">
            <Select allowClear placeholder="Không có" options={list.filter(c => c.id !== editing?.id).map(c => ({ value: c.id, label: c.name }))} />
          </Form.Item>
          <Form.Item name="icon" label="Icon">
            <Upload maxCount={1} beforeUpload={() => false} listType="picture"><Button icon={<UploadOutlined />}>Chọn ảnh</Button></Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
