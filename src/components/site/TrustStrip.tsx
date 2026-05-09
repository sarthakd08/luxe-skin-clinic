import { ShieldCheck, Award, Users, Sparkles } from "lucide-react";

const items = [
  { Icon: ShieldCheck, label: "Board Certified Dermatologists" },
  { Icon: Award, label: "10+ Years of Excellence" },
  { Icon: Users, label: "50,000+ Happy Patients" },
  { Icon: Sparkles, label: "FDA Approved Technology" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(({ Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-sm">
            <span className="h-10 w-10 rounded-full bg-card border border-gold/30 flex items-center justify-center shrink-0">
              <Icon className="h-4 w-4 text-gold" />
            </span>
            <span className="text-foreground/80">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
