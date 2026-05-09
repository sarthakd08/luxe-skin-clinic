import { Stethoscope, Sparkles, Zap, Scissors, ArrowUpRight } from "lucide-react";

const categories = [
  {
    Icon: Stethoscope,
    tag: "Medical",
    title: "Medical Dermatology",
    desc: "Evidence-based care for clear, healthy skin.",
    items: ["Acne Treatment", "Psoriasis", "Eczema", "Skin Allergy", "Pigmentation", "Fungal Infections"],
  },
  {
    Icon: Sparkles,
    tag: "Aesthetic",
    title: "Cosmetic Dermatology",
    desc: "Refined enhancements for timeless radiance.",
    items: ["Botox", "Dermal Fillers", "Hydrafacial", "Chemical Peels", "Anti-Aging", "Skin Rejuvenation"],
  },
  {
    Icon: Zap,
    tag: "Laser",
    title: "Laser Treatments",
    desc: "Precision technology, transformational results.",
    items: ["Laser Hair Removal", "Acne Scar Reduction", "Tattoo Removal", "CO2 Laser", "Pigmentation Laser", "Vascular Laser"],
  },
  {
    Icon: Scissors,
    tag: "Trichology",
    title: "Hair & Scalp",
    desc: "Restoring confidence, strand by strand.",
    items: ["PRP Therapy", "Hair Fall Treatment", "Hair Transplant", "Dandruff Treatment", "GFC Therapy", "Scalp Detox"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="hairline text-gold">Our Treatments</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-balance">
            A complete spectrum of <span className="italic">dermatologic</span> excellence.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            From medical concerns to aesthetic refinements — every protocol is tailored,
            doctor-led, and quietly transformative.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {categories.map((c, i) => (
            <article
              key={c.title}
              className="group relative rounded-3xl border border-border bg-card p-8 lg:p-10 shadow-soft hover:shadow-luxe transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/15 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <span className="h-12 w-12 rounded-2xl gradient-gold flex items-center justify-center shadow-soft">
                    <c.Icon className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <div className="hairline text-muted-foreground">{c.tag} · 0{i + 1}</div>
                    <h3 className="font-display text-2xl md:text-3xl mt-1">{c.title}</h3>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-gold group-hover:rotate-12 transition" />
              </div>
              <p className="mt-5 text-muted-foreground">{c.desc}</p>
              <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                {c.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-foreground/80">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
