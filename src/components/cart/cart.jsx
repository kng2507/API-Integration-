import React, { useEffect, useState } from "react";
import { Modal, Table, Button, Popconfirm } from "antd";
import { useCartStore } from "../../store/cart.store";

const AppCart = ({ openCartForm, setOpenCartForm }) => {
    // const [cartItems, setCartItems] = useState([]);
    const { cartItems, removeFromCart, updateQuantity } = useCartStore();

    // //  Mở giỏ hàng → lấy dữ liệu từ localStorage
    // useEffect(() => {
    //     if (openCartForm) {
    //         const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    //         setCartItems(savedCart);
    //     }
    // }, [openCartForm]);

    // //  Hàm xóa sản phẩm khỏi giỏ hàng
    // const handleDelete = (id) => {
    //     const updatedCart = cartItems.filter(item => item.id !== id);
    //     setCartItems(updatedCart);                     // Cập nhật state
    //     localStorage.setItem("cartItems", JSON.stringify(updatedCart)); // Lưu lại localStorage
    //     // message.success("Đã xóa sản phẩm khỏi giỏ hàng");
    // };

    // //  Hàm cập nhật số lượng (tăng/giảm)
    // const updateQuantity = (id, type) => {
    //     const updatedCart = cartItems.map(item => {
    //         if (item.id === id) {
    //             const newQty = type === "increase" ? item.quantity + 1 : item.quantity - 1;
    //             return { ...item, quantity: newQty > 1 ? newQty : 1 }; // Không giảm dưới 1
    //         }
    //         return item;
    //     });

    //     setCartItems(updatedCart);
    //     localStorage.setItem("cartItems", JSON.stringify(updatedCart)); // Lưu lại
    // };

    //  Cột hiển thị bảng
    const columns = [
        { title: "Sản phẩm", dataIndex: "name" },
        {
            title: "Giá",
            dataIndex: "price",
            render: (p) => (p || 0).toLocaleString("vi-VN") + " ₫"
        },
        {
            title: "Số lượng",
            dataIndex: "quantity",
            render: (qty, record) => (
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Button size="small" onClick={() => updateQuantity(record.id, "decrease")}>−</Button>
                    <span>{qty}</span>
                    <Button size="small" onClick={() => updateQuantity(record.id, "increase")}>+</Button>
                </div>
            )
        },
        {
            title: "Tổng",
            render: (_, r) =>
                ((r.price || 0) * (r.quantity || 0)).toLocaleString("vi-VN") + " ₫"
        },
        {
            title: "Hành động",
            render: (_, record) => (
                <Popconfirm
                    title="Bạn chắc chắn xoá?"
                    onConfirm={() => removeFromCart(record.id)}
                    okText="Xoá"
                    cancelText="Hủy"
                >
                    <Button danger size="small">Xoá</Button>
                </Popconfirm>
            )
        }
    ];
    const totalPrice = cartItems.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    return (

        <Modal
            title="🛒 Giỏ hàng của bạn"
            open={openCartForm}
            onCancel={() => setOpenCartForm(false)}
            footer={null}
            width={700}
        >
            {cartItems.length > 0 ? (
                <>
                    <Table
                        dataSource={cartItems}
                        columns={columns}
                        pagination={false}
                        rowKey="id"
                    />

                    {/* Tổng tiền  */}
                    <div style={{
                        textAlign: "right",
                        marginTop: "16px",
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}>
                        Tổng tiền: {totalPrice.toLocaleString("vi-VN")} ₫
                    </div>
                </>

            ) : (
                <p>Giỏ hàng trống</p>
            )}
        </Modal>
    );
};

export default AppCart;
