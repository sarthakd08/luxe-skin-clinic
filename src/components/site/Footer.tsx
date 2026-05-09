import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2">
            <span className="h-9 w-9 rounded-full gradient-gold flex items-center justify-center">
              <span className="font-display text-lg text-primary">M</span>
            </span>
            <span className="font-display text-xl">Maison Derma</span>
          </div>
          <p className="mt-5 text-primary-foreground/70 max-w-md">
            Advanced dermatology and aesthetic care, delivered with quiet luxury and uncompromising
            medical standards.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="h-10 w-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:text-primary hover:border-gold transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="hairline text-gold">Visit</div>
          <p className="mt-4 text-sm text-primary-foreground/80">12 Rue de la Lumière<br />Suite 4, NYC 10013</p>
        </div>
        <div className="md:col-span-2">
          <div className="hairline text-gold">Contact</div>
          <p className="mt-4 text-sm text-primary-foreground/80">+1 (000) 000-0000<br />care@maisonderma.com</p>
        </div>
        <div className="md:col-span-3">
          <div className="hairline text-gold">Hours</div>
          <p className="mt-4 text-sm text-primary-foreground/80">Mon — Fri · 9:00 – 19:00<br />Saturday · 10:00 – 17:00<br />Sunday · By appointment</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <div>© {new Date().getFullYear()} Maison Derma. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="#" className="hover:text-gold">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
