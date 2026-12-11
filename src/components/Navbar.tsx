"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  return (
    <header className="border-b-2 border-ink">
      <nav aria-label="Main" className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-[18px] sm:px-10">
        <Link href="/" className="flex items-center gap-2.5 font-display text-[30px] leading-none uppercase tracking-[0.01em] no-underline">
          <span className="inline-block size-3.5 border-2 border-ink bg-orange" />
          Chic Threads
        </Link>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-sm font-bold uppercase tracking-[0.04em]">
          <Link href="/#edit" className="no-underline">Shop</Link>
          <Link href="/#reviews" className="no-underline">Reviews</Link>
          <Link href="/about" className="no-underline">About</Link>
          {user ? (
            <button type="button" onClick={logout} className="cursor-pointer uppercase hover:text-orange">
              Logout
            </button>
          ) : (
            <Link href="/auth" className="no-underline">Login</Link>
          )}
          <Link href="/checkout" className="btn-ink min-h-11 gap-2.5 px-5 py-[13px] text-sm tracking-[0.04em]" aria-label={`Cart, ${cartCount} items`}>
            Cart <span className="bg-orange px-[7px] py-0.5 text-ink">{cartCount}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
