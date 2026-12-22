import {
  REVIEWS,
  REALTOR_PROFILE_URL,
  RATING_VALUE,
} from "../data/reviews";
import { ReviewSpotlight } from "./reviews/ReviewSpotlight";

function StarRow() {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 12 12" fill="currentColor" className="text-gold">
          <path d="M6 1l1.39 2.82L10.5 4.24l-2.25 2.19.53 3.1L6 8.02l-2.78 1.51.53-3.1L1.5 4.24l3.11-.42z" />
        </svg>
      ))}
    </span>
  );
}

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-navy-deep py-11 md:py-20">
      <div className="mx-auto mb-7 max-w-[1536px] px-[clamp(20px,2.25vw,32px)] md:mb-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-[28px] leading-tight text-white md:text-[42px]">What Carlos’s clients say</h2>
            <div className="mt-3 flex items-center gap-2.5">
              <StarRow />
              <span className="font-sans text-[15px] text-white/80">
                {RATING_VALUE} average &middot; Verified Realtor.com{"\u00AE"} reviews
              </span>
            </div>
          </div>
          <a
            href={REALTOR_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start border border-gold/60 px-5 py-3 font-sans text-[15px] font-semibold text-gold-soft transition-colors hover:bg-gold/10 sm:self-auto"
          >
            Reviews verified on Realtor.com{"\u00AE"} &rarr;
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-[1536px] px-[clamp(20px,2.25vw,32px)]">
        <ReviewSpotlight reviews={REVIEWS} compact />
      </div>

      <div className="mx-auto mt-6 max-w-[1536px] px-[clamp(20px,2.25vw,32px)] md:mt-10">
        <p className="font-sans text-[15px] text-white/80">
          Reviews sourced from Carlos's{" "}
          <a href={REALTOR_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-gold">
            verified Realtor.com{"\u00AE"} profile
          </a>{" "}
          and client testimonials. Individual results vary and are not a prediction of any sale outcome.
        </p>
      </div>
    </section>
  );
}
