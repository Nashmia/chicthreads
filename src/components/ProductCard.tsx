"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice, type Product } from "@/data/products";
import { ArrowUpRight } from "./icons";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col border-2 border-ink bg-card">
      <div className="relative aspect-square overflow-hidden border-b-2 border-ink bg-white">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1440px) 340px, (min-width: 700px) 50vw, 100vw"
          className="object-contain transition-transform duration-400 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 font-mono text-xs font-bold">{product.no}</span>
        <span className="absolute top-2.5 right-2.5 bg-ink px-[9px] py-[5px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-paper">
          {product.fabric}
        </span>
      </div>
      <div className="flex flex-col gap-3.5 px-4 pt-4 pb-[18px]">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="m-0 text-[17px] font-bold uppercase tracking-[0.01em]">{product.name}</h3>
          <span className="font-mono text-[15px] font-bold">{formatPrice(product.price)}</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="btn-ink min-h-[46px] flex-1 text-[13px] tracking-[0.04em]"
          >
            Add to cart
          </button>
          <Link
            href={`/products/${product.id}`}
            aria-label={`View details: ${product.name}`}
            className="flex min-h-[46px] min-w-[46px] items-center justify-center border-2 border-ink"
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
