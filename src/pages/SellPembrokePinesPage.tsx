import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";
import { PembrokePinesMarketReport } from "../components/PembrokePinesMarketReport";
import { pembrokePinesReport } from "../data/pembrokePinesReport";

const ppLatest = pembrokePinesReport.years[pembrokePinesReport.years.length - 1];
const ppThrough = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${pembrokePinesReport.dataThrough}T00:00:00Z`));

// Publication date of the November 2026 market report (videos + dataset).
const REPORT_PUBLISHED = "2026-11-24";
const PAGE_TITLE = "Pembroke Pines Home Value & Seller Review | Carlos Uzcategui";
const PAGE_DESCRIPTION = "See recent Pembroke Pines home sales, including the 4-bedroom market report. Ask Carlos Uzcategui for your price range and estimated proceeds.";

const PAGE: CitySellerContent = {
  slug: "sell-pembroke-pines",
  sourcePage: "sell-pembroke-pines",
  city: "Pembroke Pines",
  seo: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    ogTitle: PAGE_TITLE,
    ogDescription: PAGE_DESCRIPTION,
    image: "/images/reports/pembroke-pines-2026-11-og.jpg",
    imageSize: { width: 1200, height: 630 },
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Pembroke Pines", path: "/sell-pembroke-pines" },
  ],
  service: { name: "Seller representation and MLS listing - Pembroke Pines, FL" },
  schema: [
    {
      id: "sell-pembroke-pines-report-video-en",
      data: {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: "Pembroke Pines 4-bedroom market report, November 2026",
        description: "43-second briefing on Pembroke Pines, FL 4-bedroom single-family home prices, closed sales, days on market and sale-to-list results, 2020 to November 2026, from Miami MLS data.",
        thumbnailUrl: "https://homesprofessional.com/images/reports/pembroke-pines-2026-11-poster-en.jpg",
        contentUrl: "https://homesprofessional.com/videos/pembroke-pines-market-report-2026-11-en.mp4",
        uploadDate: REPORT_PUBLISHED,
        duration: "PT43S",
        inLanguage: "en",
      },
    },
    {
      id: "sell-pembroke-pines-report-video-es",
      data: {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: "Informe de mercado de viviendas de 4 habitaciones en Pembroke Pines, noviembre 2026",
        description: "Resumen de 43 segundos sobre precios, ventas cerradas, días en el mercado y relación venta/lista de viviendas unifamiliares de 4 habitaciones en Pembroke Pines, FL, de 2020 a noviembre de 2026, con datos del Miami MLS.",
        thumbnailUrl: "https://homesprofessional.com/images/reports/pembroke-pines-2026-11-poster-es.jpg",
        contentUrl: "https://homesprofessional.com/videos/pembroke-pines-market-report-2026-11-es.mp4",
        uploadDate: REPORT_PUBLISHED,
        duration: "PT43S",
        inLanguage: "es",
      },
    },
    {
      id: "sell-pembroke-pines-report-dataset",
      data: {
        "@context": "https://schema.org",
        "@type": "Dataset",
        name: "Pembroke Pines, FL 4-bedroom single-family home sales 2020-2026 (Miami MLS)",
        description: "Closed sales, median and average sale price, median price per square foot, median days on market, median sale-to-list ratio and sales above, at and below final list price for 4-bedroom single-family detached homes in Pembroke Pines, Broward County, by year from 2020 through November 23, 2026, plus median sale price by subdivision.",
        url: "https://homesprofessional.com/sell-pembroke-pines#pembroke-pines-market-report",
        temporalCoverage: `2020-01-01/${pembrokePinesReport.dataThrough}`,
        spatialCoverage: { "@type": "Place", name: "Pembroke Pines, Florida" },
        dateModified: REPORT_PUBLISHED,
        publisher: { "@id": "https://homesprofessional.com/#agent" },
        isBasedOn: "Miami MLS (SEFMLS)",
      },
    },
  ],
  hero: {
    title: "Sell your Pembroke Pines home.",
    second: "Price it by community, not by city.",
    summary: "A city average mixes townhomes, older houses and large homes behind a gate. Carlos works from sales in your own community and shows you the price range and likely costs before you decide.",
  },
  report: <PembrokePinesMarketReport />,
  local: {
    title: "One city average cannot price your home.",
    paragraphs: [
      "Pembroke Pines stretches from older neighborhoods in the east to planned communities in the west, such as Silver Lakes, Pembroke Falls and Chapel Trail. Home size, build decade, fees and shared amenities change from one to the next.",
      "Carlos looks first at what has sold in your community, then at homes of the same size and age nearby. The report on this page shows how median prices differ by subdivision for four-bedroom houses.",
    ],
    factorsTitle: "What moves the price of a Pembroke Pines home",
    factors: [
      { title: "Your subdivision", body: "Recent sales in the same community say more than the city median." },
      { title: "Build decade", body: "Age points to the likely condition of the roof, plumbing, windows and electrical system." },
      { title: "Fees and amenities", body: "Buyers weigh the monthly fee against what the association maintains and offers." },
      { title: "Association finances", body: "Reserves, delayed repairs and pending assessments can change what a buyer is willing to pay." },
    ],
  },
  faqs: [
    {
      q: "What is the current home market like in Pembroke Pines, FL?",
      a: "Pembroke Pines has a wide range of housing, from established single-family neighborhoods to planned communities such as Silver Lakes, Pembroke Falls and Chapel Trail. Prices vary by community, build decade and the amenities the association provides. Carlos prices your home by community as part of every seller strategy review.",
    },
    {
      q: "How long does it take to sell a home in Pembroke Pines?",
      a: `Timing depends on the community, condition, asking price and competing homes. For 4-bedroom single-family homes, the median time on market in 2026 year to date was ${ppLatest.medianDaysOnMarket} days (Miami MLS, closed sales through ${ppThrough}). That is a city median, not a forecast for your home. Carlos reviews your property individually, and his estimate is not a guarantee.`,
    },
    {
      q: "Do you work with sellers and buyers' agents in English and Spanish?",
      a: "Yes. Carlos and our team work in English and Spanish, with local sellers and with owners who live outside Florida. Every Pembroke Pines listing is offered to all qualified buyers through the Miami MLS and the websites it feeds, in line with fair housing law.",
    },
    {
      q: "How does my community affect the sale in Pembroke Pines?",
      a: "It sets the comparable sales, the monthly fee and the rules a buyer must accept. Silver Lakes, Pembroke Falls and Chapel Trail are among the established names buyers ask about. The association's finances, delayed maintenance and pending assessments also affect price, so Carlos reviews them before the home is listed.",
    },
    {
      q: "What is the seller strategy review?",
      a: "A free, private conversation about your home, your community and your timing. You see comparable sales, the homes you would compete with, an estimate of your costs and a selling plan. There is no commitment to list. Use the form on this page or write to Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-pembroke-pines-home-2026", title: "Selling your Pembroke Pines home in 2026" },
    { href: "/journal/hoa-impact-home-sale-south-florida-2026", title: "How HOA finances affect your sale price" },
  ],
  officeId: "pembroke-pines",
};

export default function SellPembrokePinesPage() {
  return <CitySellerPage content={PAGE} />;
}
