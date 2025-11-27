import React, { useState, useEffect } from "react";
import { Layout } from "antd";
import AppHeader from "../components/header/header";
import AppCart from "../components/cart/cart";
import AppFooter from "../components/footer/footer";
import { Outlet } from "react-router-dom";
import { useCartStore } from "../store/cart.store";

const { Content } = Layout;

const MainLayout = () => {
    const openCartForm = useCartStore((state) => state.openCartForm);
    const setOpenCartForm = useCartStore((state) => state.setOpenCartForm);

    const cartCount = useCartStore((state) => state.cartCount());

    // const [openCartForm, setOpenCartForm] = useState(false);
    // const [cartCount, setCartCount] = useState(0); // số lượng sp trong cart (tạm)


    // useEffect(() => {
    //     const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    //     setCartCount(savedCart.length);   // Đếm theo số sản phẩm khác nhau
    //     // Nếu muốn đếm tổng số lượng: 
    //     // setCartCount(savedCart.reduce((sum, item) => sum + item.quantity, 0));
    // }, [openCartForm]); // Cập nhật mỗi khi mở/đóng giỏ

    // // const handleOpenCart = () => {
    // //     setOpenCartForm(true);
    // // };

    return (
        <Layout>
            <AppHeader
                onOpenCart={() => setOpenCartForm(true)}
                cartCount={cartCount}
            />

            <Content style={{ padding: 20 }}>
                <Outlet />
            </Content>

            <AppCart
                openCartForm={openCartForm}
                setOpenCartForm={setOpenCartForm}
            />
        </Layout>
    );
};

export default MainLayout;
