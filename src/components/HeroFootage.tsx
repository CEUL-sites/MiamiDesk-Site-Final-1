import "./service-pages.css";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Real footage over a hero photograph. Wide screens only, after the page has settled; the photograph stays for everyone else. */
export function HeroFootage({ src, lang }: { src: string; lang: "en" | "es" }) {
  const video = useRef<HTMLVideoElement>(null);
  const [show, setShow] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData || !window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return;
    const id = window.setTimeout(() => setShow(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  if (!show) return null;
  const label = lang === "es" ? (playing ? "Pausar el vídeo de fondo" : "Reproducir el vídeo de fondo") : playing ? "Pause the background video" : "Play the background video";
  return (
    <>
      <video
        ref={video} className={playing ? "is-on" : undefined} src={src} muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button type="button" className="sv-film-toggle sv-film-toggle--hero" aria-label={label} onClick={() => (playing ? video.current?.pause() : void video.current?.play())}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </>
  );
}
