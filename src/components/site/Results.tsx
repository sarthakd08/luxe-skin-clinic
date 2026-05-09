import { useRef, useState, useCallback } from "react";

const cases = [
  { label: "Acne Clearing · 12 weeks", before: "https://images.unsplash.com/photo-1614859394106-3a4b1c5e0f4a?w=900&q=80", after: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=900&q=80" },
  { label: "Pigmentation · Laser Series", before: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&q=80", after: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=900&q=80" },
  { label: "Anti-Aging · Filler & Botox", before: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=80", after: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=80" },
];

function Compare({ before, after, label }: { before: string; after: string; label: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);
  return (
    <div className="group">
      <div
        ref={ref}
        className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-soft cursor-ew-resize select-none border border-border"
        onMouseMove={(e) => e.buttons === 1 && move(e.clientX)}
        onTouchMove={(e) => move(e.touches[0].clientX)}
      >
        <img src={after} alt={`${label} after`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img src={before} alt={`${label} before`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} />
        </div>
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-card/90 backdrop-blur text-xs hairline">Before</div>
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full gradient-gold text-gold-foreground text-xs hairline">After</div>
        <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="h-full w-px bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-card border border-gold/50 shadow-luxe flex items-center justify-center">
            <span className="text-gold text-xs">⇆</span>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label={`Compare ${label}`}
        />
      </div>
      <div className="mt-4 hairline text-muted-foreground">{label}</div>
    </div>
  );
}

export function Results() {
  return (
    <section id="results" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div className="max-w-2xl">
            <div className="hairline text-gold">Real Patients · Real Results</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">
              Transformations told <span className="italic">honestly</span>.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Drag the slider to reveal the difference. All patients photographed under
            consistent lighting; results may vary.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {cases.map((c) => (
            <Compare key={c.label} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
