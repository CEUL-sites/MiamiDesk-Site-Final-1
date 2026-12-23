import "./home-films.css";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { trackMicroConversion } from "../lib/analytics";
import { LazyVideo } from "./LazyVideo";
import { HOME_FILMS, type HomeFilmId } from "./homeFilms";
import type { HomeLang } from "./homeHeroCopy";

const UI = {
  en: { watch: "Watch with sound", ai: "AI-generated scenes and voice", length: "60 seconds", close: "Close the film", note: "AI-generated scenes and voice. Not listings or clients.", failed: "Trouble playing the film?", open: "Open the video directly", sources: "Sources: NAR 2025 Profile of Home Buyers and Sellers; MIAMI REALTORS® + RWorld November 2026 county reports; United Realty Group; Florida DBPR." },
  es: { watch: "Ver con sonido", ai: "Escenas y voz generadas con IA", length: "60 segundos, en inglés con subtítulos", close: "Cerrar el video", note: "Escenas y voz generadas con IA. No son propiedades en venta ni clientes.", failed: "¿No se reproduce el video?", open: "Abrir el video directamente", sources: "Fuentes: NAR 2025 Profile of Home Buyers and Sellers; informes de condado de MIAMI REALTORS® + RWorld, noviembre de 2026; United Realty Group; Florida DBPR." },
};

/**
 * A vertical film as a card: silent teaser on wide screens, a compact row on phones.
 * Pressing it opens the full film with sound and captions; nothing of the full film loads before that.
 */
export function FilmFeature({ film, lang = "en", location }: { film: HomeFilmId; lang?: HomeLang; location: string }) {
  const { src, captions, teaser, poster, copy } = HOME_FILMS[film];
  const t = UI[lang];
  const { title, line } = copy[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    // The teaser never enters the prerendered HTML, and phones keep the still.
    if (navigator.webdriver || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(min-width: 1100px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  function openFilm() {
    setFailed(false);
    setOpen(true);
    trackMicroConversion("hp_cta_click", { type: `film_${film}`, location });
  }

  return (
    <>
      <button type="button" className="hf-card" onClick={openFilm} aria-haspopup="dialog">
        <span className="hf-screen">
          <img src={poster} alt="" width={540} height={960} loading="lazy" decoding="async" />
          {wide && !open && <LazyVideo src={teaser} poster={poster} idle={location === "hero"} className="hf-teaser" />}
          <span className="hf-play" aria-hidden="true"><Play size={20} fill="currentColor" /></span>
        </span>
        <span className="hf-label">
          <strong>{title}</strong>
          <span>{line}</span>
          <span className="hf-watch">{t.watch}, {t.length}</span>
          <span className="hf-ai">{t.ai}</span>
        </span>
      </button>
      {open && (
        <dialog ref={dialog} className="hf-dialog" aria-label={title} onClose={() => setOpen(false)}
          onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <div className="hf-stage">
            <button type="button" className="hf-close" aria-label={t.close} onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
            <video src={src} poster={poster} controls autoPlay playsInline onError={() => setFailed(true)}>
              {/* The words are already on screen in English, so only Spanish captions start switched on. */}
              <track kind="captions" src={captions.es} srcLang="es" label="Español" default={lang === "es"} />
              <track kind="captions" src={captions.en} srcLang="en" label="English" />
            </video>
            <p>{failed ? <>{t.failed} <a href={src}>{t.open}</a>.</> : t.note}</p>
            {film === "door" && <p>{t.sources}</p>}
          </div>
        </dialog>
      )}
    </>
  );
}
