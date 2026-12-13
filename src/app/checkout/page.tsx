"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PageTitle from "@/components/PageTitle";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

const qtyBtn = "flex size-10 cursor-pointer items-center justify-center border-2 border-ink font-mono text-lg font-bold hover:bg-orange";

export default function CheckoutPage() {
  const { getCartItemsWithProducts, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const lines = getCartItemsWithProducts();
  const total = getCartTotal();

  function placeOrder() {
    // demo store: no payment step, the order just clears the cart
    clearCart();
    setPlaced(true);
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-28 sm:px-10">
      <PageTitle label="(Cart)">Checkout</PageTitle>

      {placed && (
        <div role="status" className="mb-8 border-2 border-ink bg-orange px-5 py-4 font-mono text-sm font-bold uppercase">
          Demo order complete. Nothing was charged and nothing will ship.
        </div>
      )}

      {lines.length === 0 ? (
        <div className="flex flex-col items-start gap-6 border-2 border-ink bg-card p-8">
          <p className="m-0 font-display text-[40px] uppercase leading-none">Your cart is empty</p>
          <Link href="/#edit" className="btn-ink min-h-[52px] px-7 text-sm tracking-[0.06em]">
            Shop the edit
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {lines.map(({ id, quantity, product }) => (
              <li key={id} className="flex flex-wrap items-center gap-5 border-2 border-ink bg-card p-4">
                <div className="relative size-24 flex-none border-2 border-ink bg-white">
                  <Image src={product.image} alt={product.name} fill sizes="96px" className="object-contain" />
                </div>
                <div className="min-w-[160px] flex-1">
                  <h2 className="m-0 text-[17px] font-bold uppercase">{product.name}</h2>
                  <p className="m-0 mt-1 font-mono text-sm text-mute">{formatPrice(product.price)} each</p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" className={qtyBtn} onClick={() => updateQuantity(id, quantity - 1)} aria-label={`One less ${product.name}`}>
                    −
                  </button>
                  <span className="w-8 text-center font-mono font-bold" aria-label="Quantity">{quantity}</span>
                  <button type="button" className={qtyBtn} onClick={() => updateQuantity(id, quantity + 1)} aria-label={`One more ${product.name}`}>
                    +
                  </button>
                </div>
                <span className="w-24 text-right font-mono text-[15px] font-bold">{formatPrice(product.price * quantity)}</span>
                <button
                  type="button"
                  onClick={() => removeFromCart(id)}
                  className="min-h-10 cursor-pointer border-2 border-ink px-3 font-mono text-xs font-bold uppercase hover:bg-orange"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <aside className="flex flex-col gap-4 border-2 border-ink bg-ink p-6 text-paper">
            <h2 className="m-0 font-display text-[36px] font-normal uppercase leading-none">Total</h2>
            <div className="flex justify-between font-mono text-sm uppercase text-stone">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between border-t-2 border-paper pt-4 font-mono text-lg font-bold uppercase">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button type="button" onClick={placeOrder} className="btn-ink min-h-[56px] border-orange bg-orange text-[15px] tracking-[0.06em] text-ink hover:bg-paper">
              Place demo order
            </button>
            <p className="m-0 font-mono text-xs text-stone">Demo store: you won&apos;t be charged and nothing will ship.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
