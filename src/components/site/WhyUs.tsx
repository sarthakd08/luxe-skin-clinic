import { Heart, Microscope, Leaf, Lock } from "lucide-react";
import treatmentImg from "@/assets/treatment.jpg";

const pillars = [
  { Icon: Microscope, t: "Doctor-Led Protocols", d: "Every treatment is designed and supervised by board-certified dermatologists." },
  { Icon: Leaf, t: "Quietly Premium", d: "A serene studio with curated products, calm interiors and unhurried care." },
  { Icon: Heart, t: "Real Results", d: "Personalized plans grounded in evidence — not trends — for honest outcomes." },
  { Icon: Lock, t: "Total Discretion", d: "Private suites, encrypted records and the confidentiality you deserve." },
];

export function WhyUs() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-luxe">
            <img src={treatmentImg} alt="Premium skincare ritual" loading="lazy" width={1024} height={1024} className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="hairline text-gold">Why Maison Derma</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-balance">
            Where <span className="italic">science</span> meets serenity.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg max-w-xl">
            We exist for patients who expect more than a treatment — they expect an
            experience that respects their time, their goals and their privacy.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {pillars.map((p) => (
              <div key={p.t} className="group">
                <span className="inline-flex h-11 w-11 rounded-2xl bg-card border border-gold/30 items-center justify-center group-hover:gradient-gold transition-colors">
                  <p.Icon className="h-5 w-5 text-gold group-hover:text-primary transition-colors" />
                </span>
                <h3 className="mt-4 font-display text-2xl">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
