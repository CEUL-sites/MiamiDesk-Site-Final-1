import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-coral-gables",
  sourcePage: "sell-coral-gables",
  city: "Coral Gables",
  seo: {
    title: "Sell Your Home in Coral Gables, FL | Luxury MLS Positioning",
    description: "Coral Gables listing agent Carlos Uzcategui, United Realty Group. Pricing by street, lot and architecture, MLS listing and a free seller review. FL SL705771.",
    ogTitle: "Sell Your Coral Gables Home | Carlos Uzcategui",
    ogDescription: "Seller representation in Coral Gables, FL: pricing by street, lot and architecture, a Miami MLS listing and a free, confidential seller review.",
    twitterTitle: "Sell Your Coral Gables Home | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing, preparation and MLS listing for Coral Gables, FL sellers. Free seller review with no listing commitment.",
  },
  alternate: { en: "sell-coral-gables", es: "es/vender-coral-gables" },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Coral Gables", path: "/sell-coral-gables" },
  ],
  service: { name: "Seller representation and MLS listing - Coral Gables, FL" },
  hero: {
    title: "Sell your Coral Gables home.",
    second: "Its architecture is part of the price.",
    summary: "Original details, careful renovations and the lot itself can separate two homes on one street. Carlos documents what yours has, compares it with recent sales and sets the asking price with you.",
  },
  local: {
    title: "A price per square foot misses the architecture.",
    paragraphs: [
      "Coral Gables was planned around Mediterranean Revival architecture, tree-lined streets and city rules on how homes look. Today, older homes with original details stand near renovated houses, newer construction and waterfront estates. Size alone does not explain the difference in price between them.",
      "Carlos begins with homes of similar style, lot and condition. He then helps you gather plans, permits and renovation records, so buyers can see what was preserved and what was updated.",
    ],
    factorsTitle: "What moves the price of a Coral Gables home",
    factors: [
      { title: "Architecture and details", body: "Original tile, arches, woodwork and well-matched additions deserve to be photographed and described." },
      { title: "Street and lot", body: "Lot size, tree cover, water access and position on the street can all change the comparison." },
      { title: "Quality of renovation", body: "Buyers look at what was updated, how it was done and whether the permits are closed." },
      { title: "City review", body: "Exterior changes need city approval, and historic designation adds rules. Buyers ask about both." },
    ],
  },
  faqs: [
    {
      q: "What price range do Coral Gables homes typically sell for?",
      a: "The range is wide. Coral Gables has traditional homes, renovated Mediterranean Revival properties and waterfront estates, while condominiums and townhomes are compared separately. The price of your home depends on its street, lot and condition. Carlos prepares a comparison of recent sales for your property at no cost and with no obligation to list.",
    },
    {
      q: "How long does it take to sell in Coral Gables?",
      a: "It depends on the asking price, the condition of the home, its price range and what else is for sale at the time. Carlos reviews recent sales and current listings in the MLS and discusses timing for your property. No one can guarantee a sale or closing date.",
    },
    {
      q: "How will buyers find my Coral Gables home?",
      a: "Your home is listed in the MLS of Miami and South Florida REALTORS®, where buyers' agents search, and shared with the property websites that receive its listings. Carlos also contacts agents directly and works in English and Spanish. The home is offered to all qualified buyers, in line with fair housing law.",
    },
    {
      q: "Is the neighborhood fully walkable and close to Brickell?",
      a: "It depends on the address. Homes near Miracle Mile, the commercial center of Coral Gables, have shops and restaurants within walking distance, while other parts of the city usually require a car. Coral Gables is next to Coconut Grove and a short drive from Brickell. Your listing should describe what is close to your own address.",
    },
    {
      q: "What is included in the free seller strategy review?",
      a: "A confidential review of your property, a price analysis based on current MLS data from Miami and South Florida REALTORS®, and a plan for presenting the home to buyers. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-coral-gables-2026", title: "Selling your Coral Gables home in 2026" },
    { href: "/journal/how-to-choose-a-listing-agent-south-florida-2026", title: "Questions to ask before you sign a listing agreement" },
  ],
};

export default function SellCoralGablesPage() {
  return <CitySellerPage content={PAGE} />;
}
