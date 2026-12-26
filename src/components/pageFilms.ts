import type { CONTACT } from "../constants";

/**
 * One narrated explainer per main page, finished December 24, 2026. Each exists in a wide cut
 * and a tall cut for phones. The transcript is the narration, word for word.
 */
export type PageFilmId = "home" | "sellers" | "buyers" | "agents" | "globalDeskEn" | "globalDeskEs";

export interface PageFilm {
  lang: "en" | "es";
  wide: string;
  tall: string;
  poster: string;
  posterTall: string;
  captions: { en: string; es: string };
  seconds: number;
  title: string;
  line: string;
  /** The one word a viewer sends on WhatsApp, and what to send with it. */
  word: string;
  contact: keyof typeof CONTACT;
  sendWith: string;
  note: string;
  transcript: string[];
}

export const PAGE_FILMS: Record<PageFilmId, PageFilm> = {
  home: {
    lang: "en",
    wide: "/videos/explainer-home-wide-v1.mp4",
    tall: "/videos/explainer-home-tall-v1.mp4",
    poster: "/images/explainer-home-wide-v1.webp",
    posterTall: "/images/explainer-home-tall-v1.webp",
    captions: { en: "/videos/explainer-home-en.vtt", es: "/videos/explainer-home-es.vtt" },
    seconds: 49,
    title: "Who will actually do the work?",
    line: "Selling or buying is not one job. See the four that matter and who handles them for you.",
    word: "HOME",
    contact: "whatsappHome",
    sendWith: "Add your neighborhood.",
    note: "This is not a solicitation if your home is already listed or you already work with an agent. Sources: United Realty Group; Florida DBPR.",
    transcript: [
      "Before you sell or buy a home, ask one question. Who will actually do the work?",
      "Because it is not one job. Someone has to check the price, reach the right agents, read the offers, and watch every date until closing.",
      "Miss one of those, and it can cost you money, or the home you wanted.",
      "Carlos Uzcategui does that work with you, in English or Spanish, from the first call to the closing.",
      "He starts with what has sold near you, so you can see the numbers before you decide anything.",
      "He has been licensed in Florida for 25 years. Behind him is United Realty Group, with more than 3,500 agents.",
      "Selling or buying, send the word HOME on WhatsApp, with your neighborhood. Carlos replies personally.",
    ],
  },
  sellers: {
    lang: "en",
    wide: "/videos/explainer-sellers-wide-v1.mp4",
    tall: "/videos/explainer-sellers-tall-v1.mp4",
    poster: "/images/explainer-sellers-wide-v1.webp",
    posterTall: "/images/explainer-sellers-tall-v1.webp",
    captions: { en: "/videos/explainer-sellers-en.vtt", es: "/videos/explainer-sellers-es.vtt" },
    seconds: 59,
    title: "Which offer leaves you with more?",
    line: "The higher offer is not always the better one. One example, and four things to read in every offer.",
    word: "KEEP",
    contact: "whatsappKeep",
    sendWith: "Add your neighborhood.",
    note: "The offers are an example, before other costs. National figure: 88% of buyers purchased through an agent, NAR 2025 Profile of Home Buyers and Sellers. Not legal or tax advice. This is not a solicitation if your home is already listed. Sources: United Realty Group; Florida DBPR.",
    transcript: [
      "Two offers on your home. One is higher. Which one leaves you with more?",
      "It may not be the higher one.",
      "Here is an example. The first offer is $610,000, but the buyer wants a $20,000 credit. The second is $600,000, with no credit. The lower offer leaves the seller $10,000 ahead.",
      "So read four things in every offer: the price, the credits, the financing, and the closing date.",
      "But first, you need offers to compare. Nationally, nearly nine in ten buyers purchase through an agent. So your home has to reach the agents.",
      "Carlos Uzcategui puts your home in front of buyers' agents. Then he lays the offers side by side, by what you would keep.",
      "He has been licensed in Florida for 25 years, and works with United Realty Group.",
      "Send the word KEEP on WhatsApp, with your neighborhood, and Carlos will go through what a sale could leave you.",
    ],
  },
  buyers: {
    lang: "en",
    wide: "/videos/explainer-buyers-wide-v1.mp4",
    tall: "/videos/explainer-buyers-tall-v1.mp4",
    poster: "/images/explainer-buyers-wide-v1.webp",
    posterTall: "/images/explainer-buyers-tall-v1.webp",
    captions: { en: "/videos/explainer-buyers-en.vtt", es: "/videos/explainer-buyers-es.vtt" },
    seconds: 51,
    title: "The price fits. Does the monthly payment?",
    line: "Three costs to check before you make an offer: property tax, insurance and the association fee.",
    word: "COST",
    contact: "whatsappCost",
    sendWith: "Add the link to a home you like.",
    note: "Taxable value generally resets the January 1 after a change of ownership (Florida Statutes 193.155); exceptions apply. Not tax, insurance or lending advice. Confirm with the county property appraiser, your insurer and your lender. Sources: United Realty Group; Florida DBPR.",
    transcript: [
      "You found the home. The price fits. But does the monthly payment?",
      "Start with the property tax. What the owner pays today may not be what you will pay.",
      "In Florida, when a home changes hands, its taxable value is usually reset the next January 1. So your tax can be higher than theirs.",
      "Then add the insurance, and the association fee. Ask for those numbers before you make an offer, not after.",
      "Carlos Uzcategui goes through them with you, along with what similar homes have sold for.",
      "If the numbers work, you make your offer knowing why. If they don't, you keep looking.",
      "He has been licensed in Florida for 25 years, and works with United Realty Group.",
      "Send the word COST on WhatsApp, with the link to a home you like, and Carlos will go through it with you.",
    ],
  },
  agents: {
    lang: "en",
    wide: "/videos/explainer-agents-wide-v1.mp4",
    tall: "/videos/explainer-agents-tall-v1.mp4",
    poster: "/images/explainer-agents-wide-v1.webp",
    posterTall: "/images/explainer-agents-tall-v1.webp",
    captions: { en: "/videos/explainer-agents-en.vtt", es: "/videos/explainer-agents-es.vtt" },
    seconds: 49,
    title: "Refer a client and hear how it goes.",
    line: "Carlos replies to you first, and the referral agreement is signed before any introduction.",
    word: "REFER",
    contact: "whatsappRefer",
    sendWith: "Add the city and the timing. Please leave out your client’s name.",
    note: "For licensed real estate professionals. Referral terms are agreed in writing between the two brokerages. Sources: United Realty Group; Florida DBPR.",
    transcript: [
      "Your client is moving to South Florida. You are not licensed here. So what happens to the relationship?",
      "Hand over a phone number, and you may never hear how it went.",
      "With Carlos Uzcategui, it starts with you. He replies to you first, before anyone contacts your client.",
      "Then the terms go in writing. United Realty Group and your brokerage sign the referral agreement before the introduction.",
      "Carlos represents your client here, in English or Spanish. And you hear from him at each stage: the visits, the offer, the contract, and the closing.",
      "He has been licensed in Florida for 25 years. His brokerage has 19 office locations across the state.",
      "Send the word REFER on WhatsApp, with the city and the timing. Leave out your client's name. Carlos will reply to you first.",
    ],
  },
  globalDeskEn: {
    lang: "en",
    wide: "/videos/explainer-global-desk-en-wide-v1.mp4",
    tall: "/videos/explainer-global-desk-en-tall-v1.mp4",
    poster: "/images/explainer-global-desk-en-wide-v1.webp",
    posterTall: "/images/explainer-global-desk-en-tall-v1.webp",
    captions: { en: "/videos/explainer-global-desk-en-en.vtt", es: "/videos/explainer-global-desk-en-es.vtt" },
    seconds: 55,
    title: "Introduce your property to South Florida agents.",
    line: "You approve what is shared, with whom and on what terms. Your team keeps the mandate.",
    word: "GLOBAL",
    contact: "whatsappGlobal",
    sendWith: "Add the links to your properties.",
    note: "The 90-day campaign review is for three or more authorized sale properties. For one property, ask for a private review. MLS placement is subject to written authority, brokerage review and MLS approval. No buyer, price or date is guaranteed. Sources: United Realty Group; Florida DBPR.",
    transcript: [
      "Your next buyer may be in Miami. But their agent has never seen your property.",
      "And an agent cannot recommend a home they do not know.",
      "Miami Global Desk is how you introduce it. You send the property, with your written authority to offer it. Carlos Uzcategui reviews it in private.",
      "Then you approve the plan: what is shared, with whom, and on what terms.",
      "South Florida agents decide whether it suits a buyer they represent. If one is interested, the inquiry comes to your team.",
      "You keep the mandate, the client, the visits, and the negotiation.",
      "No one can promise you a buyer, a price, or a date. What you get is a clear plan, in writing.",
      "Carlos has been licensed in Florida for 25 years, and works with United Realty Group.",
      "Three or more properties for sale? Send the word GLOBAL on WhatsApp, with the links, and ask for a 90-day campaign review.",
    ],
  },
  globalDeskEs: {
    lang: "es",
    wide: "/videos/explainer-global-desk-es-wide-v1.mp4",
    tall: "/videos/explainer-global-desk-es-tall-v1.mp4",
    poster: "/images/explainer-global-desk-es-wide-v1.webp",
    posterTall: "/images/explainer-global-desk-es-tall-v1.webp",
    captions: { en: "/videos/explainer-global-desk-es-en.vtt", es: "/videos/explainer-global-desk-es-es.vtt" },
    seconds: 73,
    title: "Presente su inmueble a los agentes del sur de Florida.",
    line: "Usted aprueba qué se comparte, con quién y en qué condiciones. Su agencia conserva el encargo.",
    word: "GLOBAL",
    contact: "whatsappGlobalEs",
    sendWith: "Añada los enlaces de sus inmuebles.",
    note: "La revisión de campaña de 90 días es para tres o más inmuebles en venta con autorización. Para uno solo, pida una revisión privada. La presentación en el MLS está sujeta a autorización escrita, revisión de la agencia y aprobación del MLS. No se garantiza comprador, precio ni fecha. Fuentes: United Realty Group; Florida DBPR.",
    transcript: [
      "Su próximo comprador puede estar en Miami. Pero el agente de ese comprador no conoce su inmueble.",
      "Y un agente no puede recomendar una vivienda que no conoce.",
      "Para eso existe Miami Global Desk. Usted envía el inmueble, con su autorización escrita para ofrecerlo. Carlos Uzcategui lo revisa en privado.",
      "Después, usted aprueba el plan: qué se comparte, con quién y en qué condiciones.",
      "Los agentes del sur de Florida deciden si conviene a un comprador que representan. Si a uno le interesa, la consulta llega a su equipo.",
      "Su agencia conserva el encargo, el cliente, las visitas y la negociación.",
      "Nadie puede prometerle un comprador, un precio ni una fecha. Lo que recibe es un plan claro, por escrito.",
      "Carlos tiene licencia en Florida desde hace 25 años y trabaja con United Realty Group.",
      "¿Tiene tres o más inmuebles en venta? Envíe la palabra GLOBAL por WhatsApp, con los enlaces, y pida la revisión de campaña de 90 días.",
    ],
  },
};
