import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";
import { WestonMarketReport } from "../components/WestonMarketReport";
import { getCityMarketStats, segmentPeriod } from "../data/cityMarketStats";
import { WESTON_REPORT_UPDATED } from "../data/westonReport";

const weston = getCityMarketStats("Weston")!;
const westonSingleFamily = weston.stats.singleFamily!;
const westonPeriod = segmentPeriod(weston.stats.county, "singleFamily");
const westonMedian = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(westonSingleFamily.medianSalePrice);

const WESTON_FAQS = [
  {
    q: "How do I choose a listing agent in Weston, FL?",
    a: "Ask for a pricing analysis specific to your community, a preparation and media plan, relevant buyer-agent outreach, reporting and a negotiation strategy. Carlos Uzcategui leads Weston seller representation through United Realty Group. Start with a private review of your property and next-move priorities; no listing commitment is required.",
  },
  {
    q: "What is the current median home price in Weston, FL?",
    a: `The median closed sale price for Weston single-family homes was ${westonMedian} in ${westonPeriod}, according to the MIAMI REALTORS® city report based on MLS data compiled by Florida Realtors®. This city median is not a valuation of your home. Our team reviews competing properties, condition and terms specific to your community.`,
  },
  {
    q: "How long does it take to sell a home in Weston?",
    a: "Timing varies with your community, property type, condition, asking price and competing inventory. We review recent comparable sales, current listings and your preferred closing date to discuss a property-specific plan. Market averages do not guarantee a sale or closing date.",
  },
  {
    q: "What affects the asking price of a Weston home?",
    a: "Comparable sales, current competition, lot characteristics, condition, improvements and community-specific documents help inform the price position. For HOA properties, we also review available fees, restrictions and required documentation. A city median alone cannot determine the value of your home.",
  },
  {
    q: "Can I sell my Weston home while living outside Florida?",
    a: "Yes. Carlos coordinates the South Florida listing and communication in English or Spanish through United Realty Group. We discuss property access, your local contact, documentation and timing. Your attorney and tax advisor handle legal and tax requirements relevant to your circumstances.",
  },
  {
    q: "What happens after I request a Weston seller strategy review?",
    a: "Share your address, contact details, timing and priorities. Our team reviews your property and contacts you to arrange a private conversation about comparable homes, preparation, pricing, buyer reach and estimated proceeds. The review is free and carries no listing commitment.",
  },
];

const PAGE: CitySellerContent = {
  slug: "sell-weston",
  sourcePage: "sell-weston",
  city: "Weston",
  seo: {
    title: "Weston FL Listing Agent | Carlos Uzcategui",
    description: "Sell your Weston, FL home with Carlos Uzcategui at United Realty Group. Community pricing, MLS distribution, and a Private Seller Strategy Review.",
    ogTitle: "Weston FL Listing Agent | Carlos Uzcategui",
    ogDescription: "Sell your Weston, FL home with Carlos Uzcategui at United Realty Group. Community pricing, MLS distribution, and a Private Seller Strategy Review.",
    image: "/images/reports/weston-2026-11-og.jpg",
    imageSize: { width: 1200, height: 630 },
  },
  alternate: { en: "sell-weston", es: "es/vender-weston" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Weston", path: "/sell-weston" },
  ],
  service: { name: "Seller representation and MLS listing - Weston, FL" },
  schema: [
    {
      id: "sell-weston-report-video",
      data: {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: "Weston 4-bedroom market report, November 2026",
        description: "44-second briefing on Weston, FL 4-bedroom home prices, closed sales and current listings, 2020 to November 2026, from Miami MLS data.",
        thumbnailUrl: "https://homesprofessional.com/images/reports/weston-2026-11-poster.jpg",
        contentUrl: "https://homesprofessional.com/videos/weston-market-report-2026-11-en.mp4",
        uploadDate: WESTON_REPORT_UPDATED,
        duration: "PT44S",
        inLanguage: "en",
      },
    },
    {
      id: "sell-weston-report-dataset",
      data: {
        "@context": "https://schema.org",
        "@type": "Dataset",
        name: "Weston, FL 4-bedroom home sales 2020-2026 (Miami MLS)",
        description: "Closed sales, median and average sale price, median price per square foot, median days on market and sale-to-list ratio for 4-bedroom homes in Weston, Broward County, by year from 2020 through November 20, 2026, plus active listings as of November 20, 2026.",
        url: "https://homesprofessional.com/sell-weston#weston-market-report",
        temporalCoverage: "2020-01-01/2026-11-20",
        spatialCoverage: { "@type": "Place", name: "Weston, Florida" },
        dateModified: WESTON_REPORT_UPDATED,
        publisher: { "@id": "https://homesprofessional.com/#agent" },
        isBasedOn: "Miami MLS (SEFMLS)",
      },
    },
  ],
  hero: {
    title: "Sell your Weston home.",
    second: "Price it against its own community.",
    summary: "Carlos works from the United Realty Group office in Weston. He compares the homes that compete with yours, sets the price with you and plans the sale around your next move.",
  },
  report: <WestonMarketReport />,
  local: {
    title: "In Weston, the community sets the price.",
    paragraphs: [
      "Weston was planned as a series of separate communities, many of them gated and each with its own association, fees and rules. Two homes of the same size can sell at different prices because they sit in different communities.",
      "That is why Carlos starts with sales inside your community, then looks at the lot, the condition of the home and what else is for sale there today.",
    ],
    factorsTitle: "What moves the price of a Weston home",
    factors: [
      { title: "Your community", body: "Recent sales behind the same gate count for more than a city average." },
      { title: "The lot", body: "Water, preserve or a neighbor behind the house, and the room left for a pool." },
      { title: "Roof, systems and updates", body: "Buyers and their insurers ask for ages and permits. Having them ready protects your price." },
      { title: "Association documents", body: "Fees, rules, any assessment and the approval process, gathered before the first offer." },
    ],
  },
  faqs: WESTON_FAQS,
  guides: [
    { href: "/journal/selling-weston-florida-2026", title: "Selling your Weston home in 2026" },
    { href: "/journal/weston-4-bedroom-single-family-market-june-2026", title: "Weston 4-bedroom homes: June 2026 analysis" },
    { href: "/journal/hoa-impact-home-sale-south-florida-2026", title: "How HOA finances affect your sale price" },
    { href: "/journal/weston-homebuyer-purchase-assistance-2026", title: "Housing assistance for Weston buyers and homeowners" },
  ],
  officeId: "weston",
};

export default function SellWestonPage() {
  return <CitySellerPage content={PAGE} />;
}
