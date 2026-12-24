import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-plantation",
  sourcePage: "sell-plantation",
  city: "Plantation",
  seo: {
    title: "Sell Your Home in Plantation, FL | Listing Agent",
    description: "Plantation, FL listing agent. Pricing by neighborhood, lot and condition, with MLS listing and a free strategy review. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Sell Your Plantation, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Plantation, FL: pricing by neighborhood and lot, MLS listing and outreach to buyers' agents. Free confidential strategy review.",
    twitterTitle: "Sell Your Plantation, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing by neighborhood and lot, MLS listing and outreach to buyers' agents for Plantation, FL home sellers. Free strategy review, no listing commitment.",
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Plantation", path: "/sell-plantation" },
  ],
  service: { name: "Seller representation and MLS listing - Plantation, FL" },
  hero: {
    title: "Sell your Plantation home.",
    second: "Make the lot and the updates count.",
    summary: "Square footage misses much of what a Plantation property offers. Carlos measures the land, the trees, the pool and the work you have done against recent sales, so the asking price reflects all of it.",
  },
  local: {
    title: "Square footage tells only half the price.",
    paragraphs: [
      "Plantation is an established city in central Broward, with mature trees and lots of many sizes. A modest house on a wide lot can compete with a larger one on a narrow lot. An average price per square foot will not show you that.",
      "Condition is the other half. Many homes here have been remodeled at different times and to different standards. Carlos lists what was done, when and with which permits, then compares your home with sales that truly match.",
    ],
    factorsTitle: "What moves the price of a Plantation home",
    factors: [
      { title: "Usable land", body: "Size, shape, setbacks and room for a pool or an addition matter more than the total alone." },
      { title: "Trees and drainage", body: "Mature shade is an asset. Roots, branches near the roof and standing water need attention first." },
      { title: "Age of the updates", body: "A recent kitchen counts for less if the roof or electrical system is near replacement." },
      { title: "Association or none", body: "Some neighborhoods have fees and rules, others do not. Buyers compare the monthly cost." },
    ],
  },
  faqs: [
    {
      q: "What is the current home market like in Plantation, FL?",
      a: "Plantation is an established city with mature trees and access to I-595 and Florida's Turnpike. Prices vary by neighborhood, lot size, build decade and condition. The city figures and recent closed sales on this page give you the background. Carlos adds a comparison for your own neighborhood.",
    },
    {
      q: "How long does it take to sell a home in Plantation?",
      a: "It depends on price, condition, neighborhood and competing homes. A property that needs significant updates, or one at a higher price, may take longer. Carlos gives you an estimate for your own property. It is not a guarantee of outcome.",
    },
    {
      q: "How does Plantation's location affect my sale?",
      a: "Plantation is in central Broward, west of Fort Lauderdale, with expressway access. Buyers often compare it with nearby cities, so your home competes with listings outside Plantation too. Carlos reviews those listings with you before you set the price.",
    },
    {
      q: "What makes one Plantation neighborhood different from another?",
      a: "Mainly lot size, the age and style of the homes, and whether there is an association. Distance to the town center and the expressways also varies. Within a neighborhood, a pool, build quality and condition affect the price. Carlos uses sales from your own neighborhood first.",
    },
    {
      q: "What is the seller strategy review?",
      a: "A free, private conversation about your home, your lot and your plans. You see comparable sales, the homes you would compete with, an estimate of your costs and a selling plan. There is no commitment to list. Use the form on this page or write to Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-plantation-home-2026", title: "Selling your Plantation home in 2026" },
    { href: "/journal/when-to-list-south-florida-home-2026", title: "When to list your South Florida home" },
  ],
  officeId: "corporate-plantation",
};

export default function SellPlantationPage() {
  return <CitySellerPage content={PAGE} />;
}
