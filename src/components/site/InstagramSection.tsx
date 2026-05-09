import { Instagram } from "lucide-react";

// Use Instagram's /embed iframe — renders inline player (reels play in-page)
const POSTS: { url: string; type: "p" | "reel"; id: string }[] = [
  { type: "p", id: "DTF3fGRCJHz", url: "https://www.instagram.com/drnikita_derm/p/DTF3fGRCJHz/" },
  { type: "reel", id: "DXy9D7AScq-", url: "https://www.instagram.com/drnikita_derm/reel/DXy9D7AScq-/" },
  { type: "reel", id: "DX_2yVySdc0", url: "https://www.instagram.com/drnikita_derm/reel/DX_2yVySdc0/" },
  { type: "reel", id: "DXPARNFCFOa", url: "https://www.instagram.com/drnikita_derm/reel/DXPARNFCFOa/" },
  { type: "reel", id: "DWoVOiSEkfi", url: "https://www.instagram.com/drnikita_derm/reel/DWoVOiSEkfi/" },
  { type: "reel", id: "DWRIPItiK8Y", url: "https://www.instagram.com/drnikita_derm/reel/DWRIPItiK8Y/" },
];

export function InstagramSection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-background to-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <div className="hairline text-gold flex items-center gap-2">
            <Instagram className="h-3.5 w-3.5" /> @drnikita_derm
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl">
            A glimpse inside the <span className="italic">clinic</span>.
          </h2>
          <p className="mt-5 text-muted-foreground max-w-xl">
            Watch our latest reels and posts — they play right here on the page.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl overflow-hidden bg-card shadow-sm border border-foreground/5"
            >
              <iframe
                src={`https://www.instagram.com/${p.type}/${p.id}/embed/captioned/`}
                title={`Instagram ${p.type} ${p.id}`}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                scrolling="no"
                className="w-full"
                style={{ height: 720, border: 0, background: "#fff" }}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.instagram.com/drnikita_derm/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 text-sm hover:bg-card transition"
          >
            <Instagram className="h-4 w-4" /> Follow @drnikita_derm
          </a>
        </div>
      </div>
    </section>
  );
}
