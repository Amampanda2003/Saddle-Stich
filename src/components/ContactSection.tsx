import { Mail } from "lucide-react";
import { OWNER_EMAIL } from "../config/emailjs";

export default function ContactSection() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
      <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-foreground">
        Questions? Get in touch.
      </h2>
      <p className="text-muted-foreground font-['DM_Sans'] text-sm mt-2">
        We&apos;re a small team — we respond personally to every message.
      </p>
      <a
        href={`mailto:${OWNER_EMAIL}`}
        className="mt-4 inline-flex items-center gap-2 text-sm font-['DM_Sans'] text-accent hover:underline"
      >
        <Mail size={15} />
        {OWNER_EMAIL}
      </a>
    </section>
  );
}
