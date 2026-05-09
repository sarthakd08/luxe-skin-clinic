import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "How do I know which treatment is right for me?", a: "Every journey begins with an in-depth consultation. Dr. Solène will assess your skin or scalp, listen to your goals and design a personalized protocol — there is no one-size-fits-all." },
  { q: "Are your treatments safe for all skin tones?", a: "Yes. Our lasers and protocols are carefully selected and tuned for the full Fitzpatrick spectrum. Patient safety and pigment integrity are our highest priorities." },
  { q: "What can I expect at my first visit?", a: "A calm, unhurried welcome, a comprehensive skin analysis using advanced imaging, a transparent discussion of options, and a personalized plan — with absolutely no pressure to proceed." },
  { q: "Do you offer online consultations?", a: "Absolutely. Virtual consultations are available worldwide via secure video, ideal for follow-ups, second opinions or skincare guidance." },
  { q: "What is your cancellation policy?", a: "We ask for 24 hours' notice on cancellations and rescheduling. Same-day changes may incur a fee to honor our specialists' time." },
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
