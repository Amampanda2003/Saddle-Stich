import { useState } from "react";
import { X, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import type { Product, CartItem } from "../types";
import { formatINR } from "../utils/format";

type Props = {
  product: Product;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
};

export default function ProductModal({ product, onClose, onAddToCart }: Props) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    onAddToCart({ ...product, qty, selectedColor, selectedSize });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-t-2xl sm:rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-background/80 rounded-full hover:opacity-70 transition-opacity"
        >
          <X size={18} />
        </button>

        <div className="grid sm:grid-cols-2 gap-0">
          <div className="aspect-square sm:aspect-auto sm:h-full min-h-64 bg-muted rounded-t-2xl sm:rounded-l-2xl sm:rounded-tr-none overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest font-['DM_Sans'] text-accent font-medium">
                {product.category}
              </span>
              <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-foreground mt-1 leading-tight">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="font-['DM_Sans'] text-xl font-semibold text-foreground">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-['DM_Sans'] text-sm line-through text-muted-foreground">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            <p className="font-['DM_Sans'] text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div>
              <p className="text-xs uppercase tracking-widest font-['DM_Sans'] font-medium text-foreground mb-2">
                Color:{" "}
                <span className="normal-case tracking-normal font-normal text-muted-foreground">
                  {selectedColor}
                </span>
              </p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-['DM_Sans'] border transition-all ${
                      selectedColor === c
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:border-accent"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {product.sizes && (
              <div>
                <p className="text-xs uppercase tracking-widest font-['DM_Sans'] font-medium text-foreground mb-2">
                  Size
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-full text-xs font-['DM_Sans'] border transition-all ${
                        selectedSize === s
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-foreground hover:border-accent"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-xs uppercase tracking-widest font-['DM_Sans'] font-medium text-foreground mb-2">
                Details
              </p>
              <ul className="space-y-1">
                {product.details.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-xs font-['DM_Sans'] text-muted-foreground">
                    <span className="mt-1 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 mt-auto pt-2">
              <div className="flex items-center gap-2 border border-border rounded-full px-4 py-2">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="hover:opacity-60 transition-opacity"
                >
                  <Minus size={14} />
                </button>
                <span className="font-['DM_Mono'] text-sm w-5 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="hover:opacity-60 transition-opacity">
                  <Plus size={14} />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className={`flex-1 rounded-full py-3 font-['DM_Sans'] font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                  added
                    ? "bg-green-700 text-white"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                {added ? (
                  <>
                    <Check size={16} /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> Add to Bag
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
