import { create } from "zustand";
import { productService } from "../services/product.service";

export const useProductStore = create((set, get) => ({
    products: [],
    pagination: {
        page: 1,
        limit: 10,
        total: 0,
    },
    loading: false,

    setPage: (page, limit) => {
        set({
            pagination: {
                ...get().pagination,
                page,
                limit: limit ?? get().pagination.limit,
            }
        });
        get().fetchProducts();
    },

    setSearch: (search) => {
        set({
            search: value,
            pagination: {
                ...get().pagination,
                page: 1, // reset về trang 1 khi search
            }
        });
        set({

        });
        get().fetchProducts();
    },

    fetchProducts: async () => {
        set({ loading: true });

        const { page, limit } = get().pagination;
        const { search } = get();

        try {
            const res = await productService.getAll(page, limit, search);

            const products = res.data.products.map((item, index) => ({
                key: item.id || index,
                id: item.id,
                name: item.name,
                price: item.price,
                description: item.description,
                stock_quantity: item.stock_quantity,
                created_at: item.created_at,
            }));

            set({
                products,
                pagination: {
                    ...get().pagination,
                    total: res.data.pagination?.total || 0
                }
            });

        } catch (error) {
            console.error(error);
        } finally {
            set({ loading: false });
        }
    },

    addProduct: async (product) => {
        const res = await productService.create(product);
        set({ products: [...get().products, res.data] });
    },

    updateProduct: async (id, data) => {
        const res = await productService.update(id, data);
        set({
            products: get().products.map((p) => (p.id === id ? res.data : p)),
        });
    },

    deleteProduct: async (id) => {
        await productService.remove(id);
        set({ products: get().products.filter((p) => p.id !== id) });
    },
}));
