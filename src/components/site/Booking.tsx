import { useState } from "react";
import { Calendar, Clock, MessageCircle, Phone, MapPin, Mail, CheckCircle2 } from "lucide-react";
import clinicImg from "@/assets/clinic.jpg";

const services = ["Acne Treatment", "Hydrafacial", "Botox / Fillers", "Laser Hair Removal", "PRP Hair Therapy", "General Consultation"];
const times = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];

export function Booking() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="booking" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden relative min-h-[420px]">
            <img src={clinicImg} alt="DermHealth Skin & Hair Clinic interior, Kirti Nagar Delhi" loading="lazy" width={1280} height={896} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/40 to-transparent" />
            <div className="relative p-8 lg:p-10 h-full flex flex-col justify-end text-primary-foreground">
              <div className="hairline text-gold">Visit the studio</div>
              <h3 className="mt-3 font-display text-3xl md:text-4xl">Step into the calm.</h3>
              <div className="mt-8 space-y-3 text-sm">
                <div className="flex items-start gap-3"><MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" /><span>B-12, Tagore Market, Kirti Nagar,<br />New Delhi - 110015</span></div>
                <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-gold" /><span>+91 99109 35102 · +91 11-4007 3142</span></div>
                <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-gold" /><span>info@dermhealthclinic.in</span></div>
                <div className="flex items-center gap-3"><Clock className="h-4 w-4 text-gold" /><span>Mon–Sat · 10:00 – 19:00</span></div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="https://wa.me/919910935102" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-2.5 text-sm hover:opacity-90 transition">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a href="tel:+919910935102" className="inline-flex items-center gap-2 rounded-full bg-card text-foreground px-5 py-2.5 text-sm hover:opacity-90 transition">
                  <Phone className="h-4 w-4" /> Call Us
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-border bg-card p-8 lg:p-10 shadow-luxe">
            <div className="hairline text-gold">Book Your Appointment</div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl">Reserve your private consultation.</h2>
            <p className="mt-3 text-muted-foreground">First consultation is complimentary. We'll respond within the hour.</p>

            {submitted ? (
              <div className="mt-10 rounded-2xl border border-gold/40 bg-gold/10 p-8 text-center animate-fade-up">
                <CheckCircle2 className="h-10 w-10 text-gold mx-auto" />
                <h3 className="mt-4 font-display text-2xl">Request received</h3>
                <p className="mt-2 text-muted-foreground">Our concierge will reach out shortly to confirm your time.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="mt-8 grid sm:grid-cols-2 gap-4"
              >
                <Input label="Full Name" name="name" required />
                <Input label="Phone" name="phone" type="tel" required />
                <Input label="Email" name="email" type="email" required className="sm:col-span-2" />
                <Select label="Service" name="service" options={services} />
                <Input label="Preferred Date" name="date" type="date" icon={<Calendar className="h-4 w-4" />} />
                <div className="sm:col-span-2">
                  <label className="hairline text-muted-foreground">Preferred Time</label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {times.map((t) => (
                      <label key={t} className="cursor-pointer">
                        <input type="radio" name="time" value={t} className="peer sr-only" />
                        <span className="inline-flex px-4 py-2 rounded-full border border-border text-sm peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition hover:border-gold/60">{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Tell us a little about your goals (optional)"
                  className="sm:col-span-2 rounded-2xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/40 transition"
                />
                <button type="submit" className="sm:col-span-2 mt-2 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm shadow-luxe hover:-translate-y-0.5 transition-all">
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Input({ label, className = "", icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; icon?: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="hairline text-muted-foreground">{label}</span>
      <div className="relative mt-2">
        <input
          {...props}
          className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/40 transition"
        />
        {icon && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
      </div>
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="hairline text-muted-foreground">{label}</span>
      <select name={name} className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
