"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getProductById, type Product } from "@/data/products";
import { createBrowserStore } from "@/lib/browserStore";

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

const NO_ITEMS: CartItem[] = [];

// drops saved lines that are malformed or whose product no longer exists
const cartStore = createBrowserStore<CartItem[]>("cart", NO_ITEMS, (saved) =>
  Array.isArray(saved)
    ? saved.filter((item) => getProductById(item?.id) && Number.isInteger(item.quantity) && item.quantity > 0)
    : NO_ITEMS
);

function setCartItems(update: (items: CartItem[]) => CartItem[]) {
  cartStore.set(update(cartStore.get()));
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const cartItems = cartStore.useValue();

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
        clearCart: () => cartStore.set(NO_ITEMS),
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
