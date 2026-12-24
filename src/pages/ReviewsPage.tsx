import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { FilmHero, ValueBand } from "../components/TrustPageParts";
import { ProofStrip } from "../components/SellersReachHero";
import { RecentlyRepresented } from "../components/RecentlyRepresented";
import { CarlosBand } from "../components/CarlosBand";
import {
  VERIFIED_REVIEWS,
  CLIENT_TESTIMONIALS,
  REVIEW_COUNT,
  AGGREGATE_RATING,
  REALTOR_PROFILE_URL,
  buildReviewSchema,
  formatReviewDateLong,
  type Review,
} from "../data/reviews";

// Grouped by what each review says about itself. A review not named here is shown under "More reviews".
const FEATURED = "Diego Tolotto";
const SOLD = ["A. Martinez", "Andres P.", "Raimundo Vazquez", "Railiss LLC", "Juan"];
const verified = (names: string[]) => names.flatMap((name) => VERIFIED_REVIEWS.filter((review) => review.name === name));
const FIRST = VERIFIED_REVIEWS.find((review) => review.name === FEATURED) ?? VERIFIED_REVIEWS[0];
const SELLERS = verified(SOLD).filter((review) => review !== FIRST);
const OTHERS = VERIFIED_REVIEWS.filter((review) => review !== FIRST && !SELLERS.includes(review));

function ReviewText({ review }: { review: Review }) {
  return (
    <figure>
      <blockquote lang={review.language}>“{review.text}”</blockquote>
      <figcaption>
        <strong>{review.name}</strong>
        <span>{review.verified && review.date ? `${review.location}, ${formatReviewDateLong(review.date)}` : review.location}</span>
      </figcaption>
    </figure>
  );
}

export default function ReviewsPage() {
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": "https://homesprofessional.com/#agent",
    name: "Carlos Uzcategui",
    aggregateRating: AGGREGATE_RATING,
    review: buildReviewSchema(VERIFIED_REVIEWS),
  };

  return (
    <>
      <Helmet>
        <title>Client Reviews | Carlos Uzcategui, REALTOR®, South Florida</title>
        <meta name="description" content="Verified Realtor.com® reviews of Carlos Uzcategui, REALTOR®, from clients in South Florida. United Realty Group. FL SL705771." />
        <link rel="canonical" href="https://homesprofessional.com/reviews" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta property="og:title" content="Client Reviews | Carlos Uzcategui, REALTOR®, South Florida" />
        <meta property="og:description" content="Verified Realtor.com® reviews of Carlos Uzcategui, REALTOR®, from clients in South Florida. FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/reviews" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>
      <JsonLd id="reviews-review" data={reviewSchema} />
      <JsonLd
        id="reviews-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://homesprofessional.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Client Reviews",
              item: "https://homesprofessional.com/reviews",
            },
          ],
        }}
      />

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <FilmHero
            entry="ReviewsHero" id="reviews-title" title="What clients say." second="In their own words."
            summary={`${REVIEW_COUNT} verified five-star reviews on Realtor.com®, from clients who worked with Carlos in South Florida.`}
          >
            <a className="hh-button" href="#reviews">Read the reviews</a>
            <a href="/home-value">What is my home worth?</a>
            <a href={REALTOR_PROFILE_URL} target="_blank" rel="noopener noreferrer">Check them on Realtor.com®</a>
          </FilmHero>
          <ProofStrip />

          <section id="reviews" className="rv" aria-labelledby="reviews-sold-title">
            <h2 id="reviews-sold-title" className="sv-title">From people who sold</h2>
            <div className="rv-first"><ReviewText review={FIRST} /></div>
            <ul className="rv-list">{SELLERS.map((review) => <li key={review.name}><ReviewText review={review} /></li>)}</ul>
            <p className="rv-note">Verified Realtor.com® reviews, shown as each client wrote them. Every sale is different, and past results do not predict yours.</p>
          </section>

          <ValueBand title="Thinking of selling?" body="Give Carlos the address. He compares recent sales near you and prepares your price range. There is no commitment to list." />

          <section className="rv rv--ivory" aria-labelledby="reviews-more-title">
            <h2 id="reviews-more-title" className="sv-title">More verified reviews</h2>
            <ul className="rv-list">{OTHERS.map((review) => <li key={review.name}><ReviewText review={review} /></li>)}</ul>
          </section>

          {/* Shows only when representedProperties.ts has entries. */}
          <RecentlyRepresented />

          <section className="rv" aria-labelledby="reviews-signed-title">
            <h2 id="reviews-signed-title" className="sv-title">Signed testimonials</h2>
            <ul className="rv-list rv-list--three">{CLIENT_TESTIMONIALS.map((review) => <li key={review.name}><ReviewText review={review} /></li>)}</ul>
            <p className="rv-note">Given to Carlos directly by clients. They are not Realtor.com® reviews and are not counted in the rating.</p>
          </section>

          <CarlosBand source="reviews_close" />
        </div>
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
