import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-sunrise",
  sourcePage: "sell-sunrise",
  city: "Sunrise",
  seo: {
    title: "Sell Your Home in Sunrise, FL",
    description: "Sunrise, FL listing agent. Pricing by community, HOA and condo documents ready early, MLS listing. Free strategy review. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Sell Your Sunrise, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Sunrise, FL: pricing by community, MLS listing and outreach to buyers' agents. Free confidential strategy review.",
    twitterTitle: "Sell Your Sunrise, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing by community, MLS listing and outreach to buyers' agents for Sunrise, FL home sellers. Free strategy review with no listing commitment.",
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Sunrise", path: "/sell-sunrise" },
  ],
  service: { name: "Seller representation and MLS listing - Sunrise, FL" },
  hero: {
    title: "Sell your Sunrise home.",
    second: "Start with the community’s documents.",
    summary: "Fees, reserves and rules can stop a sale that looked settled. Carlos asks for the association's papers at the start, then prices your house, townhome or condo against sales with similar terms.",
  },
  local: {
    title: "The monthly fee is part of your price.",
    paragraphs: [
      "Sunrise has single-family homes, townhomes and condominiums, in both older and newer communities. In many of them a buyer takes on the association along with the home: its fee, its budget and its rules.",
      "A buyer who learns about an assessment or a rental limit late may ask for a lower price or walk away. Carlos reviews those papers with you before the listing opens. If a legal question comes up, your attorney answers it.",
    ],
    factorsTitle: "What moves the price of a Sunrise home",
    factors: [
      { title: "Fee and what it covers", body: "Insurance, roof, water or cable may be included. That changes the real monthly cost." },
      { title: "Reserves and assessments", body: "A budget without enough savings can lead to extra charges, and lenders look at it." },
      { title: "Rules and approval", body: "Rental limits, pet rules, any age requirement and the approval process affect who can complete a purchase." },
      { title: "Type and age of home", body: "A townhome, a condo and a detached house need separate comparisons." },
    ],
  },
  faqs: [
    {
      q: "What is the current home market like in Sunrise, FL?",
      a: "Sunrise has a broad mix of single-family homes, townhomes and condominiums in established and newer communities, including the Sawgrass area near the expressway. Prices vary by the age of the community, its amenities and its location. Carlos prices your home by community as part of every seller strategy review.",
    },
    {
      q: "How does Sunrise compare to Weston for home sellers?",
      a: "They are neighboring cities, and buyers often look at both. Weston has many gated planned communities. Sunrise has a wider mix of home types, ages and fees. When homes in Weston compete with yours, Carlos includes them in the comparison, so you see your price next to both.",
    },
    {
      q: "Do you work with sellers and buyers' agents in English and Spanish?",
      a: "Yes. Carlos and our team work in English and Spanish, with local sellers and with owners who live outside Florida. Every Sunrise listing is offered to all qualified buyers through the Miami MLS and the websites it feeds, in line with fair housing law.",
    },
    {
      q: "What do buyers check in a Sunrise community?",
      a: "They look at the association's finances, the monthly fee, the rules, the quality of construction and how close the community is to the Sawgrass Expressway. Newer construction and controlled access are also points of comparison. Our team reviews these items with you before setting a price.",
    },
    {
      q: "What is the seller strategy review?",
      a: "A free, private conversation about your home, your association and your timing. You see comparable sales, the homes you would compete with, an estimate of your costs and a selling plan. There is no commitment to list. Use the form on this page or write to Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-sunrise-home-2026", title: "Selling your Sunrise home in 2026" },
    { href: "/journal/hoa-impact-home-sale-south-florida-2026", title: "How HOA finances affect your sale price" },
  ],
};

export default function SellSunrisePage() {
  return <CitySellerPage content={PAGE} />;
}
