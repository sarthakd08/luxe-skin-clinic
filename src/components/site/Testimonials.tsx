import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Isabelle R.", role: "Hydrafacial · Anti-aging", text: "The most considered, calming clinic I've experienced. My skin has never looked better — and I feel completely myself.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80" },
  { name: "Daniel K.", role: "PRP Hair Therapy", text: "Within four months I had visible regrowth. The team is meticulous and the space feels like a five-star retreat.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80" },
  { name: "Priya S.", role: "Acne & Pigmentation", text: "Dr. Solène listened, then designed a protocol that actually worked. My confidence is back. Worth every minute.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80" },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="hairline text-gold">Patient Stories</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">
            Words from the people who <span className="italic">trust us</span>.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <article key={r.name} className="rounded-3xl border border-border bg-card p-8 shadow-soft hover:shadow-luxe transition-all hover:-translate-y-1 relative" style={{ animationDelay: `${i * 0.1}s` }}>
              <Quote className="h-8 w-8 text-gold/40" />
              <div className="mt-3 flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="h-4 w-4 fill-current" />))}
              </div>
              <p className="mt-5 text-foreground/85 leading-relaxed">"{r.text}"</p>
              <div className="mt-7 flex items-center gap-3 pt-6 border-t border-border">
                <img src={r.img} alt={r.name} loading="lazy" className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="hairline text-muted-foreground mt-0.5">{r.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
