import { CartItem } from "@/types/products/cart-item";
import { Product } from "@/types/products/products";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartState {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cart: [],
      clearCart: () => set({ cart: [] }),
      addToCart: (product, quantity = 1) =>
        set((state) => {
          if (product.stock <= 0 || quantity <= 0) {
            return state;
          }

          const existingItem = state.cart.find(
            (item) => item.product._id === product._id,
          );

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.product._id === product._id
                  ? {
                      ...item,
                      quantity: Math.min(
                        item.quantity + quantity,
                        product.stock,
                      ),
                    }
                  : item,
              ),
            };
          }

          return {
            cart: [
              ...state.cart,
              {
                product,
                quantity: Math.min(quantity, product.stock),
              },
            ],
          };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product._id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.flatMap((item) => {
            if (item.product._id !== id) return [item];

            if (item.product.stock <= 0) return [];

            return [
              {
                ...item,
                quantity: Math.max(1, Math.min(quantity, item.product.stock)),
              },
            ];
          }),
        })),
    }),
    {
      name: "cart-storage",

      version: 1,

      migrate: () => {
        return {
          cart: [],
        };
      },
    },
  ),
);

export default useCartStore;
