import { useEffect, useRef } from "react";
import { Instagram } from "lucide-react";

const POSTS = [
  "https://www.instagram.com/drnikita_derm/p/DTF3fGRCJHz/",
  "https://www.instagram.com/drnikita_derm/reel/DXy9D7AScq-/",
  "https://www.instagram.com/drnikita_derm/reel/DX_2yVySdc0/",
  "https://www.instagram.com/drnikita_derm/reel/DXPARNFCFOa/",
  "https://www.instagram.com/drnikita_derm/reel/DWoVOiSEkfi/",
  "https://www.instagram.com/drnikita_derm/reel/DWRIPItiK8Y/",
];

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

export function InstagramSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const SRC = "https://www.instagram.com/embed.js";
    const process = () => window.instgrm?.Embeds.process();

    let script = document.querySelector<HTMLScriptElement>(
      `script[src="${SRC}"]`
    );
    if (!script) {
      script = document.createElement("script");
      script.src = SRC;
      script.async = true;
      script.onload = process;
      document.body.appendChild(script);
    } else {
      process();
    }

    // Re-process shortly after mount in case script was already loaded
    const t = setTimeout(process, 300);
    return () => clearTimeout(t);
  }, []);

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
            Watch our latest reels and posts — tap any tile to play it right
            here.
          </p>
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {POSTS.map((url) => (
            <div
              key={url}
              className="rounded-2xl overflow-hidden bg-card shadow-sm border border-foreground/5 [&_.instagram-media]:!m-0 [&_.instagram-media]:!min-w-0 [&_.instagram-media]:!w-full"
            >
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={url}
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  margin: 0,
                  minWidth: 0,
                  width: "100%",
                }}
              >
                <a href={url} target="_blank" rel="noreferrer">
                  View on Instagram
                </a>
              </blockquote>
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
