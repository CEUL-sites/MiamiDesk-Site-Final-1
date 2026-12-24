import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { JsonLd } from "../components/SEO/JsonLd";
import { FaqAccordion, type FaqItem } from "../components/FaqAccordion";
import { FilmHero } from "../components/TrustPageParts";
import { CityFinder, CountyFigures } from "../components/MarketDataSections";
import { CITY_PERIOD, COUNTY_PERIOD, SOURCE_URLS, countyRecord, dollars, type PropertyType } from "../components/marketDataModel";
import { NextSteps } from "../components/NextSteps";
import { SellerIntakeForm } from "../components/forms/SellerIntakeForm";
import { ProofStrip } from "../components/SellersReachHero";
import { CarlosBand } from "../components/CarlosBand";
import { useHashScroll } from "../lib/useHashScroll";

const READING = [
  { title: "Median price", body: "Half the homes sold for more and half for less. It describes the area, not your home." },
  { title: "Months of homes for sale", body: "How many months the homes now for sale would last at the average monthly sales of the past 12 months, if no new ones were listed." },
  { title: "Days to a contract", body: "How long the typical home was on the market before its owner accepted an offer." },
];

const NEXT_STEPS = [
  { title: "Give the address", body: "Carlos looks at recent sales of homes like yours, close to yours." },
  { title: "He contacts you", body: "You tell him about the condition, the improvements and when you want to move." },
  { title: "You get a price range", body: "With the likely costs, so you can decide. There is no commitment to list." },
];

const countyMedian = (county: string, type: PropertyType) => dollars(countyRecord(county, type)?.medianPrice);
const countySupply = (county: string, type: PropertyType) => countyRecord(county, type)?.monthsSupply;

const MARKET_FAQS: readonly FaqItem[] = [
  {
    q: "What is the median home price in South Florida?",
    a: `Prices differ by county, so it helps to look at each one. In ${COUNTY_PERIOD}, the median single-family sale price was ${countyMedian("Miami-Dade", "Single Family Homes")} in Miami-Dade, ${countyMedian("Broward", "Single Family Homes")} in Broward and ${countyMedian("Palm Beach", "Single Family Homes")} in Palm Beach. For condos and townhouses it was ${countyMedian("Miami-Dade", "Condos & Townhouses")}, ${countyMedian("Broward", "Condos & Townhouses")} and ${countyMedian("Palm Beach", "Condos & Townhouses")}. Source: Miami and South Florida REALTORS® county reports.`,
  },
  {
    q: "Does the South Florida housing market have many homes for sale?",
    a: `It depends on the county and the type of property. The reports measure it in months: how long the homes for sale would last at the average monthly sales of the past 12 months. For single-family homes in ${COUNTY_PERIOD} it was ${countySupply("Miami-Dade", "Single Family Homes")} months in Miami-Dade, ${countySupply("Broward", "Single Family Homes")} in Broward and ${countySupply("Palm Beach", "Single Family Homes")} in Palm Beach. For condos and townhouses it was ${countySupply("Miami-Dade", "Condos & Townhouses")}, ${countySupply("Broward", "Condos & Townhouses")} and ${countySupply("Palm Beach", "Condos & Townhouses")} months. Source: Miami and South Florida REALTORS® county reports.`,
  },
  {
    q: "Where do these figures come from?",
    a: `County figures come from the Miami and South Florida REALTORS® reports for ${COUNTY_PERIOD}. City figures come from the Florida REALTORS® and Miami and South Florida REALTORS® city reports for ${CITY_PERIOD}. They are shown as published, without estimates.`,
  },
  {
    q: "Is the median price what my home is worth?",
    a: "No. A median mixes homes of every size and condition in the area. A price range for your home starts with recent sales of similar homes near it, then its condition, its features and the homes for sale at the same time.",
  },
  {
    q: "Why are the city and county figures from different dates?",
    a: "County reports are monthly and city reports are quarterly. A city has fewer sales, so a full quarter gives a steadier figure. Compare a city with other cities, not with a county’s month.",
  },
  {
    q: "What if my city shows few sales?",
    a: "A few sales can move the median a lot from one quarter to the next. An asterisk marks cities with few sales, a large price change or many homes for sale. For those, individual sales tell you more than the median.",
  },
  {
    q: "Which areas does Carlos cover?",
    a: "Miami-Dade, Broward and Palm Beach counties, with United Realty Group. Carlos is a Florida licensed real estate sales associate, SL705771, and works from the Weston office.",
  },
];

