import heroImg from "@/assets/hero.jpg";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* soft gradient backdrop */}
      <div className="absolute inset-0 gradient-hero opacity-90" />
      <div className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-gold/30 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-blush/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card/60 backdrop-blur px-4 py-1.5 text-xs hairline">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            MD Dermatologist · Kirti Nagar, New Delhi
          </div>
          <h1 className="mt-7 font-display text-5xl md:text-6xl lg:text-7xl leading-[1.02] text-balance">
            Skin & Hair Care,
            <br />
            <span className="italic gold-text">redefined.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            DermHealth is a sanctuary of advanced dermatology in the heart of Delhi —
            led by <span className="text-foreground">Dr. Nikita Gandhi Sethi (MD)</span>,
            with 14+ years of experience in medical, surgical and aesthetic skin care.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#booking"
              className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm tracking-wide shadow-luxe hover:shadow-soft transition-all hover:-translate-y-0.5"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-card/60 backdrop-blur px-7 py-4 text-sm tracking-wide hover:bg-card transition"
            >
              Free Consultation
            </a>
            <a
              href="https://wa.me/919910935102"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm tracking-wide text-foreground/80 hover:text-foreground transition"
            >
              WhatsApp Us →
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { n: "14+", l: "Years Experience" },
              { n: "20K+", l: "Happy Patients" },
              { n: "50+", l: "Treatments" },
            ].map((s) => (
              <div key={s.l} className="border-l border-gold/40 pl-4">
                <div className="font-display text-3xl md:text-4xl">{s.n}</div>
                <div className="hairline text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxe">
            <img
              src={heroImg}
              alt="Luxury dermatology skincare ritual"
              width={1536}
              height={1024}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
          </div>
          {/* floating card */}
          <div className="absolute -left-6 bottom-10 rounded-2xl bg-card/95 backdrop-blur-xl border border-border shadow-luxe px-5 py-4 animate-float hidden md:block">
            <div className="hairline text-gold">Trust score</div>
            <div className="mt-1 flex items-center gap-2">
              <div className="font-display text-2xl">4.9</div>
              <div className="text-xs text-muted-foreground">/ 5 · 2,400+ reviews</div>
            </div>
          </div>
          <div className="absolute -right-4 top-10 rounded-2xl gradient-gold text-gold-foreground shadow-luxe px-5 py-4 animate-float hidden md:block" style={{ animationDelay: "1s" }}>
            <div className="hairline">Certified</div>
            <div className="font-display text-lg">MD · IADVL</div>
          </div>
        </div>
      </div>
    </section>
  );
}
