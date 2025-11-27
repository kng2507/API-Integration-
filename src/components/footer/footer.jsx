import React from "react";
import { Layout } from "antd";

const { Footer } = Layout;

const AppFooter = () => {
    return (
        <Footer style={{ textAlign: "center", background: "rgba(138, 186, 231, 1)", color: "#000000ff" }}>
            @footer
        </Footer>
    );
};

export default AppFooter;
