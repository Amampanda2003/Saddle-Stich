export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs font-bold font-['DM_Mono']">SS</span>
          </div>
          <span className="font-['Playfair_Display'] font-medium text-foreground">
            Saddle Stitch
          </span>
        </div>
        <p className="text-xs font-['DM_Sans'] text-muted-foreground">
          © {new Date().getFullYear()} Saddle Stitch. Handmade with care.
        </p>
        <div className="flex gap-4 text-xs font-['DM_Sans'] text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="hover:text-foreground transition-colors">Returns</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
