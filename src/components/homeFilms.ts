import { isSeasonalWindowActive } from "./seasonalSnowModel";
import type { HomeLang } from "./homeHeroCopy";

/**
 * The two 60-second vertical films Carlos made on December 23, 2026.
 * Each has its words on screen, so the short teaser reads without sound.
 */
export type HomeFilmId = "thanks" | "door";

export interface HomeFilm {
  /** Full film with sound, opened on request. */
  src: string;
  captions: Record<HomeLang, string>;
  /** Silent loop shown on wide screens. */
  teaser: string;
  poster: string;
  copy: Record<HomeLang, { title: string; line: string }>;
}

export const HOME_FILMS: Record<HomeFilmId, HomeFilm> = {
  thanks: {
    src: "/videos/thank-you-holiday-2026.mp4",
    captions: { en: "/videos/thank-you-holiday-2026-en.vtt", es: "/videos/thank-you-holiday-2026-es.vtt" },
    teaser: "/videos/thank-you-teaser.mp4",
    poster: "/images/thank-you-holiday-poster.webp",
    copy: {
      en: { title: "Thank you", line: "A holiday message from Carlos" },
      es: { title: "Gracias", line: "Un mensaje de Carlos por las fiestas" },
    },
  },
  door: {
    src: "/videos/front-door-two-sides.mp4",
    captions: { en: "/videos/front-door-two-sides-en.vtt", es: "/videos/front-door-two-sides-es.vtt" },
    teaser: "/videos/front-door-teaser.mp4",
    poster: "/images/front-door-poster.webp",
    copy: {
      en: { title: "Every front door has two sides", line: "For owners and buyers" },
      es: { title: "Toda puerta tiene dos lados", line: "Para propietarios y compradores" },
    },
  },
};

/** The thank-you film leads through January 6; after that the hero shows the year-round film. */
export function heroFilmFor(date: Date = new Date()): HomeFilmId {
  return isSeasonalWindowActive(date) ? "thanks" : "door";
}
