// src/pages/Home.jsx

import ProductsTable from '../pages/products/productsTable';
import CategoriesTable from './categories/categoriesTable';

function Home() {
    return (
        <>
            <ProductsTable />
            <CategoriesTable />
        </>
    );
}

export default Home;
