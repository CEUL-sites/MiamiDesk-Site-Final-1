import { URG_FLORIDA_OFFICE_COUNT, URG_PUBLIC_OFFICE_NETWORK_LABEL } from "./data/urgOffices";

export const PUBLIC_COMPLIANCE =
  "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.";

/** NAR membership-mark notice, shown under PUBLIC_COMPLIANCE on every public page (approved by Carlos 2026-12-11). */
export const NAR_MEMBERSHIP_NOTICE = "REALTORS® are members of the National Association of REALTORS®.";

export const CONTACT = {
  name: "Carlos Uzcategui",
  title: "REALTOR® · Florida License SL705771 · Licensed since 2001",
  licenseDisplay: "Carlos Uzcategui, REALTOR® · Florida License SL705771",
  shortLicense: "REALTOR® · Florida License SL705771",
  brokerage: "United Realty Group",
  brokerageDisplay: "United Realty Group associate",
  email: "contact@carlosre.com",
  phoneUS: "+1 954-865-6622",
  phoneUSDisplay: "(954) 865-6622",
  phoneUSLink: "tel:+19548656622",
  // Spain line: GILMAR Spain desk only (see isSpainLineRoute). Every other page,
  // article and email uses the US line (Carlos, December 22, 2026).
  phoneSpain: "+34 646 85 30 78",
  phoneSpainDisplay: "+34 646 85 30 78",
  phoneSpainLink: "tel:+34646853078",
  officePhoneUS: "+1 954-450-2000",
  whatsappUS: "https://wa.me/19548656622?text=Hello%20Carlos%2C%20I%20am%20considering%20selling%20a%20property%20in%20South%20Florida%20and%20would%20like%20a%20private%20seller%20strategy%20review.",
  // Same US line (+1) as whatsappUS, with the prefill in Spanish. Use it on
  // Spanish-language Miami pages.
  // TODO: native Madrid editor review — prefill text.
  // "Hola Carlos, estoy valorando vender una propiedad en el sur de Florida y me gustaría una revisión privada de estrategia de venta."
  whatsappUSEs: "https://wa.me/19548656622?text=Hola%20Carlos%2C%20estoy%20valorando%20vender%20una%20propiedad%20en%20el%20sur%20de%20Florida%20y%20me%20gustar%C3%ADa%20una%20revisi%C3%B3n%20privada%20de%20estrategia%20de%20venta.",
  // Neutral greeting on the same US line, for pages where the visitor may be selling, buying or referring.
  // One-word replies used in the "Every front door has two sides" film.
  whatsappSell: "https://wa.me/19548656622?text=SELL",
  whatsappBuy: "https://wa.me/19548656622?text=BUY",
  whatsappSellEs: "https://wa.me/19548656622?text=VENDER",
  // Words used in the seller films.
  whatsappStay: "https://wa.me/19548656622?text=STAY",
  whatsappDownsize: "https://wa.me/19548656622?text=DOWNSIZE",
  whatsappHomestead: "https://wa.me/19548656622?text=HOMESTEAD",
  whatsappHomesteadEs: "https://wa.me/19548656622?text=HOMESTEAD%3A%20quiero%20revisar%20mis%20fechas%20antes%20de%20vender",
  whatsappStayEs: "https://wa.me/19548656622?text=STAY%3A%20quiero%20vender%20y%20quedarme%20un%20tiempo%20despu%C3%A9s%20del%20cierre",
  whatsappDownsizeEs: "https://wa.me/19548656622?text=DOWNSIZE%3A%20quiero%20mudarme%20a%20una%20casa%20m%C3%A1s%20peque%C3%B1a",
  // One word per page film (PageExplainer): the word the narrator asks the viewer to send.
  whatsappHome: "https://wa.me/19548656622?text=HOME%3A%20my%20neighborhood%20is%20",
  whatsappKeep: "https://wa.me/19548656622?text=KEEP%3A%20my%20neighborhood%20is%20",
  whatsappCost: "https://wa.me/19548656622?text=COST%3A%20the%20home%20I%20like%20is%20",
  whatsappRefer: "https://wa.me/19548656622?text=REFER%3A%20city%20and%20timing%3A%20",
  whatsappGlobal: "https://wa.me/19548656622?text=GLOBAL%3A%20links%20to%20our%20properties%3A%20",
  whatsappGlobalEs: "https://wa.me/19548656622?text=GLOBAL%3A%20enlaces%20de%20nuestros%20inmuebles%3A%20",
  whatsappHomeEs: "https://wa.me/19548656622?text=CASA%3A%20mi%20vecindario%20es%20",
  whatsappKeepEs: "https://wa.me/19548656622?text=NETO%3A%20mi%20vecindario%20es%20",
  whatsappCostEs: "https://wa.me/19548656622?text=COSTO%3A%20la%20casa%20que%20me%20gusta%20es%20",
  whatsappReferEs: "https://wa.me/19548656622?text=REFERIR%3A%20ciudad%20y%20fecha%20prevista%3A%20",
  whatsappBuyEs: "https://wa.me/19548656622?text=COMPRAR",
  whatsappHello: "https://wa.me/19548656622?text=Hello%20Carlos%2C%20I%20would%20like%20to%20talk%20with%20you%20about%20real%20estate.",
  whatsappHelloEs: "https://wa.me/19548656622?text=Hola%20Carlos%2C%20me%20gustar%C3%ADa%20hablar%20con%20usted%20sobre%20bienes%20ra%C3%ADces.",
  // Owners of property in Spain, on the same US line.
  whatsappSpainOwnerEs: "https://wa.me/19548656622?text=Hola%20Carlos%2C%20tengo%20una%20propiedad%20en%20Espa%C3%B1a%20y%20me%20gustar%C3%ADa%20hablar%20con%20usted.",
  whatsappSpainOwner: "https://wa.me/19548656622?text=Hello%20Carlos%2C%20I%20own%20a%20property%20in%20Spain%20and%20would%20like%20to%20talk%20with%20you.",
  // GILMAR Spain desk only.
  whatsappSpain: "https://wa.me/34646853078?text=Hello%20Carlos%2C%20I%20would%20like%20to%20ask%20about%20South%20Florida%20and%20Spain%20real%20estate%20opportunities.",
  whatsappBuyerUS: "https://wa.me/19548656622?text=" + encodeURIComponent("Hello Carlos, I am considering buying a property in South Florida and would like a private buyer consultation."),
  whatsappBuyerUSEs: "https://wa.me/19548656622?text=Hola%20Carlos%2C%20estoy%20valorando%20comprar%20una%20propiedad%20en%20el%20sur%20de%20Florida%20y%20me%20gustar%C3%ADa%20una%20consulta%20privada%20de%20comprador.",
  whatsappBrokerUSEs: "https://wa.me/19548656622?text=Hola%20Carlos%2C%20soy%20un%20profesional%20inmobiliario%20y%20me%20gustar%C3%ADa%20hablar%20sobre%20un%20referido%20o%20una%20cooperaci%C3%B3n%20internacional.",
  whatsappBroker: "https://wa.me/19548656622?text=Hello%20Carlos%2C%20I%20am%20a%20licensed%20real%20estate%20professional%20and%20would%20like%20to%20schedule%20a%20broker-to-broker%20conversation%20about%20a%20referral%20or%20international%20cooperation%20opportunity.",
  address: "15951 SW 41st St, Suite 700, Weston, FL 33331",
  linkedin: "https://linkedin.com/in/carlosuz",
  youtube: "https://www.youtube.com/@homespros",
  agencyCallUS: "https://wa.me/19548656622?text=" + encodeURIComponent("Hello Carlos, could you send me available times for a brokerage cooperation call?"),
  agencyCallUSEs: "https://wa.me/19548656622?text=" + encodeURIComponent("Hola Carlos, ¿podría enviarme horarios para una llamada de colaboración entre agencias?"),
  web: "HomesProfessional.com",
  headshot: "/images/ceul-headshot-dec16.png",
  /** Shared approved portrait for cards and avatars. */
  headshotWebp: "/images/ceul-headshot-dec16-640.webp",
  headshotSmall: "/images/ceul-headshot-dec16-192.webp",
  stats: {
    experience: "25",
    agents: "93,000",
    urgAgents: "3,500+",
    urgOfficeNetwork: URG_PUBLIC_OFFICE_NETWORK_LABEL,
    urgFloridaOfficeCount: String(URG_FLORIDA_OFFICE_COUNT),
    brokerage: "United Realty Group",
    network: "Miami and South Florida REALTORS®"
  }
};

