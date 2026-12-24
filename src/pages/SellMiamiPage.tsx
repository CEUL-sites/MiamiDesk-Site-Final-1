import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-miami",
  sourcePage: "sell-miami",
  city: "Miami",
  seo: {
    title: "Sell Your Home in Miami, FL | Listing Agent",
    description: "Miami, FL listing agent Carlos Uzcategui, United Realty Group. Pricing by neighborhood, MLS listing and a free seller review. FL SL705771.",
    ogTitle: "Sell Your Miami, FL Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Miami, FL: pricing by neighborhood and property type, an MLS listing and a free, confidential seller review.",
    twitterTitle: "Sell Your Miami, FL Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Neighborhood pricing, preparation and MLS listing for Miami, FL home sellers. Free seller review with no listing commitment.",
  },
  alternate: { en: "sell-miami", es: "es/vender-miami" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Miami", path: "/sell-miami" },
  ],
  service: { name: "Seller representation and MLS listing - Miami, FL" },
  hero: {
    title: "Sell your Miami home.",
    second: "Price it by neighborhood, not by city.",
    summary: "A house in Coconut Grove and a condo in Edgewater need different plans. Carlos works from the sales closest to yours, then prepares the documents and presentation that suit your type of property.",
  },
  local: {
    title: "A Miami average cannot price your home.",
    paragraphs: [
      "The City of Miami includes the houses of Coconut Grove, the condo towers of Edgewater, the older homes of the Upper East Side and the blocks of houses, small apartment buildings and shops in Little Havana and Wynwood. Each has its own housing, lot sizes and building ages.",
      "Carlos narrows the comparison to your neighborhood and your kind of property. For a house, he studies the lot, permits and flood zone. For a condo, he starts with the building and its association. The plan follows from what he finds.",
    ],
    factorsTitle: "What moves the price of a Miami home",
    factors: [
      { title: "The neighborhood", body: "Recent sales a few blocks away usually say more than figures for the whole city." },
      { title: "House or condo", body: "A house is compared by lot and structure, a condo by building, floor and fees." },
      { title: "Age and permits", body: "Roof, wiring, plumbing and past additions raise questions. Records help you answer them early." },
      { title: "Water and flood zone", body: "Being near the water can add appeal, while elevation and insurance affect a buyer's costs." },
    ],
  },
  faqs: [
    {
      q: "What is the current home market like in the City of Miami?",
      a: "Miami is made up of distinct areas, including Coconut Grove, Wynwood, Midtown, Edgewater, the Upper East Side and Little Havana. Prices and selling times vary by neighborhood, property type and distance from the water. Carlos prepares a price analysis for your neighborhood, using MLS data from Miami and South Florida REALTORS®, as part of every seller review.",
    },
    {
      q: "How will buyers outside Miami find my home?",
      a: "Your home is listed in the MLS, where buyers' agents search, and shared with the property websites that receive its listings. These can be searched from other states and countries. Clear photos, complete documents and an accurate description help a buyer study the home from a distance. It is offered to all qualified buyers, in line with fair housing law.",
    },
    {
      q: "Which Miami neighborhoods are seeing the most activity?",
      a: "Activity changes from month to month and differs between houses and condos, so a general ranking is of little use to one owner. Carlos checks the closed sales, pending sales and current listings in your neighborhood and shows you what they mean for your property during the seller review.",
    },
    {
      q: "How does selling a Miami single-family home differ from selling a condo?",
      a: "The price of a house depends heavily on its lot, structure, condition and permits. A condo sale also involves the association's finances, reserve study, special assessments and rules, which buyers and lenders review closely. The preparation and the documents are different, and Carlos plans each sale accordingly.",
    },
    {
      q: "What is the seller strategy review?",
      a: "It is a free, confidential talk about your neighborhood, your type of property, recent sales nearby and a likely price range. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/miami-dade-county-real-estate-market-2026-2027-guide", title: "Miami-Dade County real estate market, 2026 to 2027" },
    { href: "/journal/international-buyers-south-florida-2026", title: "Out-of-state and international buyers: what sellers should know" },
  ],
};

export default function SellMiamiPage() {
  return <CitySellerPage content={PAGE} />;
}
