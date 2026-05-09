import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Where is DermHealth located?", a: "We are at B-12, Tagore Market, Kirti Nagar, New Delhi - 110015 — easily accessible from the Kirti Nagar metro station and well connected across West Delhi." },
  { q: "How do I know which treatment is right for me?", a: "Every journey begins with an in-depth consultation with Dr. Nikita. We assess your skin, hair or scalp, listen to your goals, and design a personalised protocol — there is no one-size-fits-all." },
  { q: "Are your treatments safe for Indian skin tones?", a: "Yes. Our lasers and protocols are specifically tuned for Indian and South-Asian skin across the full Fitzpatrick spectrum. Pigment safety is our highest priority." },
  { q: "Do you offer online consultations?", a: "Yes — secure video consultations are available for follow-ups, second opinions and skincare guidance, anywhere in India and beyond." },
  { q: "How do I book an appointment?", a: "Use the booking form below, WhatsApp us at +91 99109 35102, or call +91 11-4007 3142. We typically respond within the hour during clinic hours." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-14">
          <div className="hairline text-gold">Frequently Asked</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">Quietly answered.</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-6 p-6 text-left hover:bg-secondary/30 transition"
              >
                <span className="font-display text-xl">{f.q}</span>
                <ChevronDown className={`h-5 w-5 text-gold shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
