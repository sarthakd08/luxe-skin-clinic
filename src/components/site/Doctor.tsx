import doctorImg from "@/assets/doctor.jpg";
import { Award, GraduationCap, Star } from "lucide-react";

export function Doctor() {
  return (
    <section id="doctor" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-luxe relative">
            <img
              src={doctorImg}
              alt="Dr. Amara Solène, lead dermatologist"
              loading="lazy"
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 rounded-2xl bg-card border border-border shadow-luxe px-6 py-5 hidden md:block">
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div className="mt-1 font-display text-xl">"A true artist."</div>
            <div className="hairline text-muted-foreground mt-1">— Vogue Beauty</div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="hairline text-gold">Meet Your Specialist</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-balance">
            Dr. Amara Solène, <span className="italic">MD, FAAD</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            With over a decade caring for skin across continents, Dr. Solène blends
            evidence-based medicine with an artist's eye. Her philosophy is simple:
            results that look like the very best version of you — never something else.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {[
              { Icon: GraduationCap, t: "Education", d: "Harvard Medical School · Mayo Clinic Residency" },
              { Icon: Award, t: "Recognition", d: "Top Doctor 2023 · Castle Connolly Honors" },
              { Icon: Star, t: "Memberships", d: "AAD · ISD · ASLMS Fellow" },
              { Icon: Award, t: "Featured In", d: "Vogue · Harper's Bazaar · Tatler" },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-5 hover:border-gold/50 transition">
                <Icon className="h-5 w-5 text-gold" />
                <div className="hairline mt-3 text-muted-foreground">{t}</div>
                <div className="mt-1 text-sm text-foreground/90">{d}</div>
              </div>
            ))}
          </div>
          <a
            href="#booking"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm shadow-luxe hover:-translate-y-0.5 transition-all"
          >
            Schedule a Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
