import { Instagram, Heart, MessageCircle } from "lucide-react";

const posts = [
  { src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80", caption: "Hydrafacial ritual for that lit-from-within glow ✨", likes: "4.2k" },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80", caption: "Inside our laser suite — precision meets calm.", likes: "3.1k" },
  { src: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80", caption: "PRP for hair restoration: science you can see.", likes: "2.8k" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80", caption: "Patient transformation · 12-week acne protocol.", likes: "5.6k" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80", caption: "Skincare layered like a love letter.", likes: "3.9k" },
  { src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80", caption: "Dr. Solène's golden hour SPF reminder ☀️", likes: "6.3k" },
];

export function InstagramSection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-background to-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <div className="hairline text-gold flex items-center gap-2"><Instagram className="h-3.5 w-3.5" /> @maisonderma</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl">
            A glimpse inside our <span className="italic">studio</span>.
          </h2>
          <p className="mt-5 text-muted-foreground max-w-xl">
            Daily rituals, behind-the-scenes treatments and clinical pearls — straight
            from our community.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {posts.map((p, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className={`relative group overflow-hidden rounded-2xl aspect-square ${i === 0 ? "lg:col-span-2 lg:row-span-2 aspect-square" : ""}`}
            >
              <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 text-primary-foreground">
                <div className="text-xs line-clamp-2">{p.caption}</div>
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> {p.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="h-3 w-3" /> 240</span>
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 text-sm hover:bg-card transition">
            <Instagram className="h-4 w-4" /> Follow @maisonderma
          </a>
        </div>
      </div>
    </section>
  );
}
