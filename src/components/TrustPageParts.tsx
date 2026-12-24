import "./landing-entry.css";
import "./home-hero.css";
import "./service-pages.css";
import "./trust-pages.css";
import type { ReactNode } from "react";
import { useHomeTour } from "./HeroFilm";

const LICENCE = "Carlos Uzcategui, Florida licensed real estate sales associate SL705771, United Realty Group";

/** First screen of About, Reviews and Market Data: the South Florida film, one headline and the page's actions (children). */
export function FilmHero({ entry, id, title, second, summary, children }: { entry: string; id: string; title: string; second: string; summary: string; children: ReactNode }) {
  const { film, controls } = useHomeTour("en", "sv-hero-photo sv-hero-photo--film");
  return (
    <section data-hp-entry={entry} className="hh-hero sv-hero-seller tp-film" aria-labelledby={id}>
      {film}
      <div className="hh-copy">
        <h1 id={id}>{title} <em>{second}</em></h1>
        <p className="hh-summary">{summary}</p>
        <div className="sv-hero-links" data-sticky-cta-guard>{children}</div>
      </div>
      <div className="hh-foot"><span>{LICENCE}</span>{controls}</div>
    </section>
  );
}

/** One line and one button that lead an owner to the home value review. */
export function ValueBand({ title, body }: { title: string; body: string }) {
  return (
    <section className="tp-next">
      <div>
        <div><h2>{title}</h2><p>{body}</p></div>
        <a className="hh-button" href="/home-value" data-sticky-cta-guard>What is my home worth?</a>
      </div>
    </section>
  );
}
