import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2">
            <span className="h-9 w-9 rounded-full gradient-gold flex items-center justify-center">
              <span className="font-display text-lg text-primary">D</span>
            </span>
            <span className="font-display text-xl">DermHealth</span>
          </div>
          <p className="mt-5 text-primary-foreground/70 max-w-md">
            Skin & Hair Clinic in Kirti Nagar, New Delhi — led by Dr. Nikita Gandhi Sethi (MD).
            Standardised, ethical, patient-centred dermatology and aesthetics.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { Icon: Instagram, href: "https://www.instagram.com/drnikita_derm/" },
              { Icon: Facebook, href: "https://www.facebook.com/dermhealth" },
              { Icon: Twitter, href: "#" },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer" className="h-10 w-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:text-primary hover:border-gold transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="hairline text-gold">Visit</div>
          <p className="mt-4 text-sm text-primary-foreground/80">B-12, Tagore Market<br />Kirti Nagar, New Delhi - 110015</p>
        </div>
        <div className="md:col-span-2">
          <div className="hairline text-gold">Contact</div>
          <p className="mt-4 text-sm text-primary-foreground/80">+91 99109 35102<br />+91 11-4007 3142<br />info@dermhealthclinic.in</p>
        </div>
        <div className="md:col-span-3">
          <div className="hairline text-gold">Hours</div>
          <p className="mt-4 text-sm text-primary-foreground/80">Mon — Sat · 10:00 – 19:00<br />Sunday · By appointment</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <div>© {new Date().getFullYear()} DermHealth Skin & Hair Clinic. All rights reserved.</div>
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
