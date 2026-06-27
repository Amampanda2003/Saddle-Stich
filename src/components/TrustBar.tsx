import { Package, Shield, Truck } from "lucide-react";

const items = [
  { icon: <Package size={18} />, label: "Free shipping over ₹2,000" },
  { icon: <Shield size={18} />, label: "2-year craft warranty" },
  { icon: <Truck size={18} />, label: "Ships in 3–5 business days" },
];

export default function TrustBar() {
  return (
    <div className="border-b border-border bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-3 gap-4 text-center">
        {items.map((t) => (
          <div
            key={t.label}
            className="flex flex-col sm:flex-row items-center gap-2 text-muted-foreground"
          >
            <span className="text-accent">{t.icon}</span>
            <span className="text-xs font-['DM_Sans'] leading-tight">{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