// Strip trailing slashes so `/global-desk/` matches `/global-desk` — React
// Router serves both, and useLocation().pathname keeps the visitor's slash.
const normalizePath = (path: string): string => path.replace(/\/+$/, "") || "/";

// Pages for owners and agencies in Spain. Decides which services the page's
// search data lists and how the AI desk reads a lead's country. It does not
// decide the phone line: see isSpainLineRoute.
export const isSpainMarketRoute = (path: string): boolean => {
  const p = normalizePath(path);
  return (
    p === "/es/venta-de-fincas-rusticas" ||
    [
      "/madrid",
      "/spain-desk",
      // NOTE: the Global Desk pages (/global-desk and /es/spain-desk) are
      // deliberately absent. They show one number, the US line, in both
      // languages (Carlos, December 22, 2026). See isGlobalDeskRoute.
      "/spain-mls-listing",
      "/gilmar-spain",
      "/vender-marbella",
      "/vender-madrid",
      "/vender-costa-blanca",
      "/vender-ibiza",
      "/vender-barcelona",
      "/vender-valencia",
    ].includes(p)
  );
};

// The one page that shows the Spain line (+34). Everything else is +1.
export const isSpainLineRoute = (path: string): boolean => normalizePath(path) === "/gilmar-spain";

// WhatsApp link for a Spain-market page: agencies on /spain-mls-listing, owners elsewhere.
export const spainMarketWhatsapp = (path: string): string =>
  isSpainLineRoute(path)
    ? CONTACT.whatsappSpain
    : normalizePath(path) === "/spain-mls-listing"
      ? CONTACT.whatsappBroker
      : CONTACT.whatsappSpainOwnerEs;

