// import { Routes, Route } from 'react-router-dom';
// import MainLayout from '../layout/mainLayout';
// import Home from '../pages/home';// hoặc page chính của bạn


// function AppRoutes() {
//     return (
//         <MainLayout>
//             <Routes>
//                 <Route path="/" element={<Home />} />

//             </Routes>
//         </MainLayout>
//     );
// }

// export default AppRoutes;



// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Layout } from "antd";
// import AppHeader from "./components/AppHeader";
// import ProductsTable from "./components/ProductsTable";
// import CategoriesTable from "./components/CategoriesTable";

// const { Content } = Layout;

// const App = () => {
//     return (
//         <Router>
//             <Layout style={{ minHeight: "100vh" }}>
//                 <AppHeader />
//                 <Content style={{ padding: "0 50px", marginTop: 24 }}>
//                     <Routes>
//                         <Route path="/products" element={<ProductsTable />} />
//                         <Route path="/categories" element={<CategoriesTable />} />
//                         {/* Default route */}
//                         <Route path="/" element={<ProductsTable />} />
//                     </Routes>
//                 </Content>
//             </Layout>
//         </Router>
//     );
// };

// export default App;



import { Routes, Route, Outlet } from "react-router-dom";
import MainLayout from "../layout/mainLayout";
import Home from "../pages/home";
import ProductsTable from "../pages/products/productsTable";
import CategoriesTable from "../pages/categories/categoriesTable";
import LoginPage from "../components/login/login";

function AppRoutes() {
    return (
        <Routes>
            {/* Layout bọc tất cả routes con */}
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} /> {/* tương đương path="/" */}
                {/* Ví dụ thêm các route khác */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="products" element={<ProductsTable />} />
                <Route path="categories" element={<CategoriesTable />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;
