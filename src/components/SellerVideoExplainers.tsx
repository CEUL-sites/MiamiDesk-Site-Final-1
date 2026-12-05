import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";

const explainers = [
  {
    id: "RVP5pscWW_o",
    title: "Showings but no offers?",
    time: "24 seconds",
    takeaway: "Before changing your price, compare recent sales, homes buyers can see today, and the feedback from your showings.",
    steps: ["Check recent sales", "Compare active listings", "Read buyer feedback"],
  },
  {
    id: "yz2CCCXkA-o",
    title: "Can you sell before moving out?",
    time: "38 seconds",
    takeaway: "A buyer may agree to let you stay after closing. Discuss the move-out date, fees and deposit, and responsibility for expenses or damage before signing.",
    steps: ["Agree on timing", "Put terms in writing", "Plan your move"],
  },
] as const;

export function SellerVideoExplainers() {
  const [active, setActive] = useState<(typeof explainers)[number]["id"] | null>(null);

  return (
    <section className="border-y border-hairline bg-ivory py-12 md:py-16" aria-labelledby="seller-quick-explainers">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-ink">Seller questions, answered</p>
        <h2 id="seller-quick-explainers" className="mt-2 font-serif text-3xl text-navy-deep md:text-4xl">Two decisions worth getting right before you sell</h2>
        <p className="mt-3 max-w-2xl text-navy/85">Watch with narration and English captions, or read the key points below.</p>
        <div className="mt-7 grid items-start gap-5 md:grid-cols-2">
          {explainers.map((video) => {
            const expanded = active === video.id;
            const playerId = "seller-video-" + video.id;
            return (
              <article key={video.id} className="rounded-xl border border-bone bg-white p-5 sm:p-7">
                <p className="font-mono text-xs font-semibold text-gold-ink">{video.time} · English</p>
                <h3 className="mt-2 font-serif text-2xl text-navy-deep">{video.title}</h3>
                <p className="mt-3 leading-relaxed text-navy/85">{video.takeaway}</p>
                <ol className="my-4 space-y-2 border-l-2 border-gold pl-3 text-sm text-navy-deep" role="list">
                  {video.steps.map((step, index) => (
                    <li key={step}><span aria-hidden="true" className="mr-2 font-mono text-gold-ink">0{index + 1}</span>{step}</li>
                  ))}
                </ol>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center gap-2 rounded bg-navy-deep px-4 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-deep"
                    aria-expanded={expanded}
                    aria-controls={playerId}
                    aria-label={(expanded ? "Close video: " : "Play video: ") + video.title}
                    onClick={() => setActive(expanded ? null : video.id)}
                  >
                    {!expanded && <Play size={16} aria-hidden="true" />}
                    {expanded ? "Close video" : "Play video"}
                  </button>
                  <a className="inline-flex min-h-11 items-center text-sm font-semibold text-navy-deep underline underline-offset-4" href={"https://www.youtube.com/shorts/" + video.id} target="_blank" rel="noopener noreferrer" aria-label={"Open on YouTube (new tab): " + video.title}>Open on YouTube</a>
                </div>
                <div id={playerId} hidden={!expanded}>
                  {expanded && (
                    <iframe
                      className="mx-auto mt-4 aspect-[9/16] w-full max-w-[264px] rounded bg-navy-deep"
                      src={"https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&cc_load_policy=1&playsinline=1"}
                      title={video.title}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-navy/80">Playing a video loads YouTube.</p>
        <a className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-navy-deep underline underline-offset-4" href="#contact">
          Request a private seller strategy review <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