export default function MarketDataPage() {
  useHashScroll();
  const median = (county: string) => dollars(countyRecord(county, "Single Family Homes")?.medianPrice);
  // Kept under about 160 characters so search results show it whole, with its source.
  const metaDesc = `${COUNTY_PERIOD} single-family medians: Miami-Dade ${median("Miami-Dade")}, Broward ${median("Broward")}, Palm Beach ${median("Palm Beach")}. Source: Miami and South Florida REALTORS®.`;

  return (
    <>
      <Helmet>
        <title>{`South Florida Real Estate Market: Home Prices, ${COUNTY_PERIOD}`}</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href="https://homesprofessional.com/market-data" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/market-data" />
        <meta property="og:title" content={`South Florida Real Estate Market: Home Prices, ${COUNTY_PERIOD}`} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>
      <JsonLd
        id="market-data-dataset"
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `South Florida Real Estate Market Statistics: ${COUNTY_PERIOD} counties and ${CITY_PERIOD} cities`,
          description: `County medians for ${COUNTY_PERIOD} and city medians for ${CITY_PERIOD} in Miami-Dade, Broward and Palm Beach, for single-family homes and for condos and townhouses. Sources: Miami and South Florida REALTORS® and Florida REALTORS®.`,
          url: "https://homesprofessional.com/market-data",
          creator: [
            { "@type": "Organization", name: "Miami and South Florida REALTORS®", url: "https://www.miamirealtors.com" },
            { "@type": "Organization", name: "Florida REALTORS®", url: "https://www.floridarealtors.org" },
          ],
          temporalCoverage: "2026-07-01/2026-11-30",
          spatialCoverage: { "@type": "Place", name: "South Florida (Miami-Dade, Broward, Palm Beach Counties)" },
          license: "https://www.miamirealtors.com",
          variableMeasured: ["Median Sale Price", "Months Supply of Inventory", "Median Days to Contract", "Year-Over-Year Price Change"],
        }}
      />
      <JsonLd
        id="market-data-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: MARKET_FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <FilmHero
            entry="MarketDataHero" id="market-data-title" title="What homes sell for." second="City by city."
            summary="Median sale prices from REALTOR® association reports for Miami-Dade, Broward and Palm Beach, and what they mean if you are thinking of selling."
          >
            <a className="hh-button" href="#find-city">Find my city</a>
            <a href="#contact">Get a price range for my home</a>
          </FilmHero>

          <CityFinder />
          <CountyFigures />

          <section className="sv-method sv-method--navy" aria-labelledby="reading-title">
            <div className="sv-cols">
              <div>
                <h2 id="reading-title" className="sv-title">How to read the numbers</h2>
                <p className="sv-lead">They tell you how the area is moving. Your own price depends on the homes a buyer will compare with yours.</p>
              </div>
              <NextSteps steps={READING} />
            </div>
          </section>

          <section id="contact" className="sv-ask scroll-mt-16" aria-labelledby="market-ask-title">
            <div className="sv-cols sv-cols--form">
              <div>
                <div>
                  <h2 id="market-ask-title" className="sv-title">Now see the numbers for your home</h2>
                  <p className="sv-lead">Start with the address. Carlos prepares the rest.</p>
                </div>
                <div><NextSteps steps={NEXT_STEPS} label="What happens after you submit" /></div>
              </div>
              <SellerIntakeForm sourcePage="market-data" />
            </div>
          </section>
          <ProofStrip />

          <section className="sv-faq" aria-labelledby="market-faq-title">
            <div className="sv-cols">
              <h2 id="market-faq-title" className="sv-title">Questions about the figures</h2>
              <FaqAccordion faqs={MARKET_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>

          <section className="sv-more" aria-label="More market information">
            <ul>
              <li><a className="sv-link" href="/market-report">Sold and pending homes report</a></li>
              <li><a className="sv-link" href="/home-value#net-calculator">What you could keep after costs</a></li>
              {["Miami-Dade", "Broward", "Palm Beach"].map((county, index) => (
                <li key={county}><a className="sv-link" href={SOURCE_URLS[index]} target="_blank" rel="noopener noreferrer">{county} source report</a></li>
              ))}
            </ul>
          </section>
          <CarlosBand source="market_data_close" />
        </div>
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
