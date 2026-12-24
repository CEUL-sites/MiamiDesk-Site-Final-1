import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-brickell",
  sourcePage: "sell-brickell",
  city: "Brickell",
  condo: true,
  listingsZone: "Brickell",
  seo: {
    title: "Sell Your Brickell Condo | Miami Listing Agent",
    description: "Brickell condo listing agent Carlos Uzcategui, United Realty Group. Pricing by building, floor and view, MLS listing and a free seller review. FL SL705771.",
    ogTitle: "Sell Your Brickell Condo | Carlos Uzcategui",
    ogDescription: "Seller representation in Brickell, Miami: pricing by building, floor and view, condo documents, an MLS listing and a free, confidential seller review.",
    twitterTitle: "Sell Your Brickell Condo | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing, condo documents and MLS listing for Brickell, Miami condo sellers. Free seller review with no listing commitment.",
  },
  alternate: { en: "sell-brickell", es: "es/vender-brickell" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Brickell", path: "/sell-brickell" },
  ],
  service: { name: "Seller representation and MLS listing - Brickell, FL" },
  hero: {
    title: "Sell your Brickell condo.",
    second: "Stand out in a tower full of choices.",
    summary: "In Brickell, the unit two floors up can be your main competitor. Carlos studies every comparable unit in your building, then sets a price and presentation that give buyers a clear reason to visit yours.",
  },
  mlsCity: "Miami",
  closedSalesLabel: "the Miami area, including Brickell",
  local: {
    title: "The building gives the first price comparison.",
    paragraphs: [
      "Brickell is a district of high-rise condominiums beside Miami's financial center. Buildings differ in age, amenities, fees and rental rules, and one tower can have many similar units for sale at the same time.",
      "For that reason, a Brickell average says little about your unit. Carlos starts with recent sales in your building, adjusts for floor, view, parking and condition, and then looks at the towers a buyer is likely to visit next. He also checks the rental rules before the listing describes them.",
    ],
    factorsTitle: "What moves the price of a Brickell condo",
    factors: [
      { title: "View and exposure", body: "Bay, river or city views, and what may be built in front, affect the comparison." },
      { title: "Similar units for sale", body: "The number, price and condition of competing units shape how buyers see yours." },
      { title: "Rental rules", body: "Minimum lease terms and limits on short stays differ by building and need to be stated correctly." },
      { title: "Fees and building finances", body: "Monthly fees, reserves and special assessments affect a buyer's cost and sometimes the loan." },
    ],
  },
  faqs: [
    {
      q: "What is the current condominium market in Brickell, Miami?",
      a: "Brickell has a wide range of condominiums, and prices differ by building, floor, view and amenities. A general average can be misleading for a single unit. Carlos prepares a comparison for your building and unit, using MLS data from Miami and South Florida REALTORS®, at no cost.",
    },
    {
      q: "Can I sell a Brickell condo that is rented?",
      a: "Yes, but the lease matters. Its end date, the rent, the deposit and the access rules for showings affect who can buy and when they can move in. Carlos reviews these points with you before listing. An attorney should answer legal questions about the lease.",
    },
    {
      q: "What should I know about short-term rental restrictions in Brickell?",
      a: "The rules vary by building. Some buildings allow short-term rentals, others restrict them, and city rules may also apply. The answer can matter to buyers who plan to rent the unit. We review your building's documents before listing, so the information given to buyers is accurate.",
    },
    {
      q: "What are FIRPTA considerations for foreign sellers in Brickell?",
      a: "FIRPTA is the federal law on sales of U.S. property by foreign owners. It generally requires the buyer to withhold part of the sale price and send it to the IRS, with some exceptions. Carlos can coordinate with your closing attorney and tax advisor, who handle the legal and tax work. He does not give legal or tax advice.",
    },
    {
      q: "What is the seller strategy review?",
      a: "It is a free, confidential conversation about your condo, recent comparable sales, the likely price range and how the listing would reach buyers. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-brickell-condo-2026", title: "Selling a Brickell condo in 2026" },
    { href: "/journal/hoa-impact-home-sale-south-florida-2026", title: "How association finances affect your condo's sale price" },
  ],
};

export default function SellBrickellPage() {
  return <CitySellerPage content={PAGE} />;
}
