import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-north-miami",
  sourcePage: "sell-north-miami",
  city: "North Miami",
  seo: {
    title: "Sell Your Home in North Miami, FL | Listing Agent",
    description: "North Miami, FL listing agent Carlos Uzcategui, United Realty Group. Pricing by location and condition, MLS listing and a free seller review. FL SL705771.",
    ogTitle: "Sell Your North Miami, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in North Miami, FL: pricing by location and condition, an MLS listing and a free, confidential seller review.",
    twitterTitle: "Sell Your North Miami, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing, preparation and MLS listing for North Miami, FL home sellers. Free seller review with no listing commitment.",
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in North Miami", path: "/sell-north-miami" },
  ],
  service: { name: "Seller representation and MLS listing - North Miami, FL" },
  hero: {
    title: "Sell your North Miami home.",
    second: "Let its condition support the price.",
    summary: "Many homes here are older, so buyers look closely at the roof, plumbing and permits. Carlos helps you decide what to repair, what to document and what price the evidence supports.",
  },
  local: {
    title: "Proof of condition helps defend your price.",
    paragraphs: [
      "North Miami has many single-family homes built decades ago, along with condos and waterfront properties closer to Biscayne Bay. Some have been fully updated and others still have original systems. Two houses on the same block can need very different prices.",
      "Carlos walks through the home with you before setting a figure. Together you separate useful repairs from those that may not pay back, gather permits and receipts, and compare your home with nearby sales in similar condition.",
    ],
    factorsTitle: "What moves the price of a North Miami home",
    factors: [
      { title: "Roof and main systems", body: "Age and condition of the roof, wiring, plumbing and air conditioning affect insurance and inspections." },
      { title: "Permits and additions", body: "Converted garages and added rooms are easier to value when the city records match the house." },
      { title: "Distance to the bay", body: "Homes on or near the water are compared separately from those farther inland." },
      { title: "Flood zone and insurance", body: "Elevation, flood zone and storm protection shape the monthly cost a buyer calculates." },
    ],
  },
  faqs: [
    {
      q: "What are current market conditions in North Miami?",
      a: "Conditions vary by street, property type and distance from the water, so a city average is only a starting point. Carlos compares your home with recent sales and current listings nearby, using MLS data from Miami and South Florida REALTORS®, as part of every seller review.",
    },
    {
      q: "How does North Miami pricing compare to coastal markets?",
      a: "North Miami is close to North Miami Beach, Aventura and Bal Harbour, but each has different housing and prices. Sales in those cities are rarely a direct guide to the value of a North Miami home. Our team compares your property with similar ones on nearby streets instead of applying an area average.",
    },
    {
      q: "How will buyers find my North Miami home?",
      a: "Your home is listed in the MLS, where buyers' agents search, and shared with the property websites that receive its listings. Carlos also contacts agents directly and works in English and Spanish. The home is offered to all qualified buyers, in line with fair housing law.",
    },
    {
      q: "How does proximity to Aventura and the beaches affect the price?",
      a: "Location is one part of the price. Distance to Biscayne Bay, parks, the beaches and main roads can matter to a buyer, but so do the lot, condition and flood zone. Carlos looks at how nearby sales reflect those differences before suggesting a price range.",
    },
    {
      q: "What does the seller strategy review cover?",
      a: "It is a free, confidential conversation about your property, recent comparable sales in North Miami, the likely price range and how the listing would reach buyers. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-north-miami-home-2026", title: "Selling your North Miami home in 2026" },
    { href: "/journal/international-buyers-south-florida-2026", title: "Out-of-state and international buyers: what sellers should know" },
  ],
};

export default function SellNorthMiamiPage() {
  return <CitySellerPage content={PAGE} />;
}
