import { create } from "zustand";
import { persist } from "zustand/middleware"; // lưu localStorage

export const useCartStore = create(
    persist(
        (set, get) => ({
            cartItems: [],

            //phải khai báo openForm bên này thì bên mainLayout mới nhận
            openCartForm: false,
            setOpenCartForm: (value) => set({ openCartForm: value }),

            // Thêm sản phẩm vào giỏ
            addToCart: (product) =>
                set((state) => {
                    const existingItem = state.cartItems.find((item) => item.id === product.id);
                    if (existingItem) {
                        return {
                            cartItems: state.cartItems.map((item) =>
                                item.id === product.id
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            ),
                        };
                    }
                    return {
                        cartItems: [...state.cartItems, { ...product, quantity: 1 }],
                    };
                }),

            // Xóa sản phẩm
            removeFromCart: (id) =>
                set((state) => ({
                    cartItems: state.cartItems.filter((item) => item.id !== id),
                })),

            // Tăng/giảm số lượng
            updateQuantity: (id, type) =>
                set((state) => ({
                    cartItems: state.cartItems.map((item) =>
                        item.id === id
                            ? {
                                ...item,
                                quantity: type === "increase"
                                    ? item.quantity + 1
                                    : Math.max(1, item.quantity - 1),
                            }
                            : item
                    ),
                })),
            cartCount: () =>
                //đếm số lượng theo sản phẩm
                get().cartItems.reduce((sum, item) => sum + item.quantity, 0),

            //đếm số lượng theo loại sản phẩm
            // get().cartItems.length

        }),
        {
            name: "cart-storage", //  localStorage key
        }
    )
);
