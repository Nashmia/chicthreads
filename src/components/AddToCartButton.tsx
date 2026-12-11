"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ productId }: { productId: number }) {
  const { addToCart, cartItems } = useCart();
  const quantity = cartItems.find((item) => item.id === productId)?.quantity ?? 0;

  return (
    <button type="button" onClick={() => addToCart(productId)} className="btn-ink min-h-[56px] px-8 text-[15px] tracking-[0.06em]">
      Add to cart{quantity > 0 && ` (${quantity})`}
    </button>
  );
}
