import "./hero-film.css";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Below this width the upright cut plays, so phones get a full picture. */
const UPRIGHT = "(max-width: 760px)";

/** The South Florida home tour, used by the Contact and Sellers heroes. */
const HOME_TOUR = {
  en: {
    alt: "Waterfront homes in South Florida with the skyline behind them",
    note: "Silent film. South Florida from the air, with scenes for illustration, some made with AI. It does not show listings or clients.",
    play: "Play the film", pause: "Pause the film",
  },
  es: {
    alt: "Casas frente al agua en el sur de Florida, con los edificios al fondo",
    note: "Video sin sonido. El sur de Florida desde el aire y escenas ilustrativas, algunas hechas con IA. No muestra propiedades en venta ni clientes.",
    play: "Reproducir el video", pause: "Pausar el video",
  },
};

/**
 * Silent hero film. The still shows first and the film follows once the page has loaded.
 * It never starts by itself with reduced motion or data saving switched on.
 */
export function useHomeTour(lang: "en" | "es", className: string) {
  const { alt, note, play, pause } = HOME_TOUR[lang];
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [src, setSrc] = useState("");
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const load = () => setSrc((current) => current || `/videos/home-tour-${window.matchMedia(UPRIGHT).matches ? "phone" : "wide"}.mp4`);

  useEffect(() => {
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (navigator.userAgent === "ReactSnap" || saving || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.readyState === "complete") { load(); return; }
    window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!src || !element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
      else if (!stopped.current) void element.play().catch(() => undefined);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [src]);

  const toggle = () => {
    if (!src) { load(); return; }
    stopped.current = playing;
    if (playing) video.current?.pause();
    else void video.current?.play().catch(() => undefined);
  };

  const film = (
    <div className={className}>
      <picture>
        <source media={UPRIGHT} srcSet="/images/home-tour-phone.webp" />
        <img src="/images/home-tour-wide.webp" alt={alt} width="1280" height="720" fetchPriority="high" decoding="async" />
      </picture>
      {src && <video ref={video} src={src} className={started ? "is-on" : undefined} muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1} onPlay={() => { setStarted(true); setPlaying(true); }} onPause={() => setPlaying(false)} />}
    </div>
  );
  const controls = (
    <p className="hero-film-note" data-sticky-cta-guard>
      <button type="button" onClick={toggle} aria-label={playing ? pause : play}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
      <span>{note}</span>
    </p>
  );
  return { film, controls };
}
