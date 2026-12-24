import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-coral-springs",
  sourcePage: "sell-coral-springs",
  city: "Coral Springs",
  seo: {
    title: "Sell Your Home in Coral Springs, FL | Listing Agent",
    description: "Coral Springs, FL listing agent. Pricing by community, MLS listing and a clear plan for your sale. Free strategy review. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Sell Your Coral Springs, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Coral Springs, FL: pricing by community, MLS listing and outreach to buyers' agents. Free confidential strategy review.",
    twitterTitle: "Sell Your Coral Springs, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing by community, MLS listing and outreach to buyers' agents for Coral Springs, FL home sellers. Free strategy review with no listing commitment.",
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Coral Springs", path: "/sell-coral-springs" },
  ],
  service: { name: "Seller representation and MLS listing - Coral Springs, FL" },
  hero: {
    title: "Sell your Coral Springs home.",
    second: "Show every update buyers will ask about.",
    summary: "Two similar houses can differ by a roof, a set of windows and a permit. Carlos puts that record in order, compares your home with recent sales nearby and sets the price with you.",
  },
  local: {
    title: "An updated home needs proof to earn its price.",
    paragraphs: [
      "Coral Springs is a planned city, and many of its homes are now several decades old. Houses that started out alike have changed since. One has a new roof and impact windows. The next still has its original systems.",
      "Carlos compares your home with sales in the same community and with homes in similar condition. He also helps you gather receipts and permits before the listing opens, so a buyer can check the work behind your asking price.",
    ],
    factorsTitle: "What moves the price of a Coral Springs home",
    factors: [
      { title: "Roof, windows and systems", body: "Their age affects repair costs and insurance, so buyers ask about them early." },
      { title: "Permits for past work", body: "Closed permits show that additions, roofs and windows were completed with approval." },
      { title: "Your community", body: "Gated and non-gated sections have different fees, rules and recent sales." },
      { title: "Lot and pool", body: "Lot size, privacy, water behind the house and the condition of the pool all count." },
    ],
  },
  faqs: [
    {
      q: "What is the current home market like in Coral Springs, FL?",
      a: "It varies by community, lot size, build year and condition. The city figures on this page come from the official city report, and the recent closed sales come from the MLS. Carlos compares your home with sales in your own community as part of every seller strategy review.",
    },
    {
      q: "How long does it take to sell a home in Coral Springs?",
      a: "It depends on the asking price, the condition of the home, the community and what else is for sale at the time. Homes at higher prices or with unusual layouts can need more time. Carlos discusses timing for your property, and an estimate is not a guarantee.",
    },
    {
      q: "Do prices differ between Coral Springs communities?",
      a: "Yes. Eagle Trace, Heron Bay, Wyndham Lakes and the city's other communities differ in home size, age, association fees and rules. Access to the Sawgrass Expressway also varies. Carlos starts with sales in your community, then adjusts for the lot and the condition of your home.",
    },
    {
      q: "How do buyers find a home for sale in Coral Springs?",
      a: "Most see it online or hear about it from their own agent. Your listing goes into the Miami MLS, where agents search, and from there to the home search websites it feeds. Carlos also contacts agents who work in the area. The home is offered to all qualified buyers.",
    },
    {
      q: "What is the seller strategy review?",
      a: "A free, private conversation about your home, its updates and your plans. You see comparable sales, the homes you would compete with, an estimate of your costs and a selling plan. There is no commitment to list. Use the form on this page or write to Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-coral-springs-home-2026", title: "Selling your Coral Springs home in 2026" },
    { href: "/journal/hoa-impact-home-sale-south-florida-2026", title: "How HOA finances affect your sale price" },
  ],
  officeId: "coral-springs",
};

export default function SellCoralSpringsPage() {
  return <CitySellerPage content={PAGE} />;
}
