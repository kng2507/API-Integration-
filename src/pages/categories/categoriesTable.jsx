import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Space, Button, Popconfirm, Input, Form, Modal, message } from "antd";
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const CATEGORIES_API_URL = "https://lzmqrlddtkpzhnlgjlwq.supabase.co/functions/v1/categories-api";

const CategoriesTable = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [form] = Form.useForm();


    const fetchCategories = async () => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams({
                page: currentPage,
                limit: pageSize,
                ...(searchText && { search: searchText }),
                sort_by: "created_at",
                sort_order: "desc"
            }).toString();

            const response = await axios.get(`${CATEGORIES_API_URL}?${queryParams}`);

            const categories = response.data.map((item) => ({
                key: item.id,
                id: item.id,
                name: item.name || "N/A",
                description: item.description || "",
                created_at: item.created_at || null,
            }));

            setData(categories);
            setTotal(response.data.length || 0);
        } catch (error) {
            console.error("Error fetching categories:", error);
            message.error("Lỗi khi tải dữ liệu danh mục");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchCategories();
    }, [currentPage, pageSize, searchText]);

    const handleAdd = () => {
        setIsEditing(false);
        setEditingCategory(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleEdit = (record) => {
        setIsEditing(true);
        setEditingCategory(record);
        form.setFieldsValue(record);
        setIsModalOpen(true);
    };

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            if (isEditing && editingCategory) {
                await axios.put(`${CATEGORIES_API_URL}/${editingCategory.id}`, values);
                message.success("Cập nhật danh mục thành công!");
            } else {
                await axios.post(CATEGORIES_API_URL, values);
                message.success("Thêm danh mục thành công!");
            }
            setIsModalOpen(false);
            fetchCategories();
        } catch (error) {
            message.error(isEditing ? "Lỗi cập nhật danh mục" : "Lỗi thêm danh mục");
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${CATEGORIES_API_URL}/${id}`);
            message.success("Xóa danh mục thành công!");
            fetchCategories();
        } catch (error) {
            message.error("Lỗi xóa danh mục");
        }
    };

    const handleSearch = (e) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handlePaginationChange = (page, pageSize) => {
        setCurrentPage(page);
        setPageSize(pageSize);
    };

    const columns = [
        {
            title: "Tên danh mục",
            dataIndex: "name",
            key: "name",
            // sorter: true
        },
        {
            title: "Mô tả",
            dataIndex: "description",
            key: "description"
        },
        {
            title: "Ngày tạo",
            dataIndex: "created_at",
            key: "created_at",
            render: (date) => date ? new Date(date).toLocaleDateString("vi-VN") : "—",
        },
        {
            title: "Hành động",
            key: "action",
            width: 150,
            render: (_, record) => (
                <Space size="middle">
                    <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small">Sửa</Button>
                    <Popconfirm title="Xóa danh mục này?" onConfirm={() => handleDelete(record.id)}>
                        <Button danger icon={<DeleteOutlined />} size="small">Xóa</Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Input
                    placeholder="Tìm kiếm danh mục..."
                    value={searchText}
                    onChange={handleSearch}
                    prefix={<SearchOutlined />}
                    style={{ width: 300 }}
                    allowClear
                />
                <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                    Thêm danh mục
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={data}
                loading={loading}
                pagination={{
                    current: currentPage,
                    pageSize: pageSize,
                    total: total,
                    showSizeChanger: true,
                    pageSizeOptions: ["10", "20", "50", "100"],
                    onChange: handlePaginationChange,
                    onShowSizeChange: handlePaginationChange,
                }}
                rowKey="key"
            />

            <Modal
                title={isEditing ? "Sửa danh mục" : "Thêm danh mục mới"}
                open={isModalOpen}
                onOk={handleSubmit}
                onCancel={() => { setIsModalOpen(false); form.resetFields(); }}
                okText={isEditing ? "Cập nhật" : "Thêm"}
                width={600}
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="name" label="Tên danh mục" rules={[{ required: true }]}>
                        <Input placeholder="Nhập tên danh mục" />
                    </Form.Item>
                    <Form.Item name="description" label="Mô tả">
                        <Input.TextArea rows={3} placeholder="Nhập mô tả" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default CategoriesTable;