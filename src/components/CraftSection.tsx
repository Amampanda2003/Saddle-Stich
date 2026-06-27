import { products } from "../data/products";

export default function CraftSection() {
  return (
    <section id="about" className="bg-primary text-primary-foreground py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 gap-12 items-center">
        <div className="grid grid-cols-2 gap-3">
          {products.slice(2).map((p) => (
            <div key={p.id} className="aspect-square rounded-2xl overflow-hidden bg-primary/30">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover opacity-70"
              />
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] font-['DM_Sans'] text-accent font-medium">
            Our Craft
          </p>
          <h2 className="font-['Playfair_Display'] text-3xl font-semibold leading-snug">
            The saddle stitch is the oldest and strongest stitch in leather
          </h2>
          <p className="font-['DM_Sans'] text-primary-foreground/70 leading-relaxed text-sm">
            Unlike machine stitching, a hand saddle stitch locks each thread individually.
            If one thread breaks, the stitch holds. It&apos;s why traditional leather craftsmen
            swear by it — and why every Saddle Stitch product is built the same way.
          </p>
          <p className="font-['DM_Sans'] text-primary-foreground/70 leading-relaxed text-sm">
            We source full-grain vegetable-tanned hides from traditional tanneries, then cut,
            dye, stitch, and burnish each piece in our workshop.
          </p>
        </div>
      </div>
    </section>
  );
}
