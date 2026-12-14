import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { openMiamiDeskChat } from "../lib/miamiDeskChat";
import { HOUSEBOT_ASSETS } from "./housebot/houseBotModel";

const FILM = "/videos/homesprofessional-flagship-en-v1.mp4";
const CAPTIONS = "/videos/homesprofessional-flagship-en-v1.vtt";
const POSTER = "/images/homesprofessional-hero-poster-v1.webp";
const FILM_TITLE = "Who’s behind the sale of your home?";

export function HomeFlagshipFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [finished, setFinished] = useState(false);

  function playFilm() {
    const video = player.current;
    if (!video) return;
    void video.play().then(() => video.focus({ preventScroll: true })).catch(() => setFailed(true));
  }

  return (
    <figure className="hp-flagship-feature" aria-labelledby="homepage-flagship-title">
      <figcaption className="hp-flagship-heading">
        <h2 id="homepage-flagship-title">{FILM_TITLE}</h2>
        <span>40-second film</span>
      </figcaption>
      <div className="hp-flagship-screen">
        <video ref={player} className="hp-flagship-player" src={FILM} poster={POSTER} controls playsInline
          aria-labelledby="homepage-flagship-title" preload="none"
          onPlaying={() => { setStarted(true); setFailed(false); setFinished(false); }}
          onEnded={() => setFinished(true)} onError={() => setFailed(true)}>
          <track kind="captions" src={CAPTIONS} srcLang="en" label="English" />
        </video>
        {!started && !failed && (
          <button type="button" className="hp-flagship-play" onClick={playFilm}>
            <Play size={18} aria-hidden="true" fill="currentColor" /> Watch the film
          </button>
        )}
      </div>
      {failed && <p className="hp-flagship-fallback" role="status">Trouble playing the film? <a href={FILM}>Open the video directly</a>.</p>}
      <div className="hp-flagship-footer">
        <span>Illustrative scenes · Not a property listing</span>
        <button type="button" className="hp-flagship-chat" data-film-finished={finished || undefined}
          onClick={() => { player.current?.pause(); openMiamiDeskChat(); }}>
          <img className="hp-flagship-house" src={HOUSEBOT_ASSETS.poster} alt="" width="34" height="34" />
          <span>Chat with Miami Desk</span>
        </button>
      </div>
      <a href="/sell/#post-occupancy-video"
        className="inline-flex min-h-11 items-center px-3 text-xs font-medium text-gold underline underline-offset-4">
        See how selling before you move works
      </a>
    </figure>
  );
}
