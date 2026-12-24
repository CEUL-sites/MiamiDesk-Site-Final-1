import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-fort-lauderdale",
  sourcePage: "sell-fort-lauderdale",
  city: "Fort Lauderdale",
  seo: {
    title: "Sell Your Home in Fort Lauderdale, FL | Listing Agent",
    description: "Fort Lauderdale listing agent for waterfront and inland homes. Property-specific pricing, MLS listing and a free strategy review. FL SL705771.",
    ogTitle: "Sell Your Fort Lauderdale, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Fort Lauderdale, FL: pricing for waterfront and inland homes, MLS listing and outreach to buyers' agents. Free strategy review.",
    twitterTitle: "Sell Your Fort Lauderdale, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Property-specific pricing and MLS listing for Fort Lauderdale, FL home sellers, on or off the water. Free strategy review with no listing commitment.",
  },
  alternate: { en: "sell-fort-lauderdale", es: "es/vender-fort-lauderdale" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Fort Lauderdale", path: "/sell-fort-lauderdale" },
  ],
  service: { name: "Seller representation and MLS listing - Fort Lauderdale, FL" },
  hero: {
    title: "Sell your Fort Lauderdale home.",
    second: "On the water, the details set the price.",
    summary: "Dock, seawall, bridge clearance: a waterfront buyer checks them all. Carlos gathers those facts for your listing and prices the home against sales with the same kind of water access, or none.",
  },
  local: {
    title: "Water access changes what a home is worth.",
    paragraphs: [
      "Fort Lauderdale has canals, the New River and the Intracoastal Waterway. A canal with fixed bridges suits smaller boats, while an open route to the ocean can take larger ones. That difference shows up in price even when the houses look alike.",
      "Many homes here are not on the water at all, and they need their own comparisons. Carlos separates the two, then looks at the neighborhood, the lot, the building's age and flood exposure.",
    ],
    factorsTitle: "What moves the price of a Fort Lauderdale home",
    factors: [
      { title: "Water access", body: "Canal width, depth, bridges and the route to the ocean decide which boats fit." },
      { title: "Dock and seawall", body: "Age, condition and permits matter, because repairs can be costly." },
      { title: "Flood and wind protection", body: "Elevation, flood zone, roof and impact windows affect what insurance will cost." },
      { title: "Neighborhood and building", body: "Las Olas, Rio Vista and Victoria Park each need their own sales. Condos also need building documents." },
    ],
  },
  faqs: [
    {
      q: "What makes Fort Lauderdale a distinct real estate market in South Florida?",
      a: "Water. Canals, the Intracoastal Waterway and the New River run through the city, so homes are priced in layers: with ocean access, on limited waterways and off the water. Prices range widely by water access, dock and neighborhood. Carlos prices each property on its own facts.",
    },
    {
      q: "Can buyers from outside Florida find my Fort Lauderdale home?",
      a: "Yes. Your listing goes into the Miami MLS and, when eligible, to property websites in the United States and abroad. Carlos also shares it with agents through his referral network. Fort Lauderdale-Hollywood International Airport makes it practical for a buyer who lives elsewhere to visit.",
    },
    {
      q: "What is the difference between Las Olas Isles and other Fort Lauderdale waterfront areas?",
      a: "Las Olas Isles is known for homes on canals with deep-water docks. Victoria Park, Rio Vista and Harbor Beach each have their own mix of waterfront and non-waterfront homes at different prices. Dock depth, association rules and the character of each area affect how a home should be priced.",
    },
    {
      q: "How long does it take to sell a home in Fort Lauderdale?",
      a: "It depends on price, condition, water access and competing homes. Properties at the highest prices, or with an unusual layout, dock restrictions or delayed maintenance, can take longer. Carlos gives you an estimate for your own property. It is not a guarantee.",
    },
    {
      q: "What is the seller strategy review?",
      a: "A free, private conversation about your home, its water access if it has any, and your timing. You see comparable sales, the homes you would compete with, an estimate of your costs and a selling plan. There is no commitment to list. Use the form on this page or write to Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-fort-lauderdale-waterfront-2026", title: "Selling a waterfront home in Fort Lauderdale in 2026" },
    { href: "/journal/seller-closing-costs-south-florida-2026", title: "What it costs to sell a home in South Florida" },
  ],
  officeId: "fort-lauderdale",
};

export default function SellFortLauderdalePage() {
  return <CitySellerPage content={PAGE} />;
}
