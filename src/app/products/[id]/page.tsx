import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { formatPrice, getProductById, products } from "@/data/products";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductById((await params).id);
  return { title: product ? `${product.name} — Chic Threads` : "Not found — Chic Threads" };
}

export default async function ProductPage({ params }: Props) {
  const product = getProductById((await params).id);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-28 sm:px-10">
      <Link href="/#edit" className="mb-8 inline-flex min-h-11 items-center font-mono text-[13px] font-bold uppercase no-underline">
        ← Back to the edit
      </Link>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-start gap-10">
        <div className="relative aspect-square border-2 border-ink bg-white">
          <Image src={product.image} alt={product.name} fill priority sizes="(min-width: 1000px) 50vw, 100vw" className="object-contain" />
          <span className="absolute top-4 left-4 font-mono text-sm font-bold">{product.no}</span>
          <span className="absolute top-3 right-3 bg-ink px-2.5 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-paper">
            {product.fabric}
          </span>
        </div>
        <div className="flex flex-col gap-6 border-t-2 border-ink pt-3">
          <span className="font-mono text-[13px] font-bold uppercase tracking-[0.08em]">
            {product.category === "tops" ? "Tops" : "Outerwear"} / SS26
          </span>
          <h1 className="m-0 font-display text-[clamp(52px,6vw,96px)] font-normal uppercase leading-[0.9]">{product.name}</h1>
          <span className="font-mono text-2xl font-bold">{formatPrice(product.price)}</span>
          <p className="m-0 max-w-[480px] text-lg leading-[1.55] text-body">{product.description}</p>
          <div>
            <AddToCartButton productId={product.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
