import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-aventura",
  sourcePage: "sell-aventura",
  city: "Aventura",
  condo: true,
  seo: {
    title: "Sell Your Condo in Aventura, FL | Listing Agent",
    description: "Aventura, FL listing agent Carlos Uzcategui, United Realty Group. Pricing by building, floor and view, MLS listing and a free seller review. FL SL705771.",
    ogTitle: "Sell Your Aventura, FL Property | Carlos Uzcategui",
    ogDescription: "Seller representation in Aventura, FL: pricing by building, floor and view, condo documents, an MLS listing and a free, confidential seller review.",
    twitterTitle: "Sell Your Aventura, FL Property | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing, condo documents and MLS listing for Aventura, FL property sellers. Free seller review with no listing commitment.",
  },
  alternate: { en: "sell-aventura", es: "es/vender-aventura" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Aventura", path: "/sell-aventura" },
  ],
  service: { name: "Seller representation and MLS listing - Aventura, FL" },
  hero: {
    title: "Sell your Aventura condo.",
    second: "Building, floor and view set the price.",
    summary: "Carlos compares your unit with sales in your own building first, then with the towers around it. He also helps you gather the association documents that buyers and lenders ask to see.",
  },
  local: {
    title: "Your closest competition may share your elevator.",
    paragraphs: [
      "Aventura is mostly a condominium city, with towers along the Intracoastal Waterway and others set around its golf course and mall. When several units in one building are for sale, a buyer can compare them in a single afternoon.",
      "Your price has to make sense beside those units. Carlos looks at the line, floor, view and condition of each one, then at the monthly fee and the finances of the building, because buyers count those costs too.",
    ],
    factorsTitle: "What moves the price of an Aventura condo",
    factors: [
      { title: "Floor, line and view", body: "Water, golf or city views, and the layout of your line, separate units of the same size." },
      { title: "Monthly fee", body: "Buyers add the association fee to their housing cost and compare what it covers." },
      { title: "Reserves and assessments", body: "Building reserves, inspections and special assessments can affect both financing and offers." },
      { title: "Condition of the unit", body: "Kitchens, baths, flooring and impact glass are compared with the other units for sale." },
    ],
  },
  faqs: [
    {
      q: "What is the current market for condominiums in Aventura, FL?",
      a: "Aventura has a wide range of condominiums, from newer towers to established buildings on or near the Intracoastal Waterway. Prices vary by floor, view, building age and amenities. Carlos prepares a comparison for your building and unit type, using MLS data from Miami and South Florida REALTORS®, at no cost.",
    },
    {
      q: "How long does it take to sell a condo in Aventura?",
      a: "It depends on the price, the condition of the unit, the building's reserves and any special assessment. High monthly fees, deferred maintenance or an unusual layout can lengthen the process. Carlos discusses timing for your building instead of quoting a general average. This is not a guarantee of outcome.",
    },
    {
      q: "Can buyers from outside Florida find my Aventura property?",
      a: "Yes. Your listing appears in the MLS and on the property websites that receive its listings, which can be searched from other states and countries. Carlos also shares it with agents through his referral contacts. The property is offered to all qualified buyers, in line with fair housing law.",
    },
    {
      q: "What is the difference between selling a condo and a single-family home in Aventura?",
      a: "Most homes in Aventura are condominiums, and single-family homes are found in a few areas. A condo sale needs more documents: association finances, the reserve study, pending assessments and often a lender's condo questionnaire. These can affect a buyer's financing. Carlos helps you gather them as part of the sale.",
    },
    {
      q: "What is the seller strategy review?",
      a: "It is a free, confidential talk about your unit, recent sales in your building, the association documents and a likely price range. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-aventura-florida-2026", title: "Selling your Aventura property in 2026" },
    { href: "/journal/hoa-impact-home-sale-south-florida-2026", title: "How association finances affect your condo's sale price" },
  ],
  officeId: "aventura",
};

export default function SellAventuraPage() {
  return <CitySellerPage content={PAGE} />;
}
