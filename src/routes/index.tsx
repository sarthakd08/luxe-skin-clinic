import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { Services } from "@/components/site/Services";
import { Results } from "@/components/site/Results";
import { Doctor } from "@/components/site/Doctor";
import { WhyUs } from "@/components/site/WhyUs";
import { InstagramSection } from "@/components/site/InstagramSection";
import { Testimonials } from "@/components/site/Testimonials";
import { Booking } from "@/components/site/Booking";
import { FAQ } from "@/components/site/FAQ";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Derma — Advanced Dermatology & Aesthetic Care" },
      { name: "description", content: "Luxury dermatology, laser, hair restoration and cosmetic aesthetics by board-certified specialists. Acne, anti-aging, PRP, fillers and more." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <TrustStrip />
      <Services />
      <Results />
      <Doctor />
      <WhyUs />
      <InstagramSection />
      <Testimonials />
      <Booking />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
