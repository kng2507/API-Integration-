

import React from "react";
import { Layout, Menu, Badge } from "antd";
import { LoginOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const { Header } = Layout;

const AppHeader = ({ onOpenCart, cartCount = 0 }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const getSelectedKey = () => {
        if (location.pathname === "/categories") return "2";
        return "1";
    };

    return (
        <Header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "rgb(138,186,231)", position: 'sticky', top: 0, zIndex: 1000, width: '100%' }}>
            <div style={{ color: "white", fontSize: "20px", fontWeight: "bold" }}>MyShop</div>

            <Menu
                theme="dark"
                mode="horizontal"
                selectedKeys={[getSelectedKey()]}
                onClick={(e) => {
                    if (e.key === "1") navigate("/products");
                    if (e.key === "2") navigate("/categories");
                }}
                items={[
                    { key: "1", label: "Products" },
                    { key: "2", label: "Categories" },
                ]}
                style={{ background: "transparent", flex: 1, marginLeft: 20 }}
            />

            {/*  Giỏ hàng */}
            <Badge count={cartCount}>
                <ShoppingCartOutlined
                    onClick={onOpenCart}
                    style={{ fontSize: 24, cursor: "pointer", color: "white" }}
                />
            </Badge>

            {/* Login */}
            <div
                onClick={() => navigate("/login")}
                style={{
                    cursor: "pointer",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    marginLeft: 20,
                }}
            >
                <LoginOutlined style={{ fontSize: 20, marginRight: 5 }} />
                <span>Login</span>
            </div>

        </Header>
    );
};

export default AppHeader;

