"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { MenuItem } from "@/data/menu";

export type CartItem = {
  item: MenuItem;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (name: string) => void;
  clearCart: () => void;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.item.name === item.name);
      if (existing) {
        return prev.map((i) =>
          i.item.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeItem = (name: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.item.name === name);
      if (existing && existing.quantity > 1) {
        return prev.map((i) =>
          i.item.name === name ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prev.filter((i) => i.item.name !== name);
    });
  };

  const clearCart = () => setItems([]);

  const totalPrice = items.reduce(
    (total, current) => total + current.item.price * current.quantity,
    0
  );

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}