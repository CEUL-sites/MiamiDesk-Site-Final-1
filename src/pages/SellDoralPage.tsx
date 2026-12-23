import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-doral",
  sourcePage: "sell-doral",
  city: "Doral",
  seo: {
    title: "Doral Home Value & Seller Review | Carlos Uzcategui",
    description: "What could your Doral home sell for? Request a private review with Carlos Uzcategui: recent comparable sales, a price range, and estimated proceeds.",
    ogTitle: "Doral Home Value & Seller Review | Carlos Uzcategui",
    ogDescription: "What could your Doral home sell for? Request a private review with Carlos Uzcategui: recent comparable sales, a price range, and estimated proceeds.",
  },
  alternate: { en: "sell-doral", es: "es/vender-doral" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Doral", path: "/sell-doral" },
  ],
  service: { name: "Seller representation and MLS listing - Doral, FL" },
  hero: {
    title: "Sell your Doral home.",
    second: "Price it to compete with new construction.",
    summary: "A buyer may visit your home and a builder's model in one afternoon. Carlos compares price, condition and monthly costs, then shows clearly what your home already includes.",
  },
  local: {
    title: "A newer home nearby changes the comparison.",
    paragraphs: [
      "Much of Doral is made up of planned communities, many of them gated, with single-family homes, townhomes and condos built in different years. An owner there can compete with a neighbor and with newer homes a short drive away.",
      "Carlos looks at both. He starts with sales in your community, then checks what newer homes offer at a similar price. Finished landscaping, window coverings, appliances and upgrades already in place belong in that comparison, and in your listing.",
    ],
    factorsTitle: "What moves the price of a Doral home",
    factors: [
      { title: "Community and build year", body: "Homes in the same community and from the same building phase give the closest comparison." },
      { title: "Newer homes for sale", body: "Builder prices and incentives nearby can change how a buyer sees your asking price." },
      { title: "Fees and rules", body: "Association fees, rental rules and any assessment are part of the buyer's decision." },
      { title: "Upgrades already in place", body: "Flooring, kitchens, storage and outdoor work should be listed with dates and receipts." },
    ],
  },
  faqs: [
    {
      q: "What is the current home market like in Doral, FL?",
      a: "Doral has planned communities with single-family homes, townhomes and condos, many of them of newer construction. Prices vary by community, lot size, build year and access to main roads. Carlos prepares a price analysis for your own community, using MLS data from Miami and South Florida REALTORS®, as part of every seller review.",
    },
    {
      q: "How long does it take to sell a home in Doral?",
      a: "Timing varies by price range, community, condition and the number of similar homes for sale. A price supported by recent sales and complete association documents help avoid delays. Carlos discusses timing for your property during the review. This is not a guarantee of outcome.",
    },
    {
      q: "Do you work with sellers and buyers' agents in English and Spanish?",
      a: "Yes. Carlos and our team work in English and Spanish, with local sellers and with owners who live outside Florida. Every Doral listing is offered to all qualified buyers through the MLS and the websites that receive its listings, in line with fair housing law.",
    },
    {
      q: "How does my community affect the sale of a Doral home?",
      a: "Buyers compare the build year, amenities, access, association fees and rules of each community. The way an association is managed and funded also matters, because buyers and lenders may review its documents. Carlos compares your community with the alternatives nearby during the seller review.",
    },
    {
      q: "What is the seller strategy review?",
      a: "It is a free, confidential conversation about your property, recent comparable sales, the likely price range and how the listing would reach buyers. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-doral-home-2026", title: "Selling your Doral home: price, documents and reach" },
    { href: "/journal/doral-home-prices-may-2026-market-report", title: "Doral home prices: May 2026 market report" },
    { href: "/journal/hoa-impact-home-sale-south-florida-2026", title: "How HOA finances affect your sale price" },
  ],
};

export default function SellDoralPage() {
  return <CitySellerPage content={PAGE} />;
}
