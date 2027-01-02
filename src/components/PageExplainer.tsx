import "./page-explainer.css";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { CONTACT } from "../constants";
import { trackMicroConversion } from "../lib/analytics";
import { JsonLd } from "./SEO/JsonLd";
import { PAGE_FILMS, type PageFilmId } from "./pageFilms";

const ORIGIN = "https://homesprofessional.com";
const UI = {
  en: {
    play: "Play the film", seconds: (n: number) => `${n} seconds, with sound and captions`, send: (word: string) => `Send ${word} on WhatsApp`,
    ai: "Some scenes, the voice and the music are AI-generated. The scenes are not listings, and the buyers and sellers shown are not clients. The photos of Carlos and of United Realty Group are real.",
    transcript: "Read the transcript", failed: "Trouble playing the film?", open: "Open the video directly",
  },
  es: {
    play: "Ver el video", seconds: (n: number) => `${n} segundos, con sonido y subtítulos`, send: (word: string) => `Enviar ${word} por WhatsApp`,
    ai: "Algunas escenas, la voz y la música están generadas con IA. Las escenas no son inmuebles en venta, y los compradores y vendedores que aparecen no son clientes. Las fotos de Carlos y de United Realty Group son reales.",
    transcript: "Leer la transcripción", failed: "¿No se reproduce el video?", open: "Abrir el video directamente",
  },
};

/**
 * The narrated explainer of a page. Only a still loads with the page; pressing play fetches
 * the tall cut on phones and the wide cut everywhere else.
 */
export function PageExplainer({ film }: { film: PageFilmId }) {
  const { lang, wide, tall, poster, posterTall, captions, seconds, uploaded, title, line, word, contact, sendWith, note, transcript } = PAGE_FILMS[film];
  const t = UI[lang];
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const headingId = `explainer-${film}`;

  // Another language is another film: go back to its still.
  useEffect(() => { setSrc(null); setFailed(false); }, [film]);

  useEffect(() => {
    if (!src) return;
    video.current?.focus({ preventScroll: true });
    // A browser that refuses to start leaves the player ready with its own controls.
    void video.current?.play().catch(() => undefined);
  }, [src]);

  function start() {
    setSrc(window.matchMedia("(max-width: 700px)").matches ? tall : wide);
    trackMicroConversion("page_film_play", { film, language: lang });
  }

  return (
    <section className="px" lang={lang} aria-labelledby={headingId} data-sticky-cta-guard>
      <JsonLd
        id={`${headingId}-video`}
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: title,
          description: line,
          thumbnailUrl: [`${ORIGIN}${poster}`],
          contentUrl: `${ORIGIN}${wide}`,
          uploadDate: uploaded ?? "2026-12-24T12:00:00-05:00",
          duration: `PT${seconds}S`,
          inLanguage: lang,
          transcript: transcript.join(" "),
        }}
      />
      <div className="px-grid">
        <div className="px-copy">
          <h2 id={headingId}>{title}</h2>
          <p>{line}</p>
        </div>
        <div className="px-screen">
          {src ? (
            <video ref={video} key={src} src={src} controls playsInline tabIndex={0} aria-labelledby={headingId}
              onError={() => setFailed(true)}
              onEnded={() => trackMicroConversion("page_film_complete", { film, language: lang })}>
              {/* The main words are on screen in the film's own language, so captions start switched off. */}
              <track kind="captions" src={captions[lang]} srcLang={lang} label={lang === "es" ? "Español" : "English"} />
              <track kind="subtitles" src={lang === "es" ? captions.en : captions.es} srcLang={lang === "es" ? "en" : "es"} label={lang === "es" ? "English" : "Español"} />
            </video>
          ) : (
            <button type="button" className="px-play" onClick={start}>
              <picture>
                <source media="(max-width: 700px)" srcSet={posterTall} width={720} height={1280} />
                <img src={poster} alt="" width={1280} height={720} loading="lazy" decoding="async" />
              </picture>
              <span className="px-label">
                <Play size={22} fill="currentColor" aria-hidden="true" />
                <span><strong>{t.play}</strong><span>{t.seconds(seconds)}</span></span>
              </span>
            </button>
          )}
          {failed && src && <p className="px-failed" role="status">{t.failed} <a href={src}>{t.open}</a>.</p>}
        </div>
        <div className="px-next">
          <a className="px-send" href={CONTACT[contact] as string} target="_blank" rel="noopener noreferrer">{t.send(word)}</a>
          <p>{sendWith}</p>
          <details>
            <summary>{t.transcript}</summary>
            {transcript.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </details>
          <p className="px-note">{t.ai} {note}</p>
        </div>
      </div>
    </section>
  );
}
