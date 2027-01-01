import { isSeasonalWindowActive } from "./seasonalSnowModel";
import type { HomeLang } from "./homeHeroCopy";

/**
 * The one-minute vertical films Carlos made on December 23, 2026: two for the homepage
 * and three for the seller pages. The New Year countdown followed on December 31.
 * Each has its words on screen, so the short teaser reads without sound.
 */
export type HomeFilmId = "newYear" | "thanks" | "door" | "stay" | "downsize" | "homestead";

export interface HomeFilm {
  /** Full film with sound, opened on request. */
  src: string;
  captions: Record<HomeLang, string>;
  /** Silent loop shown on wide screens. */
  teaser: string;
  poster: string;
  copy: Record<HomeLang, { title: string; line: string; /** Shown in the player when the film quotes figures or needs a fuller disclosure. */ sources?: string }>;
}

export const HOME_FILMS: Record<HomeFilmId, HomeFilm> = {
  newYear: {
    src: "/videos/new-year-2027-countdown.mp4",
    captions: { en: "/videos/new-year-2027-countdown-en.vtt", es: "/videos/new-year-2027-countdown-es.vtt" },
    teaser: "/videos/new-year-2027-teaser.mp4",
    poster: "/images/new-year-2027-poster.webp",
    copy: {
      en: { title: "Happy New Year 2027", line: "A New Year message from Carlos", sources: "The presenter and the music are also AI-generated. The Brickell skyline is a real photo with night and fireworks added." },
      es: { title: "Feliz Año Nuevo 2027", line: "Un mensaje de Carlos", sources: "El presentador y la música también están generados con IA. La vista de Brickell es una foto real, con la noche y los fuegos artificiales añadidos." },
    },
  },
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
      en: { title: "Every front door has two sides", line: "For owners and buyers", sources: "Sources: NAR 2025 Profile of Home Buyers and Sellers; MIAMI REALTORS® + RWorld November 2026 county reports; United Realty Group; Florida DBPR." },
      es: { title: "Toda puerta tiene dos lados", line: "Para propietarios y compradores", sources: "Fuentes: NAR 2025 Profile of Home Buyers and Sellers; informes de condado de MIAMI REALTORS® + RWorld, noviembre de 2026; United Realty Group; Florida DBPR." },
    },
  },
  stay: {
    src: "/videos/post-occupancy-stay.mp4",
    captions: { en: "/videos/post-occupancy-stay-en.vtt", es: "/videos/post-occupancy-stay-es.vtt" },
    teaser: "/videos/post-occupancy-stay-teaser.mp4",
    poster: "/images/post-occupancy-stay-poster.webp",
    copy: {
      en: { title: "Close the sale. Stay for an agreed time.", line: "Post-occupancy, explained", sources: "Post-occupancy is negotiated, never guaranteed. Not legal advice. Consult a Florida attorney or CPA. Sources: Fannie Mae Selling Guide B2-1.1-01 (60 days); United Realty Group; Florida DBPR." },
      es: { title: "Cierre la venta. Quédese un tiempo acordado.", line: "La ocupación posterior al cierre, explicada", sources: "La ocupación posterior se negocia y nunca está garantizada. No es asesoramiento legal. Consulte a un abogado o contador público (CPA) de Florida. Fuentes: Fannie Mae Selling Guide B2-1.1-01 (60 días); United Realty Group; Florida DBPR." },
    },
  },
  homestead: {
    src: "/videos/homestead-dates.mp4",
    captions: { en: "/videos/homestead-dates-en.vtt?v=2", es: "/videos/homestead-dates-es.vtt?v=2" },
    teaser: "/videos/homestead-dates-teaser.mp4",
    poster: "/images/homestead-dates-poster.webp",
    copy: {
      en: { title: "Your homestead dates before you sell", line: "The new homestead rules, explained", sources: "Exemption amounts are maximums on assessed value and apply outside school taxes, where the exemption remains up to $25,000. Newer residents reach the larger amount in the fifth year of exemption. The yearly cap is 3% or inflation, whichever is lower. Portability has a time limit and must be approved. Detailed rules are still being written. Not tax or legal advice; confirm your exemption with your county property appraiser. Consult a Florida attorney or CPA. Sources: Florida Amendment 3 (2026); Miami-Dade County Property Appraiser; Florida Department of Revenue (forms DR-501 and DR-501T); United Realty Group; Florida DBPR." },
      es: { title: "Sus fechas de homestead antes de vender", line: "Las nuevas reglas del homestead, explicadas", sources: "Las cantidades indicadas son exenciones máximas sobre el valor fiscal (assessed value) y corresponden a los impuestos no escolares; para los impuestos escolares, la exención sigue siendo de hasta $25,000. Los nuevos residentes llegan a la cantidad mayor en el quinto año de exención. El límite anual es el 3% o la inflación, lo que sea menor. La portabilidad tiene un plazo y debe aprobarse. Las reglas detalladas aún se están redactando. No es asesoramiento fiscal ni legal; confirme su exención con el tasador de la propiedad de su condado. Consulte a un abogado o contador público (CPA) de Florida. Fuentes: Enmienda 3 de Florida (2026); Miami-Dade County Property Appraiser; Florida Department of Revenue (formularios DR-501 y DR-501T); United Realty Group; Florida DBPR." },
    },
  },
  downsize: {
    src: "/videos/downsizing-example.mp4?v=2",
    captions: { en: "/videos/downsizing-example-en.vtt?v=2", es: "/videos/downsizing-example-es.vtt?v=2" },
    teaser: "/videos/downsizing-example-teaser.mp4",
    poster: "/images/downsizing-example-poster.webp",
    copy: {
      en: { title: "What could a smaller home save?", line: "One couple’s numbers, as an example", sources: "Example only; your figures will differ. Insurance is not included. The monthly comparison assumes a $1,400 mortgage payment today and a new $450 association fee. All property tax figures are estimates for 2028 at 2026 rates in unincorporated Miami-Dade, assuming the first home is assessed at $300,000 and portability is approved. Not tax advice. Consult a Florida attorney or CPA. Sources: Miami-Dade County Property Appraiser, 2026 adopted millage rates; Florida Amendment 3 (2026); United Realty Group; Florida DBPR." },
      es: { title: "¿Cuánto puede ahorrar una casa más pequeña?", line: "Los números de una pareja, como ejemplo", sources: "Solo un ejemplo; sus cifras serán distintas. No incluye el seguro. La comparación mensual supone un pago de hipoteca de $1,400 hoy y una nueva cuota de asociación de $450. Todas las cifras del impuesto a la propiedad son estimaciones para 2028 con las tasas de 2026 en la zona no incorporada de Miami-Dade, suponiendo que la primera casa tiene un valor fiscal (assessed value) de $300,000 y que se aprueba la portabilidad. No es asesoramiento fiscal. Consulte a un abogado o contador público (CPA) de Florida. Fuentes: Miami-Dade County Property Appraiser, tasas adoptadas de 2026; Enmienda 3 de Florida (2026); United Realty Group; Florida DBPR." },
    },
  },
};

/** The 2027 countdown leads from December 31, 2026 through January 6, 2027, and never in another year. */
function isNewYear2027(date: Date): boolean {
  return date >= new Date(2026, 11, 31) && date < new Date(2027, 0, 7);
}

/** Holiday films lead in season (the thank-you film, then the countdown); after January 6 the hero shows the year-round film. */
export function heroFilmFor(date: Date = new Date()): HomeFilmId {
  if (isNewYear2027(date)) return "newYear";
  return isSeasonalWindowActive(date) ? "thanks" : "door";
}
