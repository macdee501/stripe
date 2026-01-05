// src/context/CartContext.tsx
import { Product } from "@/data/types/Product";
import React, { createContext, useContext, useState } from "react";

type CartItem = Product & { quantity: number };

// Define the shape of the context
type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};

// Create the context
const CartContext = createContext<CartContextType | undefined>(undefined);

// Create the provider component
export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Add item to cart
  const addToCart = (product: Product) => {
    // Check if product already in cart
    setCart((prev) => {
      const existing = prev.find((item) => item.$id === product.$id);
      // If product exists, update quantity
      if (existing) {
        return prev.map((item) =>
          item.$id === product.$id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove item from cart
  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.$id !== id));
  };

  // Clear the cart
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