// The Global Desk page in English and Spanish.
export const isGlobalDeskRoute = (path: string): boolean =>
  ["/global-desk", "/es/spain-desk"].includes(normalizePath(path));

// Routes rendered in Spanish — controls the language of sticky-CTA labels.
export const isSpanishLangRoute = (path: string): boolean => {
  const p = normalizePath(path);
  return p === "/es" || p.startsWith("/es/") || p.startsWith("/vender-") || p === "/la-comision-secreta";
};

// Opening message for the floating WhatsApp buttons, so a buyer or an agent does not start by saying they want to sell.
export const pageWhatsapp = (path: string, spanish: boolean): string => {
  const p = normalizePath(path);
  if (isGlobalDeskRoute(p) || p === "/agents" || p === "/es/agentes") return spanish ? CONTACT.whatsappBrokerUSEs : CONTACT.whatsappBroker;
  if (isSpainMarketRoute(p)) return spainMarketWhatsapp(p);
  if (["/buy", "/listings", "/new-construction", "/es/comprar", "/es/propiedades"].includes(p)) return spanish ? CONTACT.whatsappBuyerUSEs : CONTACT.whatsappBuyerUS;
  if (p === "/contact" || p === "/es/contacto") return spanish ? CONTACT.whatsappHelloEs : CONTACT.whatsappHello;
  return spanish ? CONTACT.whatsappUSEs : CONTACT.whatsappUS;
};

