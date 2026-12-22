import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Below this width the upright cut plays, so phones get a full picture. */
const UPRIGHT = "(max-width: 760px)";

type Props = { name: string; alt: string; note: string; play: string; pause: string };

/**
 * Silent hero film. The still shows first and the film follows once the page has loaded.
 * It never starts by itself with reduced motion or data saving switched on.
 */
export function useHeroFilm({ name, alt, note, play, pause }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [src, setSrc] = useState("");
  const [playing, setPlaying] = useState(false);
  const load = () => setSrc((current) => current || `/videos/${name}-${window.matchMedia(UPRIGHT).matches ? "phone" : "wide"}.mp4`);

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
    <div className="ct-film">
      <picture>
        <source media={UPRIGHT} srcSet={`/images/${name}-phone.webp`} />
        <img src={`/images/${name}-wide.webp`} alt={alt} width="1280" height="720" fetchPriority="high" decoding="async" />
      </picture>
      {src && <video ref={video} src={src} muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />}
    </div>
  );
  const controls = (
    <p className="ct-film-note" data-sticky-cta-guard>
      <button type="button" onClick={toggle} aria-label={playing ? pause : play}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
      <span>{note}</span>
    </p>
  );
  return { film, controls };
}
