import { ShoppingBag } from "lucide-react";

type Props = {
  cartCount: number;
  onCartOpen: () => void;
};

export default function Header({ cartCount, onCartOpen }: Props) {
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs font-bold font-['DM_Mono']">SS</span>
          </div>
          <span className="font-['Playfair_Display'] text-lg font-semibold tracking-tight text-foreground">
            Saddle Stitch
          </span>
        </div>

        <nav className="hidden sm:flex items-center gap-6 text-sm font-['DM_Sans'] text-muted-foreground">
          <a href="#shop" className="hover:text-foreground transition-colors">Shop</a>
          <a href="#about" className="hover:text-foreground transition-colors">Our Craft</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </nav>

        <button
          onClick={onCartOpen}
          className="relative p-2 hover:opacity-70 transition-opacity"
          aria-label="Open cart"
        >
          <ShoppingBag size={22} className="text-foreground" />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-['DM_Mono'] leading-none">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
