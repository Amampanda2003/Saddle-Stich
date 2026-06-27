import { useState } from "react";
import type { Product } from "../types";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

type Props = {
  onSelectProduct: (p: Product) => void;
};

export default function ShopSection({ onSelectProduct }: Props) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="shop" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-['Playfair_Display'] text-3xl font-semibold text-foreground">
            The Collection
          </h2>
          <p className="text-muted-foreground text-sm font-['DM_Sans'] mt-1">
            Each piece individually crafted — no two are identical.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-['DM_Sans'] border transition-all ${
                filter === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-foreground hover:border-accent"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onClick={() => onSelectProduct(p)} />
        ))}
      </div>
    </section>
  );
}
