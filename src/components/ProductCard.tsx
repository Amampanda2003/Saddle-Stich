import { ChevronRight } from "lucide-react";
import type { Product } from "../types";
import { formatINR } from "../utils/format";

type Props = {
  product: Product;
  onClick: () => void;
};

export default function ProductCard({ product, onClick }: Props) {
  return (
    <article
      onClick={onClick}
      className="group cursor-pointer flex flex-col bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all hover:shadow-lg hover:-translate-y-0.5"
    >
      <div className="aspect-square bg-muted overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <span className="text-xs uppercase tracking-widest font-['DM_Sans'] text-accent font-medium">
          {product.category}
        </span>
        <h3 className="font-['Playfair_Display'] font-medium text-foreground leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground font-['DM_Sans'] leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-['DM_Sans'] font-semibold text-foreground">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-['DM_Sans'] text-xs line-through text-muted-foreground">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
          <ChevronRight
            size={16}
            className="text-accent group-hover:translate-x-1 transition-transform"
          />
        </div>
      </div>
    </article>
  );
}
