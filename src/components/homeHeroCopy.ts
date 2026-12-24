/**
 * Homepage hero, proof line and "9 of 10" copy, English and Spanish.
 * Approved by Carlos 2026-12-22. Figures come from figures.json; the
 * superlative carries its source in `why.source`, shown on the page.
 */
import figures from "../data/figures.json";

export type HomeLang = "en" | "es";
export type HeroMode = "sell" | "buy" | "international";

interface ModeCopy {
  label: string;
  title: string;
  /** The closing words of `title`, set in gold. */
  accent: string;
  summary: string;
  /** Empty when the mode has no field, only a button. */
  field: string;
  button: string;
  note: string;
}

export interface HomeCopy {
  modesLabel: string;
  modes: Record<HeroMode, ModeCopy>;
  licence: string;
  /** Shown in the hero whenever the association ranking is in the headline. */
  ranking: string;
  imageNote: string;
  whatsapp: string;
  addressError: string;
  searchHref: string;
  globalHref: string;
  proofLabel: string;
  proof: { value: string; label: string }[];
  proofSource: string;
  why: {
    figure: string; title: string; body: string; plan: string; source: string;
    credentialsTitle: string; credentials: { name: string; short: string; about: string }[];
    officesTitle: string; offices: string[]; photo: string;
    standingTitle: string; standing: { value: string; label: string }[]; standingSource: string;
  };
}

export const HERO_MODES: HeroMode[] = ["sell", "buy", "international"];

/** Background clip per mode (public/images/hero, public/videos/hero). */
export const HERO_SCENE = { sell: "home-dusk", buy: "markets", international: "global" } as const;

