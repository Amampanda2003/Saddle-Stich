import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import type { CartItem } from "../types";
import { formatINR } from "../utils/format";

type Props = {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
};

export default function CartSidebar({ cart, onClose, onUpdateQty, onRemove, onCheckout }: Props) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 2000 ? 0 : 199;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-md bg-card flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="font-['Playfair_Display'] text-xl font-semibold text-foreground">
            Your Bag ({cart.reduce((s, i) => s + i.qty, 0)})
          </h2>
          <button onClick={onClose} className="p-1 hover:opacity-60 transition-opacity">
            <X size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            <ShoppingBag size={48} strokeWidth={1} />
            <p className="font-['DM_Sans']">Your bag is empty</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-md bg-muted flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-['Playfair_Display'] font-medium text-sm text-foreground leading-snug">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-['DM_Sans'] mt-0.5">
                      {item.selectedColor}
                      {item.selectedSize ? ` · ${item.selectedSize}` : ""}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 border border-border rounded-full px-2 py-0.5">
                        <button
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="p-0.5 hover:opacity-60 transition-opacity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-['DM_Mono'] w-4 text-center">{item.qty}</span>
                        <button
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="p-0.5 hover:opacity-60 transition-opacity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-['DM_Sans'] font-medium text-sm">
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="self-start p-1 hover:opacity-50 transition-opacity text-muted-foreground"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="px-6 py-5 border-t border-border space-y-4">
              <div className="flex items-center justify-between font-['DM_Sans']">
                <span className="text-muted-foreground text-sm">Subtotal</span>
                <span className="font-semibold text-foreground">{formatINR(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between font-['DM_Sans'] text-xs text-muted-foreground">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
              </div>
              <div className="flex items-center justify-between font-['DM_Sans'] font-semibold">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
              {subtotal < 2000 && (
                <p className="text-xs text-muted-foreground font-['DM_Sans'] text-center">
                  Add {formatINR(2000 - subtotal)} more for free shipping
                </p>
              )}
              <button
                onClick={onCheckout}
                className="w-full bg-primary text-primary-foreground py-3.5 rounded-full font-['DM_Sans'] font-medium hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
