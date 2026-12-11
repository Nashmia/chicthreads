"use client";

import { useState } from "react";
import { products, type Category } from "@/data/products";
import ProductCard from "./ProductCard";

const FILTERS: { label: string; value: Category | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Tops", value: "tops" },
  { label: "Outerwear", value: "outerwear" },
];

export default function ProductGrid() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const shown = filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="edit" className="mx-auto max-w-[1440px] px-5 pt-28 pb-30 sm:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="m-0 font-display text-[clamp(64px,9vw,136px)] font-normal uppercase leading-[0.88]">
          The SS26 Edit
          <sup className="ml-2.5 align-top font-mono text-xl font-bold text-rust">({String(shown.length).padStart(2, "0")})</sup>
        </h2>
        <div role="group" aria-label="Filter" className="flex flex-wrap gap-2 font-mono text-[13px] font-bold uppercase">
          {FILTERS.map((f) => {
            const active = f.value === filter;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.value)}
                className={`min-h-11 cursor-pointer border-2 border-ink px-[18px] uppercase ${active ? "bg-ink text-paper" : "bg-transparent text-ink"}`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
