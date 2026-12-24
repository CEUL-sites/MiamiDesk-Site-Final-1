import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-kendall",
  sourcePage: "sell-kendall",
  city: "Kendall",
  listingsZone: "Kendall",
  seo: {
    title: "Sell Your Home in Kendall, FL | Listing Agent",
    description: "Kendall, FL listing agent Carlos Uzcategui, United Realty Group. Pricing from nearby sales, MLS listing and a free seller review. FL SL705771.",
    ogTitle: "Sell Your Kendall, FL Home | Carlos Uzcategui",
    ogDescription: "Professional seller representation in Kendall, FL: pricing from nearby sales, an MLS listing and a free, confidential seller review.",
    twitterTitle: "Sell Your Kendall, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing from nearby sales, preparation and MLS listing for Kendall, FL home sellers. Free seller review with no listing commitment.",
  },
  alternate: { en: "sell-kendall", es: "es/vender-kendall" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Kendall", path: "/sell-kendall" },
  ],
  service: { name: "Seller representation and MLS listing - Kendall, FL" },
  hero: {
    title: "Sell your Kendall home.",
    second: "The nearest sales tell you the price.",
    summary: "Kendall covers a large area, and prices change from one subdivision to the next. Carlos starts with the closest matching sales, adjusts for your lot and updates, and explains the price range in plain terms.",
  },
  local: {
    title: "Your subdivision is the right place to start.",
    paragraphs: [
      "Kendall is a large part of southwest Miami-Dade, with established single-family neighborhoods, townhome communities and condos. Some have an association and others do not. Homes that look alike on paper can differ in lot, age, additions and monthly cost.",
      "Carlos looks first for recent sales of the same model or a similar one nearby. He then accounts for what has changed since your home was built: the roof, windows, kitchen, pool and any added rooms, along with the permits that support them.",
    ],
    factorsTitle: "What moves the price of a Kendall home",
    factors: [
      { title: "Sales close to you", body: "Similar homes in your subdivision come first, before figures for the wider Kendall area." },
      { title: "Lot and pool", body: "Usable yard, a corner position, a pool or water behind the house can change the comparison." },
      { title: "Roof, windows and systems", body: "Buyers and insurers ask for ages and permits, especially in homes built decades ago." },
      { title: "Additions and permits", body: "An enclosed garage or added room needs a record. Open permits are easier to resolve early." },
    ],
  },
  faqs: [
    {
      q: "What are the current market conditions for homes in Kendall, FL?",
      a: "Kendall is mostly established single-family neighborhoods and townhome communities, and conditions differ between them. Prices vary by subdivision, build year, lot size and access to the Turnpike and other main roads. Carlos prepares a price analysis for your own neighborhood, using MLS data from Miami and South Florida REALTORS®, as part of every seller review.",
    },
    {
      q: "How does an HOA affect the sale of a Kendall home?",
      a: "Many Kendall subdivisions have an association. Its fees, reserves, rules and any pending assessment can affect a buyer's decision and sometimes the loan. It helps to gather the budget and rules early. The estoppel letter, which states what is owed to the association, is ordered closer to closing. Carlos helps you plan for these documents.",
    },
    {
      q: "What do buyers compare when they look at Kendall homes?",
      a: "They usually compare the price with similar homes nearby, then the lot, layout, condition, age of the roof and systems, association fees and access to main roads. Carlos reviews your home on the same points before you set a price. It is offered to all qualified buyers, in line with fair housing law.",
    },
    {
      q: "How does listing timing affect Kendall home sales?",
      a: "Homes sell in Kendall throughout the year. What matters more is how many similar homes are for sale when you list, how ready yours is and when you need to move. Carlos reviews current listings, pending sales and days on the market, then helps you choose a date. Timing does not guarantee a result.",
    },
    {
      q: "What does the seller strategy review cover?",
      a: "It is a free, confidential conversation about your property, recent comparable sales, the likely price range, association matters if you have one, and how the listing would reach buyers. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-kendall-home-2026", title: "Selling your Kendall home in 2026" },
    { href: "/journal/international-buyers-south-florida-2026", title: "Out-of-state and international buyers: what sellers should know" },
  ],
  officeId: "kendall",
};

export default function SellKendallPage() {
  return <CitySellerPage content={PAGE} />;
}