export const LEAD_MAGNETS = {
  sellerNetSheet: {
    url: "/south-florida-sellers-net-sheet-2026.pdf",
    title: "South Florida Seller's Net Sheet 2026",
    description: "A one-page worksheet to compare two offers and estimate what you keep after costs.",
  },
  buyerBrief: {
    url: "/miami-buyer-brief-q3-2026.pdf",
    title: "Miami Buyer Brief Q3 2026",
    description: "Eight South Florida markets with sourced prices, questions for your lender, the FIRPTA withholding rule, and the steps from accepted offer to recorded deed.",
  },
  spainActivation: {
    url: "/spain-mls-activation-methodology-brief.pdf",
    title: "Activating Spanish Inventory Through South Florida",
    description: "The professional framework for selected Spanish-owned property to pursue South Florida buyer-agent activation through Carlos Uzcategui, REALTOR® (Florida License SL705771), and United Realty Group.",
  },
};

// Where past clients are routed to leave a public review (Fix 17 funnel).
// Realtor.com is Carlos's verified agent profile (direct review link).
// GOOGLE: direct review link for his Weston Google Business Profile
// ("Carlos Uzcategui PA", 15951 SW 41st St #700, Weston). Place ID confirmed
// 2026-12-19 from the Maps listing's name, address and phone.
export const GOOGLE_PLACE_ID = "ChIJaxwCx48L2YgRplh6Ei49z30";
export const REVIEW_PROFILES = {
  realtor: "https://www.realtor.com/realestateagents/56b2bc997e54f7010020ea51",
  google: `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`,
};

export const NAVIGATION = [
  { name: "Sellers",      href: "/sell" },
  { name: "Home Value",   href: "/home-value" },
  { name: "Buyers",       href: "/buy" },
  { name: "Agents",       href: "/agents" },
  { name: "Global Desk",  href: "/global-desk" },
  { name: "Journal",      href: "/journal" },
  { name: "Contact",      href: "/contact" },
];

// Verified figures only. Single source of truth is src/data/figures.json
// (with per-figure sources/citations); these mirror it for legacy imports.
// Do NOT add any time-based promise (Day 1, 24 hours, same-day, instant).
// Do NOT add unverifiable brokerage superlatives ("#1 Florida", "Most Closed Homes",
// "leading transactional brokerage"): no independent authority supports them and they
// create Fla. Admin. Code R. 61J2-10.025(1) deceptive-advertising exposure.
// The one allowed form is the dated, sourced ranking in figures.json (urgTransactionRank,
// urgBrowardVolumeRank): always with its years and source, and about the brokerage only.
export const ASSOCIATION_STATS = {
  memberCount: 93000,
  mlsRank: "third-largest MLS in the United States",
  globalWebsites: 200,
  globalWebsitesAlt: 200,
  languages: 19,
  internationalAgreements: 437,
  countries: 75,
  usMls: 260,
  mlsDataExchanges: 11,
  // Defensible, attributed URG description — no unverifiable ranking.
  urgScale: `3,500+ agents · ${URG_PUBLIC_OFFICE_NETWORK_LABEL}`,
  urgAgents: "3,500+",
  urgOfficeNetwork: URG_PUBLIC_OFFICE_NETWORK_LABEL,
  associationName: "Miami and South Florida REALTORS®"
};

// NEO (New Estate Only) — Carlos's official embed (newestateonly.com).
// Public embed key from the NEO dashboard; the loader injects content into #NEOiframe.
export const NEO = {
  loader: "https://assets.newestateonly.com/iframe-loader/load.js",
  key: "69a57c73d098c3620b75ec83",
};


// Source references — single source of truth for citation language used site-wide.
// Do not add a percentage to NAR_BUYER_AGENT unless the exact figure is verified
// against the current NAR Profile of Home Buyers and Sellers report.
export const SOURCES = {
  nar: "National Association of REALTORS® Profile of Home Buyers and Sellers",
  miamiRealtors: "Miami and South Florida REALTORS®",
  buyerAgentStatement:
    "According to NAR buyer/seller profile data, the overwhelming majority of U.S. buyers purchase through a real estate agent or broker.",
  buyerAgentThesis:
    "Buyer demand is often created online, but transactions are executed through professional relationships.",
};

