import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import AppCart from "../../components/cart/cart";
import axios from "axios";
import { Table, Space, Button, Popconfirm, Input, Form, Modal, message } from "antd";
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useCartStore } from "../../store/cart.store";
import { useProductStore } from "../../store/product.store";

const API_BASE_URL = "https://lzmqrlddtkpzhnlgjlwq.supabase.co/functions/v1/products-api";

const ProductsTable = () => {
    const [data, setData] = useState([]);
    // const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    // const [currentPage, setCurrentPage] = useState(() => {
    //     return parseInt(searchParams.get("page")) || 1;
    // });
    // const [pageSize, setPageSize] = useState(() => {
    //     return parseInt(searchParams.get("limit")) || 10;
    // });
    const [searchText, setSearchText] = useState(() => {
        return searchParams.get("search") || "";
    });
    // const [total, setTotal] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [form] = Form.useForm();

    const addToCart = useCartStore(state => state.addToCart);

    const { products, loading, pagination, fetchProducts, setPage, setSearch } =
        useProductStore();

    // // giỏ hàng
    // const [cartItems, setCartItems] = useState(() => {
    //     const savedCart = localStorage.getItem("cartItems");
    //     return savedCart ? JSON.parse(savedCart) : [];
    // });

    // useEffect(() => {
    //     localStorage.setItem("cartItems", JSON.stringify(cartItems));
    // }, [cartItems]);



    // Hàm tạo query params
    const buildQueryParams = () => {
        return new URLSearchParams({
            page: currentPage,
            limit: pageSize,
            // ...(searchText && { }),
            search: searchText,
            sort_by: "created_at",
            sort_order: "desc"
        }).toString();
    };

    // const fetchProducts = useProductStore((state) => state.fetchProducts());
    // Fetch data từ API
    // const fetchProducts = async () => {
    //     setLoading(true);
    //     try {
    //         const queryParams = buildQueryParams();
    //         const response = await axios.get(`${API_BASE_URL}?${queryParams}`);

    //         // console.log("API Response:", response.data);

    //         const products = response.data.products.map((item, index) => ({
    //             key: item.id || index,
    //             id: item.id,
    //             name: item.name || "N/A",
    //             price: item.price || 0,
    //             description: item.description || "",
    //             stock_quantity: item.stock_quantity || 0,
    //             created_at: item.created_at || null,
    //         }));

    //         setData(products);
    //         setTotal(response.data.pagination?.total || 0);
    //     } catch (error) {
    //         console.error("Error fetching products:", error);
    //         message.error("Lỗi khi tải dữ liệu sản phẩm");
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    useEffect(() => {
        fetchProducts();
    }, []);
    // useEffect(() => {
    //     const page = parseInt(searchParams.get("page")) || 1;
    //     const limit = parseInt(searchParams.get("limit")) || 10;
    //     const search = searchParams.get("search") || "";

    //     setCurrentPage(page);
    //     setPageSize(limit);
    //     setSearchText(search);
    // }, []);

    // Thêm sản phẩm mới
    const handleAdd = () => {
        setIsEditing(false);
        setEditingProduct(null);
        form.resetFields();
        setIsModalOpen(true);
    };



    // //Thêm giỏ hàng
    // const handleAddToCart = (product) => {
    //     const current = JSON.parse(localStorage.getItem("cartItems")) || [];
    //     console.log(current);
    //     const exist = current.find(item => item.id === product.id);

    //     if (exist) {
    //         exist.quantity += 1;
    //     } else {
    //         current.push({ ...product, quantity: 1 });
    //     }

    //     localStorage.setItem("cartItems", JSON.stringify(current));
    // };




    // Sửa sản phẩm
    const handleEdit = (record) => {
        setIsEditing(true);
        setEditingProduct(record);
        form.setFieldsValue(record);
        setIsModalOpen(true);
    };

    // Xử lý submit form
    const handleSubmit = async () => {
        try {
            setLoading(true);
            const values = await form.validateFields();
            if (isEditing && editingProduct) {
                // Cập nhật sản phẩm
                await axios.put(`${API_BASE_URL}/${editingProduct.id}`, values);
                message.success("Cập nhật sản phẩm thành công!");
            } else {
                // Thêm sản phẩm mới
                await axios.post(API_BASE_URL, values);
                message.success("Thêm sản phẩm thành công!");
            }
            setIsModalOpen(false);
            fetchProducts(); // Refresh data
        } catch (error) {
            console.error("Error saving product:", error);
            // message.error(isEditing ? "Lỗi cập nhật sản phẩm" : "Lỗi thêm sản phẩm");
        } finally {
            setLoading(false);
        }
    };

    // Xóa sản phẩm
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_BASE_URL}/${id}`);
            message.success("Xóa sản phẩm thành công!");
            fetchProducts(); // Refresh data
        } catch (error) {
            console.error("Error deleting product:", error);
            message.error("Lỗi xóa sản phẩm");
        }
    };

    // Xử lý tìm kiếm
    // const handleSearch = (e) => {
    //     const value = e.target.value;
    //     setSearchText(value);
    //     setCurrentPage(1);
    //     setSearchParams({
    //         page: 1,
    //         limit: pageSize,
    //         // ...(value && { }),
    //         search: value,
    //     });
    // };
    const handleSearch = (e) => {
        setSearch(e.target.value, setSearchParams);
    };

    // Xử lý phân trang
    const handlePaginationChange = (page, size) => {
        setCurrentPage(page);
        setPageSize(size);
        setSearchParams({
            page: page,
            limit: size,
            search: searchText
        });
    };
    // const handlePaginationChange = (page, size) => {
    //     setPage(page, size);
    // };

    const columns = [
        {
            title: "Tên sản phẩm",
            dataIndex: "name",
            key: "name",
            // sorter: true,
        },
        {
            title: "Giá",
            dataIndex: "price",
            key: "price",
            // sorter: true,
            render: (price) =>
                price ? parseFloat(price).toLocaleString("vi-VN") + " ₫" : "Chưa có giá",
        },
        {
            title: "Mô tả",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Tồn kho",
            dataIndex: "stock_quantity",
            key: "stock_quantity",
            // sorter: true,
        },
        {
            title: "Ngày tạo",
            dataIndex: "created_at",
            key: "created_at",
            render: (date) =>
                date ? new Date(date).toLocaleDateString("vi-VN") : "—",
        },
        {
            title: "Hành động",
            key: "action",
            width: 150,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="primary"
                        icon={<ShoppingCartOutlined />}
                        onClick={() => addToCart(record)}
                        size="small"
                    >
                        Giỏ hàng
                    </Button>

                    <Button
                        type="primary"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                        // loading={loading}
                        size="small"
                    >
                        Sửa
                    </Button>
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa sản phẩm này?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Có"
                        cancelText="Không"
                    >
                        <Button
                            danger
                            icon={<DeleteOutlined />}
                            size="small"
                        >
                            Xóa
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <Input
                        placeholder="Tìm kiếm sản phẩm..."
                        value={searchText}
                        onChange={handleSearch}
                        prefix={<SearchOutlined />}
                        style={{ width: 300 }}
                        allowClear
                    />
                </div>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAdd}
                >
                    Thêm sản phẩm
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={products}
                loading={loading}
                pagination={{
                    current: pagination.page,
                    pageSize: pagination.limit,
                    total: pagination.total,
                    showSizeChanger: true,
                    pageSizeOptions: ["10", "20", "50", "100"],
                    // showQuickJumper: true,
                    // showTotal: (total, range) =>
                    //     `${range[0]}-${range[1]} của ${total} sản phẩm`,
                    onChange: handlePaginationChange,
                    onShowSizeChange: handlePaginationChange,
                }}
                rowKey="key"
            />

            {/* Modal thêm/sửa sản phẩm */}
            <Modal
                title={isEditing ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}
                open={isModalOpen}
                onOk={handleSubmit}
                onCancel={() => {
                    setIsModalOpen(false);
                    form.resetFields();
                }}

                okText={isEditing ? "Cập nhật" : "Thêm"}
                confirmLoading={loading}

                cancelText="Hủy"
                width={600}
            >
                <Form form={form} layout="vertical" initialValues={{ stock_quantity: 0 }}>
                    <Form.Item
                        name="name"
                        label="Tên sản phẩm"
                        rules={[{ required: true, message: "Vui lòng nhập tên sản phẩm!" }]}
                    >
                        <Input placeholder="Nhập tên sản phẩm" />
                    </Form.Item>
                    <Form.Item
                        name="price"
                        label="Giá"
                        rules={[{ required: true, message: "Vui lòng nhập giá!" }]}
                    >
                        <Input type="number" placeholder="Nhập giá sản phẩm" addonAfter="₫" />
                    </Form.Item>
                    <Form.Item name="description" label="Mô tả">
                        <Input.TextArea rows={3} placeholder="Nhập mô tả sản phẩm" />
                    </Form.Item>
                    <Form.Item name="stock_quantity" label="Tồn kho">
                        <Input type="number" placeholder="Nhập số lượng tồn kho" min={0} />
                    </Form.Item>
                </Form>
            </Modal>



        </div>
    );
};

export default ProductsTable;












