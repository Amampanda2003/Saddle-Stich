import { ChevronRight } from "lucide-react";
import { products } from "../data/products";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 grid sm:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.25em] font-['DM_Sans'] text-accent font-medium">
            Handcrafted in India
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-semibold leading-tight">
            Leather goods that age with you
          </h1>
          <p className="font-['DM_Sans'] text-primary-foreground/70 leading-relaxed max-w-sm">
            Every piece from Saddle Stitch is cut, stitched, and burnished by
            hand. Built to develop a patina, not be replaced.
          </p>
          <a
            href="#shop"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-['DM_Sans'] font-medium hover:opacity-90 transition-opacity"
          >
            Shop the Collection <ChevronRight size={16} />
          </a>
        </div>

        <div className="relative hidden sm:block">
          <div className="aspect-square max-w-sm ml-auto rounded-2xl overflow-hidden bg-primary/40">
            <img
              src={products[1].image}
              alt="Artisan leather tote"
              className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl overflow-hidden border-4 border-primary bg-muted">
            <img src={products[0].image} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