export const HOME_COPY: Record<HomeLang, HomeCopy> = {
  en: {
    modesLabel: "What would you like to do?",
    modes: {
      sell: {
        label: "Sell",
        title: "Sell with the reach of the world’s largest local REALTOR® association.",
        accent: "the world’s largest local REALTOR® association.",
        summary: `Carlos is a member of Miami and South Florida REALTORS®, with ${figures.yearsLicensed.value} years of experience connecting properties to the Florida agents who represent buyers.`,
        field: "Your property address",
        button: "Plan my sale",
        note: "No commitment to list. Carlos replies personally.",
      },
      buy: {
        label: "Buy",
        title: "Find the right home in South Florida.",
        accent: "in South Florida.",
        summary: "Search active homes in Miami-Dade, Broward and Palm Beach from the Miami MLS.",
        field: "City, neighborhood or ZIP",
        button: "Search homes",
        note: "Live MLS data, with the listing brokerage shown on every home.",
      },
      international: {
        label: "International",
        title: "Connect Spain and South Florida.",
        accent: "Spain and South Florida.",
        summary: "A bilingual desk for agencies, developers and Florida agents working across both markets.",
        field: "",
        button: "See how it works",
        note: "Carlos is licensed in Florida. Local professionals lead in each country.",
      },
    },
    ranking: "Association ranking per its April 2026 merger announcement.",
    licence: "Florida licensed real estate sales associate SL705771, United Realty Group",
    imageNote: "Illustrative image. Not a listing.",
    whatsapp: "WhatsApp Carlos",
    addressError: "Please enter your South Florida property address.",
    searchHref: "/listings",
    globalHref: "/global-desk",
    proofLabel: "United Realty Group and Carlos Uzcategui",
    proof: [
      { value: figures.urgAgents.value, label: "United Realty Group agents" },
      { value: figures.urgOfficeNetwork.value, label: "Florida office locations" },
      { value: `${figures.yearsLicensed.value} years`, label: "Carlos Uzcategui, licensed since 2001" },
    ],
    proofSource: "Sources: United Realty Group; Florida DBPR.",
    why: {
      figure: "9 of 10",
      title: "Your buyer will probably come with an agent.",
      body: "Carlos has seen it across 25 years of South Florida listings: buyers arrive with their own agent. National research agrees. Nearly 9 of 10 U.S. buyers purchase through an agent or broker.",
      plan: "So your sale plan starts with those agents: how your home is presented, priced and introduced to them.",
      credentialsTitle: "Trained for your kind of sale",
      credentials: [
        { short: "SRS", name: "Seller Representative Specialist", about: "Representing home sellers" },
        { short: "CLHMS", name: "Certified Luxury Home Marketing Specialist", about: "Marketing luxury homes" },
        { short: "SFR", name: "Short Sales and Foreclosure Resource", about: "Short sales and foreclosures" },
      ],
      standingTitle: "The brokerage behind your sale",
      standing: [
        { value: figures.urgTransactionRank.value, label: "for most transactions every year from 2016 to 2022, and first in 2019 and 2020" },
        { value: figures.urgBrowardVolumeRank.value, label: "in Broward County by closed sales volume, August 2017 to July 2018" },
        { value: figures.urgFounded.value, label: "the year United Realty Group began. It is still family owned" },
      ],
      standingSource: "Sources: United Realty Group, “Most Transactions” table on urgfl.com; The Real Deal, September 2018, from MLS data. Rankings describe the brokerage, not Carlos or the result of any sale.",
      officesTitle: `${figures.urgOfficeNetwork.value} Florida office locations`,
      offices: ["Weston", "Aventura", "Fort Lauderdale", "Boca Raton"],
      photo: "United Realty Group headquarters, Plantation, Florida",
      source: "Source: NAR 2025 Profile of Home Buyers and Sellers. Largest local REALTOR® association per its April 2026 merger announcement. Network reach does not guarantee a price or a sale.",
    },
  },
  es: {
    modesLabel: "¿Qué desea hacer?",
    modes: {
      sell: {
        label: "Vender",
        title: "Venda con el alcance de la mayor asociación local de REALTORS® del mundo.",
        accent: "la mayor asociación local de REALTORS® del mundo.",
        summary: `Carlos es miembro de Miami and South Florida REALTORS®, con ${figures.yearsLicensed.value} años de experiencia conectando propiedades con los agentes de Florida que representan a compradores.`,
        field: "Dirección de su propiedad",
        button: "Planificar mi venta",
        note: "Sin compromiso de listar. Carlos responde personalmente.",
      },
      buy: {
        label: "Comprar",
        title: "Encuentre su casa en el sur de Florida.",
        accent: "en el sur de Florida.",
        summary: "Busque propiedades activas en Miami-Dade, Broward y Palm Beach desde el Miami MLS.",
        field: "Ciudad, zona o código postal",
        button: "Buscar propiedades",
        note: "Datos en vivo del MLS, con la correduría de cada propiedad.",
      },
      international: {
        label: "Internacional",
        title: "España y el sur de Florida, conectados.",
        accent: "conectados.",
        summary: "Una mesa bilingüe para agencias, promotores y agentes de Florida que trabajan en ambos mercados.",
        field: "",
        button: "Ver cómo funciona",
        note: "Carlos tiene licencia en Florida. En cada país dirigen los profesionales locales.",
      },
    },
    ranking: "Clasificación de la asociación según su anuncio de fusión de abril de 2026.",
    licence: "Agente asociado con licencia de Florida SL705771, United Realty Group",
    imageNote: "Imagen ilustrativa. No es una propiedad en venta.",
    whatsapp: "WhatsApp con Carlos",
    addressError: "Escriba la dirección de su propiedad en el sur de Florida.",
    searchHref: "/es/propiedades",
    globalHref: "/es/spain-desk",
    proofLabel: "United Realty Group y Carlos Uzcategui",
    proof: [
      { value: figures.urgAgents.value.replace(",", "."), label: "agentes de United Realty Group" },
      { value: figures.urgOfficeNetwork.value, label: "ubicaciones de oficinas en Florida" },
      { value: `${figures.yearsLicensed.value} años`, label: "Carlos Uzcategui, con licencia desde 2001" },
    ],
    proofSource: "Fuentes: United Realty Group; Florida DBPR.",
    why: {
      figure: "9 de 10",
      title: "Su comprador probablemente llegará con un agente.",
      body: "Carlos lo ha visto en 25 años de propiedades en venta en el sur de Florida: el comprador llega con su propio agente. Los datos nacionales coinciden. Casi 9 de cada 10 compradores en EE. UU. compran a través de un agente.",
      plan: "Por eso su plan de venta empieza por esos agentes: cómo se presenta su propiedad, a qué precio y cómo la conocen.",
      credentialsTitle: "Formación para su tipo de venta",
      credentials: [
        { short: "SRS", name: "Seller Representative Specialist", about: "Representación de vendedores" },
        { short: "CLHMS", name: "Certified Luxury Home Marketing Specialist", about: "Marketing de propiedades de lujo" },
        { short: "SFR", name: "Short Sales and Foreclosure Resource", about: "Ventas cortas y ejecuciones hipotecarias" },
      ],
      standingTitle: "La firma que respalda su venta",
      standing: [
        { value: figures.urgTransactionRank.value, label: "en número de transacciones cada año de 2016 a 2022, y primera en 2019 y 2020" },
        { value: "2.ª", label: "en el condado de Broward por volumen de ventas cerradas, de agosto de 2017 a julio de 2018" },
        { value: figures.urgFounded.value, label: "año en que comenzó United Realty Group. Sigue siendo una empresa familiar" },
      ],
      standingSource: "Fuentes: United Realty Group, tabla “Most Transactions” en urgfl.com; The Real Deal, septiembre de 2018, con datos del MLS. Las clasificaciones describen a la firma, no a Carlos ni el resultado de una venta.",
      officesTitle: `${figures.urgOfficeNetwork.value} ubicaciones de oficinas en Florida`,
      offices: ["Weston", "Aventura", "Fort Lauderdale", "Boca Raton"],
      photo: "Sede de United Realty Group, Plantation, Florida",
      source: "Fuente: NAR 2025 Profile of Home Buyers and Sellers. Mayor asociación local de REALTORS® según su anuncio de fusión de abril de 2026. El alcance de la red no garantiza un precio ni una venta.",
    },
  },
};