// Reusable messaging blocks for the buyer-agent distribution thesis.
// Used in SellerProcess, AgentsPage, SpainDeskPage.
export const MESSAGING = {
  distributionPrinciple:
    "The internet creates visibility. Agent networks create movement.",
  listingIsIncomplete:
    "A listing is not fully marketed until buyer agents know how to present it.",
  networkIsThesis:
    "The agent network is not a side channel. It is the transaction channel.",
  buyerAgentMessenger:
    "The buyer's agent is often the messenger, interpreter, and confidence builder between your property and the buyer's decision.",
  spainCooperation:
    "In Spain, where there is no single MLS-style cooperation system comparable to South Florida, professional relationships matter even more. My cross-border role is to help structure cooperation between international buyer demand and serious local agencies — with clarity before introductions and transparency throughout.",
};

export const URG_CITIES = [
  { city: "Weston", region: "Broward County" },
  { city: "Plantation", region: "Broward County" },
  { city: "Coral Springs", region: "Broward County" },
  { city: "Pembroke Pines", region: "Broward County" },
  { city: "Miramar", region: "Broward County" },
  { city: "Hollywood", region: "Broward County" },
  { city: "Hallandale Beach", region: "Broward County" },
  { city: "Fort Lauderdale", region: "Broward County" },
  { city: "Sunrise", region: "Broward County" },
  { city: "Parkland", region: "Broward County" },
  { city: "Deerfield Beach", region: "Broward County" },
  { city: "Pompano Beach", region: "Broward County" },
  { city: "Davie", region: "Broward County" },
  { city: "Cooper City", region: "Broward County" },
  { city: "Tamarac", region: "Broward County" },
  { city: "Coconut Creek", region: "Broward County" },
  { city: "Margate", region: "Broward County" },
  { city: "Lauderhill", region: "Broward County" },
  { city: "Lighthouse Point", region: "Broward County" },
  { city: "Dania Beach", region: "Broward County" },
  { city: "Oakland Park", region: "Broward County" },
  { city: "North Lauderdale", region: "Broward County" },
  { city: "Boca Raton", region: "Palm Beach County" },
  { city: "Delray Beach", region: "Palm Beach County" },
  { city: "West Palm Beach", region: "Palm Beach County" },
  { city: "Boynton Beach", region: "Palm Beach County" },
  { city: "Wellington", region: "Palm Beach County" },
  { city: "Jupiter", region: "Palm Beach County" },
  { city: "Palm Beach Gardens", region: "Palm Beach County" },
  { city: "Royal Palm Beach", region: "Palm Beach County" },
  { city: "Lake Worth Beach", region: "Palm Beach County" },
  { city: "Greenacres", region: "Palm Beach County" },
  { city: "Riviera Beach", region: "Palm Beach County" },
  { city: "Miami", region: "Miami-Dade County" },
  { city: "Coral Gables", region: "Miami-Dade County" },
  { city: "Aventura", region: "Miami-Dade County" },
  { city: "Kendall", region: "Miami-Dade County" },
  { city: "Miami Beach", region: "Miami-Dade County" },
  { city: "Sunny Isles Beach", region: "Miami-Dade County" },
  { city: "Bal Harbour", region: "Miami-Dade County" },
  { city: "Key Biscayne", region: "Miami-Dade County" },
  { city: "Miami Lakes", region: "Miami-Dade County" },
  { city: "Doral", region: "Miami-Dade County" },
  { city: "Hialeah", region: "Miami-Dade County" },
  { city: "Hialeah Gardens", region: "Miami-Dade County" },
  { city: "North Miami", region: "Miami-Dade County" },
  { city: "North Miami Beach", region: "Miami-Dade County" },
  { city: "Miami Gardens", region: "Miami-Dade County" },
  { city: "Pinecrest", region: "Miami-Dade County" },
  { city: "Palmetto Bay", region: "Miami-Dade County" },
  { city: "Cutler Bay", region: "Miami-Dade County" },
  { city: "Homestead", region: "Miami-Dade County" },
];

