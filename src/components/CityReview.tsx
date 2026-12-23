import "./service-pages.css";
import "./city-seller.css";
import { formatReviewDateLong, REALTOR_PROFILE_URL, REVIEWS } from "../data/reviews";

/** The review shown for a city, by reviewer name in reviews.ts. Other cities show a seller's review from the default. */
const BY_CITY: Record<string, string> = {
  Weston: "Diego Tolotto",
  "Pembroke Pines": "Juan",
  Doral: "Raimundo Vazquez",
  Miami: "Railiss LLC",
  Brickell: "Railiss LLC",
  "Downtown Miami": "Railiss LLC",
};
const DEFAULT_REVIEW = "A. Martinez";
const SPANISH_REVIEW = "Julio Bango Jimenez";

/** One client review, always taken from reviews.ts. */
export function CityReview({ city, lang = "en" }: { city: string; lang?: "en" | "es" }) {
  const name = lang === "es" ? SPANISH_REVIEW : BY_CITY[city] ?? DEFAULT_REVIEW;
  const review = REVIEWS.find((item) => item.name === name);
  if (!review) return null;
  const date = formatReviewDateLong(review.date);
  return (
    <section className="cr" aria-label={lang === "es" ? "Opinión de un cliente" : "Client review"}>
      <figure>
        <blockquote>“{review.cardText ?? review.text}”</blockquote>
        <figcaption>
          <strong>{review.name}</strong>
          {review.verified ? `${review.location}. Verified Realtor.com® review, ${date}. ` : lang === "es" ? "Testimonio firmado de un cliente. " : "Signed client testimonial. "}
          {lang === "es" ? "Los resultados de cada venta varían. " : "Each sale is different. "}
          <a href={REALTOR_PROFILE_URL} target="_blank" rel="noopener noreferrer">{lang === "es" ? "Ver reseñas en Realtor.com®" : "Read all reviews on Realtor.com®"}</a>
        </figcaption>
      </figure>
    </section>
  );
}
