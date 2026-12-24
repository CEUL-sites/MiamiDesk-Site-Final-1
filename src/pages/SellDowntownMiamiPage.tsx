import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "sell-downtown-miami",
  sourcePage: "sell-downtown-miami",
  city: "Downtown Miami",
  condo: true,
  listingsZone: "Downtown Miami",
  seo: {
    title: "Sell Your Condo in Downtown Miami, FL | Listing Agent",
    description: "Downtown Miami, FL condo listing agent Carlos Uzcategui, United Realty Group. Building documents, pricing, MLS listing and a free seller review. FL SL705771.",
    ogTitle: "Sell Your Downtown Miami Condo | Carlos Uzcategui",
    ogDescription: "Seller representation in Downtown Miami: condo pricing, building documents, an MLS listing and a free, confidential seller review.",
    twitterTitle: "Sell Your Downtown Miami Condo | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Pricing, building documents and MLS listing for Downtown Miami condo sellers. Free seller review with no listing commitment.",
  },
  trail: [
    { name: "Sell in South Florida", path: "/sell" },
    { name: "Sell in Downtown Miami", path: "/sell-downtown-miami" },
  ],
  service: { name: "Seller representation and MLS listing - Downtown Miami, FL" },
  hero: {
    title: "Sell your Downtown Miami condo.",
    second: "Have the building’s answers ready.",
    summary: "Buyers will ask about reserves, inspections, assessments and rental rules before they decide. Carlos helps you collect those answers first, and prices your unit against others in the building.",
  },
  mlsCity: "Miami",
  closedSalesLabel: "the Miami area, including Downtown",
  local: {
    title: "A buyer studies the building with the unit.",
    paragraphs: [
      "Most homes in Downtown Miami are condominiums in high-rise buildings, close to Bayfront Park, the Brightline station and Brickell. A buyer is choosing a unit and also a share in the costs and decisions of its association.",
      "Missing documents can slow a sale or give a buyer a reason to step back. Carlos helps you request the budget, financial statements, reserve study and inspection reports early. He then compares your floor, view and condition with recent sales in the same building.",
    ],
    factorsTitle: "What moves the price of a Downtown Miami condo",
    factors: [
      { title: "Building records", body: "Inspection reports, reserve studies and financial statements help buyers and lenders judge the building." },
      { title: "Fees and assessments", body: "Buyers want the monthly fee, what it covers and any special assessment, in writing." },
      { title: "Floor, view and noise", body: "Height, exposure, balcony and street noise can separate two units with the same floor plan." },
      { title: "Rental rules and leases", body: "Minimum rental periods and any lease already in place affect how a buyer can use the unit." },
    ],
  },
  faqs: [
    {
      q: "How is selling a Downtown Miami condo different from selling a house?",
      a: "Most homes in Downtown Miami are condos, so a buyer acquires a unit and a share of the building's common areas, managed by an association. With a house, the buyer usually acquires the building and its land. For a condo, you should prepare the association's finances, reserve study, any special assessment and inspection reports. Buyers and lenders read them closely.",
    },
    {
      q: "What do buyers look at in a Downtown Miami condo?",
      a: "They compare price, floor, view, condition and monthly fee, along with the building's finances and rental rules. Location also counts, including access to Brickell, Bayfront Park, PortMiami and the Brightline station. Carlos reviews your unit on the same points before you set a price.",
    },
    {
      q: "Can I sell my Downtown Miami condo while living outside the United States?",
      a: "Yes. Carlos can coordinate the listing, access to the unit and communication in English or Spanish. Foreign owners may be subject to FIRPTA, a federal rule that can require part of the sale price to be withheld for the IRS. Your attorney and tax advisor handle the legal and tax requirements.",
    },
    {
      q: "What disclosure requirements apply to condo sales in Downtown Miami?",
      a: "Florida law requires condo sellers to give buyers a set of association documents. The list includes the declaration, articles, bylaws, rules, annual budget and financial statement, the association's question-and-answer sheet and, where they apply, the milestone inspection summary and reserve study. Buyers also ask about pending special assessments. Carlos helps you gather the documents, and your attorney confirms the full list for your building.",
    },
    {
      q: "What is the seller strategy review?",
      a: "It is a free, confidential conversation about your condo, the building's documents, recent comparable sales, the likely price range and how the listing would reach buyers. There is no commitment to list. Use the form on this page or contact Carlos on WhatsApp.",
    },
  ],
  guides: [
    { href: "/journal/selling-downtown-miami-condo-2026", title: "Selling your Downtown Miami condo in 2026" },
    { href: "/journal/international-buyers-south-florida-2026", title: "Out-of-state and international buyers: what sellers should know" },
  ],
};

export default function SellDowntownMiamiPage() {
  return <CitySellerPage content={PAGE} />;
}
