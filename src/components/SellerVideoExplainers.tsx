import { useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { trackFunnelEvent, trackMicroConversion } from "../lib/analytics";
import "./seller-video-covers.css";

const explainers = [
  {
    id: "RVP5pscWW_o",
    title: "Showings but no offers?",
    time: "0:24",
    topic: "Pricing",
    line: "Check three things before cutting your price",
    poster: "/images/seller-video-showings.webp",
    steps: ["Check recent sales", "Compare active listings", "Read buyer feedback"],
  },
  {
    id: "-9kc8ebz2hI",
    anchor: "post-occupancy-video",
    title: "Sell first. Move once?",
    time: "1:07",
    topic: "Post-closing occupancy",
    line: "See how your agent can negotiate time to stay after closing.",
    poster: "/images/seller-video-move-once.webp",
    steps: [
      "Before signing, ask your agent to negotiate a move-out date and written terms. The buyer must agree, and any lender requirements must be met.",
      "Your agent guides the sale to closing. The agreed stay begins at closing, and available net proceeds may help fund your next home.",
      "Your agent helps coordinate the final walkthrough and key handoff as agreed.",
    ],
  },
] as const;

export function SellerVideoExplainers() {
  const [active, setActive] = useState<(typeof explainers)[number]["id"] | null>(null);

  return (
    <section className="seller-films" aria-labelledby="seller-quick-explainers">
      <div className="seller-films-shell">
        <p className="seller-films-kicker">South Florida seller videos</p>
        <h2 id="seller-quick-explainers">Two decisions to make before you sell</h2>
        <a className="seller-films-cta" href="#contact" onClick={() => trackFunnelEvent("seller_strategy_cta", { source: "seller_video_section" })}>
          Talk through my sale <ArrowRight size={17} aria-hidden="true" />
        </a>
        <div className="seller-films-grid">
          {explainers.map((video) => {
            const expanded = active === video.id;
            const playerId = "seller-video-" + video.id;
            return (
              <article key={video.id} id={"anchor" in video ? video.anchor : undefined} aria-label={video.title} className="seller-film scroll-mt-24">
                <button
                  type="button"
                  className={expanded ? "seller-film-close" : "seller-film-cover"}
                  aria-expanded={expanded}
                  aria-controls={playerId}
                  aria-label={(expanded ? "Close video: " : "Play video: ") + video.title}
                  onClick={() => {
                    if (!expanded) trackMicroConversion("seller_video_open", { video_id: video.id, placement: "seller_page" });
                    setActive(expanded ? null : video.id);
                  }}
                >
                  {expanded ? (
                    <><X size={17} aria-hidden="true" /> Close video</>
                  ) : (
                    <>
                      <span className="seller-film-copy">
                        <span className="seller-films-kicker">{video.topic}</span>
                        <span className="seller-film-title">{video.title}</span>
                        <span className="seller-film-line">{video.line}</span>
                        <span className="seller-film-action">
                          <span className="seller-film-play"><Play size={18} fill="currentColor" aria-hidden="true" /></span>
                          Watch {video.time}
                        </span>
                      </span>
                      <span className="seller-film-art" aria-hidden="true">
                        <img src={video.poster} alt="" width="360" height="642" loading="lazy" decoding="async" />
                      </span>
                    </>
                  )}
                </button>
                <div id={playerId} hidden={!expanded}>
                  {expanded && (
                    <div className="seller-film-player">
                      <iframe
                        src={"https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&cc_load_policy=1&playsinline=1"}
                        title={video.title}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                      <a href={"https://www.youtube.com/shorts/" + video.id} target="_blank" rel="noopener noreferrer" aria-label={"Open on YouTube (new tab): " + video.title}>Watch on YouTube</a>
                    </div>
                  )}
                </div>
                <details className="seller-film-notes">
                  <summary>Read the key points<span className="sr-only">: {video.title}</span></summary>
                  <ul>{video.steps.map((step) => <li key={step}>{step}</li>)}</ul>
                </details>
                {"anchor" in video && (
                  <a className="seller-films-cta px-3.5" href="#contact"
                    onClick={() => trackFunnelEvent("seller_strategy_cta", { source: "post_occupancy_video" })}>
                    Plan my sale and move <ArrowRight size={17} aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
        <p className="seller-films-meta">English captions · Playing a video loads YouTube</p>
      </div>
    </section>
  );
}
