import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-hallandale-beach",
  sourcePage: "sell-hallandale-beach",
  city: "Hallandale Beach",
  condo: true,
  seo: {
    title: "Sell Your Home in Hallandale Beach, FL",
    description: "Hallandale Beach, FL listing agent. Condo pricing by building, floor and view, with MLS listing. Free strategy review. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Sell Your Hallandale Beach, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Hallandale Beach, FL: condo pricing by building, floor and view, and MLS listing. Free confidential strategy review.",
    twitterTitle: "Sell Your Hallandale Beach, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Condo pricing by building, floor and view, and MLS listing for Hallandale Beach, FL sellers. Free strategy review with no listing commitment.",
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Hallandale Beach", path: "/sell-hallandale-beach" },
  ],
  service: { name: "Seller representation and MLS listing - Hallandale Beach, FL" },
  hero: {
    title: "Sell your Hallandale Beach condo.",
    second: "The building matters as much as the view.",
    summary: "A buyer may choose the view, but the lender will ask about the building. Carlos reviews its fees, reserves and inspections with you, then prices your unit by floor, line and condition.",
  },
  local: {
    title: "Unanswered questions about the building can lower your price.",
    paragraphs: [
      "Most homes for sale in Hallandale Beach are condominiums. Two units of the same size can differ in price because they are in different buildings, or on different floors of the same one.",
      "Buyers and lenders look past the front door. They ask about the budget, reserves, insurance, required inspections and any special assessment. Carlos helps you request those documents early, so your listing answers the questions and the price takes them into account.",
    ],
    factorsTitle: "What moves the price of a Hallandale Beach condo",
    factors: [
      { title: "Building finances", body: "Reserves, insurance, planned repairs and special assessments affect both price and financing." },
      { title: "Floor, line and view", body: "Ocean, Intracoastal and city views differ, even between units with the same floor plan." },
      { title: "Monthly fee", body: "Buyers add it to their loan payment, so what it covers should be clear." },
      { title: "Condition inside", body: "Kitchen, baths, floors and impact glass set your unit apart from others in the building." },
    ],
  },
  faqs: [
    {
      q: "How is a Hallandale Beach condo presented to buyers?",
      a: "With accurate photographs, the floor plan, the view and clear facts about the building. The listing goes into the Miami MLS and, when eligible, to property websites in the United States and abroad. Carlos also shares it with agents in his referral network. It is offered to all qualified buyers.",
    },
    {
      q: "How does the condo-heavy inventory affect pricing and days on market?",
      a: "Both depend on the building: floor, unit type, view, finances, special assessments and reserves. Units of the same size in different buildings, or on different floors of one building, can have different values. The right comparison is by building, and our team reviews those details for every seller.",
    },
    {
      q: "Can someone who lives outside Florida buy my Hallandale Beach condo?",
      a: "Yes. A buyer who lives elsewhere can study the photographs, floor plan and building documents before traveling. The city sits between Miami and Fort Lauderdale, within reach of both airports. Carlos answers agents and buyers in English or Spanish. Tax and legal questions go to an attorney or tax advisor.",
    },
    {
      q: "What seasonal patterns affect Hallandale Beach sales?",
      a: "Activity in South Florida's coastal areas usually rises from fall through spring, when more seasonal residents are here. More owners may also list then, so you can face more competition. Carlos discusses timing with you as part of the review. No season guarantees a sale.",
    },
    {
      q: "What does the seller strategy review cover?",
      a: "It is a free, private conversation about your building, floor, unit type, view and the building's finances. You see comparable sales, competing units, an estimate of your costs and a selling plan. There is no commitment to list. Use the form on this page or write to Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-hallandale-beach-condo-2026", title: "Selling your Hallandale Beach condo in 2026" },
    { href: "/journal/international-buyers-south-florida-2026", title: "Out-of-state and international buyers: what sellers should know" },
  ],
};

export default function SellHallandaleBeachPage() {
  return <CitySellerPage content={PAGE} />;
}
