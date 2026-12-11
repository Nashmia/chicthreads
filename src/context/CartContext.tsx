"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { getProductById, type Product } from "@/data/products";

type CartItem = { id: number; quantity: number };
type CartLine = CartItem & { product: Product };

type CartContextValue = {
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  getCartItemsWithProducts: () => CartLine[];
  getCartTotal: () => number;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export default function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  function addToCart(productId: number) {
    setCartItems((items) =>
      items.some((item) => item.id === productId)
        ? items.map((item) => (item.id === productId ? { ...item, quantity: item.quantity + 1 } : item))
        : [...items, { id: productId, quantity: 1 }]
    );
  }

  function removeFromCart(productId: number) {
    setCartItems((items) => items.filter((item) => item.id !== productId));
  }

  function updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) return removeFromCart(productId);
    setCartItems((items) => items.map((item) => (item.id === productId ? { ...item, quantity } : item)));
  }

  function getCartItemsWithProducts(): CartLine[] {
    return cartItems.flatMap((item) => {
      const product = getProductById(item.id);
      return product ? [{ ...item, product }] : [];
    });
  }

  function getCartTotal() {
    return cartItems.reduce((total, item) => total + (getProductById(item.id)?.price ?? 0) * item.quantity, 0);
  }

  const cartCount = cartItems.reduce((n, item) => n + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartItemsWithProducts,
        getCartTotal,
        clearCart: () => setCartItems([]),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}
