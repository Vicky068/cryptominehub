"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { miners } from "@/lib/data";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  subtotal: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((cartItem) => cartItem.slug === item.slug);

          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((cartItem) =>
                cartItem.slug === item.slug
                  ? { ...cartItem, quantity: cartItem.quantity + quantity }
                  : cartItem,
              ),
            };
          }

          return {
            isOpen: true,
            items: [...state.items, { ...item, quantity }],
          };
        }),
      removeItem: (slug) => set((state) => ({ items: state.items.filter((item) => item.slug !== slug) })),
      updateQuantity: (slug, quantity) =>
        set((state) => ({
          items: state.items.map((item) => (item.slug === slug ? { ...item, quantity: Math.max(1, quantity) } : item)),
        })),
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      subtotal: () => get().items.reduce((total, item) => total + item.price * item.quantity, 0),
    }),
    {
      name: "cryptominehub-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export function cartItemFromSlug(slug: string) {
  const miner = miners.find((item) => item.slug === slug);
  if (!miner) return null;

  return {
    slug: miner.slug,
    name: miner.name,
    brand: miner.brand,
    price: miner.price,
  };
}
