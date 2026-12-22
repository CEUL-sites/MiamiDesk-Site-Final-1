import "./service-pages.css";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { pushEvent } from "../lib/analytics";

type Lang = "en" | "es";
type Step = { readonly title: string; readonly body: string };

/** Second at which each step begins, and the length of the film. Both cuts share this timing. */
const STARTS = [0, 5.4, 8.9, 13, 17.1];
const LENGTH = 21.1;
/** Below this width the upright cut plays, so phones get a full picture instead of a thin strip. */
const UPRIGHT = "(max-width: 760px)";

const COPY = {
  en: {
    play: "Play the film", pause: "Pause the film",
    alt: "A home in Spain with a pool facing the sea, a scene from the film",
    note: "Silent film, 21 seconds. The homes and people are AI-generated illustrations, not listings or actual agents. Carlos and the United Realty Group office are real, and the lights mark the brokerage’s South Florida offices.",
  },
  es: {
    play: "Reproducir el vídeo", pause: "Pausar el vídeo",
    alt: "Vivienda en España con piscina frente al mar, escena del vídeo",
    note: "Vídeo sin sonido, 21 segundos. Las viviendas y las personas son ilustraciones generadas con IA, no inmuebles en venta ni agentes reales. Carlos y la oficina de United Realty Group son reales, y las luces marcan las oficinas de la firma en el sur de Florida.",
  },
};

/** The working steps, told by one silent film that travels from a home in Spain to Miami and back. */
export function PropertyJourney({ lang, steps, label }: { lang: Lang; steps: readonly Step[]; label: string }) {
  const t = COPY[lang];
  const film = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const startAt = useRef(0);
  const [src, setSrc] = useState("");
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const active = STARTS.reduce((found, start, index) => (time >= start ? index : found), 0);

  const load = () => setSrc((current) => current || `/videos/property-journey-${window.matchMedia(UPRIGHT).matches ? "phone" : "wide"}.mp4`);

  // The film loads and plays only while it is on screen, and never by itself for visitors who
  // asked for less motion or less data. They keep the still picture and the play button.
  useEffect(() => {
    const box = film.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(connection?.saveData);
    if (quiet) stopped.current = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.current?.pause();
      else if (!stopped.current) {
        load();
        void video.current?.play().catch(() => undefined);
      }
    }, { threshold: 0.35 });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const playFrom = (seconds?: number) => {
    stopped.current = false;
    if (seconds !== undefined) {
      startAt.current = seconds;
      setTime(seconds);
      if (video.current?.readyState) video.current.currentTime = seconds;
    }
    load();
    void video.current?.play().catch(() => undefined);
  };

  const toggle = () => {
    if (playing) {
      stopped.current = true;
      video.current?.pause();
    } else playFrom();
  };

  return (
    <div className="sv-film-grid">
      <div>
        <div ref={film} className="sv-film" data-sticky-cta-guard>
          <picture>
            <source media={UPRIGHT} srcSet="/images/property-journey-phone.webp" />
            <img src="/images/property-journey-wide.webp" alt={t.alt} width={1280} height={720} loading="lazy" decoding="async" />
          </picture>
          {src && (
            <video
              ref={video} src={src} muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1}
              onLoadedMetadata={({ currentTarget }) => { if (startAt.current) currentTarget.currentTime = startAt.current; }}
              onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            />
          )}
          <div className="sv-film-bars" aria-hidden="true">
            {steps.map((step, index) => {
              const end = STARTS[index + 1] ?? LENGTH;
              const done = Math.min(1, Math.max(0, (time - STARTS[index]) / (end - STARTS[index])));
              return <i key={step.title}><b style={{ transform: `scaleX(${done})` }} /></i>;
            })}
          </div>
          <p className="sv-film-caption" aria-hidden="true">{steps[active].title}</p>
          <button type="button" className="sv-film-toggle" onClick={toggle} aria-label={playing ? t.pause : t.play}>
            {playing ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
          </button>
        </div>
        <p className="sv-film-note">{t.note}</p>
      </div>
      <ol className="sv-steps sv-journey" aria-label={label}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button" aria-current={index === active ? "step" : undefined}
              onClick={() => { playFrom(STARTS[index]); pushEvent("property_journey_step", { step: index + 1, language: lang }); }}
            >
              <strong>{step.title}</strong><span>{step.body}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
