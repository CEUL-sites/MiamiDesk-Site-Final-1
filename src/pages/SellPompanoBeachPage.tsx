import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-pompano-beach",
  sourcePage: "sell-pompano-beach",
  city: "Pompano Beach",
  seo: {
    title: "Sell Your Home in Pompano Beach, FL",
    description: "Pompano Beach, FL listing agent for beach, canal and inland homes. MLS listing and property-specific pricing. Free review. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Sell Your Pompano Beach, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Pompano Beach, FL: pricing for beach, canal and inland homes, MLS listing and outreach to buyers' agents. Free strategy review.",
    twitterTitle: "Sell Your Pompano Beach, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Property-specific pricing and MLS listing for Pompano Beach, FL sellers: beach, canal or inland. Free strategy review with no listing commitment.",
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Pompano Beach", path: "/sell-pompano-beach" },
  ],
  service: { name: "Seller representation and MLS listing - Pompano Beach, FL" },
  hero: {
    title: "Sell your Pompano Beach home.",
    second: "Beach, canal or inland, price it on its own terms.",
    summary: "A beach condo, a canal house and an inland home share a city and little else. Carlos compares yours only with its own kind, including any new construction a buyer will see beside it.",
  },
  local: {
    title: "Your closest neighbor may be the wrong comparison.",
    paragraphs: [
      "Pompano Beach has condo towers by the ocean, houses on canals and the Intracoastal, and inland neighborhoods. A short drive can change the type of property, its running costs and the sales that matter.",
      "New construction adds another comparison. A buyer may weigh your home against a new unit that has not been lived in. Carlos looks at that competition with you, then decides with you what to repair, what to document and where to set the price.",
    ],
    factorsTitle: "What moves the price of a Pompano Beach home",
    factors: [
      { title: "Distance to the water", body: "Direct ocean, Intracoastal, canal and inland properties each have their own set of sales." },
      { title: "Building or dock", body: "A condo depends on its building's finances. A canal home depends on its dock and seawall." },
      { title: "New construction nearby", body: "Newer finishes and builder terms give buyers something to compare with your home." },
      { title: "Insurance and flood zone", body: "Elevation, roof age and wind protection affect a buyer's yearly cost." },
    ],
  },
  faqs: [
    {
      q: "What is driving Pompano Beach's market activity?",
      a: "The coast, new development along the main corridors and a wide mix of property: beachfront, Intracoastal and inland. Conditions differ by property type and distance to the water, so one city figure says little about your home. Carlos reviews your property individually.",
    },
    {
      q: "How do waterfront and Intracoastal properties differ from inland homes when selling?",
      a: "Water access is part of the price, so buyers look closely at the view, dock, seawall, building and insurance. Inland homes are compared more on lot, layout, condition and updates. Each needs its own comparable sales and its own listing description. Carlos plans the sale around the type you own.",
    },
    {
      q: "How will buyers outside Pompano Beach learn about my home?",
      a: "Your listing goes into the Miami MLS, where agents across South Florida search, and, when eligible, to property websites in the United States and abroad. Carlos also shares it through his agent and referral contacts. The home is offered to all qualified buyers.",
    },
    {
      q: "How does new development affect pricing of existing homes?",
      a: "New construction gives buyers another option, and they compare it with resale homes on finishes, fees, size and location. Your price, condition and listing need to account for that. Carlos includes current development in the comparison he prepares for you.",
    },
    {
      q: "What does the seller strategy review cover?",
      a: "It is a free, private conversation about your property's type, condition and distance to the water. You see comparable sales, competing homes, an estimate of your costs and a selling plan. There is no commitment to list. Use the form on this page or write to Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-pompano-beach-home-2026", title: "Selling your Pompano Beach home in 2026" },
    { href: "/journal/international-buyers-south-florida-2026", title: "Out-of-state and international buyers: what sellers should know" },
  ],
};

export default function SellPompanoBeachPage() {
  return <CitySellerPage content={PAGE} />;
}
