import { ArrowRight, BookOpenCheck, FileSignature, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT } from "../constants";
import { fig } from "../data/figures";

// The three ways an owner or agency works with the Miami Global Desk.
// Shared by the Cooperation Register page and the Global Desk page so the
// routes read the same wherever they appear.
type Lang = "en" | "es";

export const COOPERATION_REGISTER_PATH = { en: "/global-desk/cooperation-register", es: "/es/registro-cooperacion" } as const;

const COPY = {
  en: {
    eyebrow: "Three Ways to Work with the Miami Global Desk",
    h2: "Start free. Commit when it suits the property.",
    routes: [
      {
        icon: BookOpenCheck,
        tag: "Free",
        title: "Global Real Estate Agent Cooperation Registry",
        who: "For properties anywhere seeking Florida buyer agents",
        body: "Register a property abroad and the fee you offer the Florida brokerage that brings the buyer. It enters a private cooperation database the Miami Global Desk uses to match Florida agents and their buyers. No call, no payment, no agreement to sign. Registration alone does not include an MLS listing, landing page or outreach.",
        facts: [],
        cta: "Register a property free",
      },
      {
        icon: FileSignature,
        tag: "No upfront fees",
        title: "Exclusive right of sale",
        who: "Owners ready to commit",
        body: "Nothing to pay up front: the commission is due only when the property sells. Minimum term of six months, or twelve months for rural estates, farms and ranches. Florida properties are listed directly with Carlos Uzcategui through United Realty Group. For properties outside the United States, the exclusive is held together with a licensed local agency in our affiliated network, which serves the owner on the ground while the Miami Global Desk presents the property to Florida agents and buyers; the two share the commission. The property is marketed in full as an exclusive on both sides.",
        facts: [],
        cta: "Discuss an exclusive",
      },
      {
        icon: Megaphone,
        tag: "Paid access",
        title: "Paid access to the Miami MLS Realtor network",
        who: "Agencies and owners without an exclusive",
        body: "List eligible properties on the Miami MLS through United Realty Group, in front of the agents of Miami and South Florida REALTORS®, with an AI landing page per property that presents it to Florida agents and follows up with those who bring a buyer. Minimum three listings for three months, renewable monthly for up to a year. Pricing is sent with your registration confirmation.",
        facts: [
          `${fig("members")} association members`,
          "$69B in total real estate volume sold by association members in 2025",
          `${fig("internationalAgreements")} international agreements with associations abroad`,
          `${fig("usMls")} U.S. MLSs through RPR and ${fig("mlsDataExchanges")} MLS data exchanges`,
          `${fig("globalWebsites")} global portals in ${fig("languages")} languages`,
        ],
        cta: "Ask about paid access",
      },
    ],
    note: "Association figures: Miami and South Florida REALTORS® (April 2026 merger announcement, Global Council, International Referral Network) and Realtors Property Resource. MLS placement and syndication are subject to property, brokerage, platform, legal, and compliance review. No route guarantees exposure, a buyer or a sale.",
  },
  es: {
    eyebrow: "Tres Formas de Trabajar con el Miami Global Desk",
    h2: "Empiece gratis. Comprométase cuando convenga al inmueble.",
    routes: [
      {
        icon: BookOpenCheck,
        tag: "Gratuito",
        title: "Registro Global de Cooperación entre Agentes Inmobiliarios",
        who: "Para inmuebles de cualquier país que buscan agentes compradores de Florida",
        body: "Registre un inmueble y los honorarios que ofrece a la agencia de Florida que aporte el comprador. Entra en una base de datos privada de cooperación que el Miami Global Desk usa para relacionar agentes de Florida y sus compradores. Sin llamadas, sin pagos y sin contrato que firmar. El registro por sí solo no incluye alta en el MLS, página de aterrizaje ni campaña de prospección.",
        facts: [],
        cta: "Registrar un inmueble gratis",
      },
      {
        icon: FileSignature,
        tag: "Sin costes iniciales",
        title: "Exclusiva de venta",
        who: "Propietarios dispuestos a comprometerse",
        body: "Nada que pagar por adelantado: la comisión se cobra solo cuando el inmueble se vende. Plazo mínimo de seis meses, o doce meses para fincas rústicas, explotaciones agrarias y ranchos. Los inmuebles en Florida se comercializan directamente con Carlos Uzcategui a través de United Realty Group. Para inmuebles fuera de Estados Unidos, la exclusiva se comparte con una agencia local con licencia de nuestra red afiliada, que atiende al propietario sobre el terreno mientras el Miami Global Desk presenta el inmueble a agentes y compradores de Florida; ambas comparten la comisión. El inmueble se comercializa por completo como exclusiva en ambos mercados.",
        facts: [],
        cta: "Hablar de una exclusiva",
      },
      {
        icon: Megaphone,
        tag: "Acceso de pago",
        title: "Acceso de pago a la red de REALTORS® del MLS de Miami",
        who: "Agencias y propietarios sin exclusiva",
        body: "Alta de los inmuebles elegibles en el MLS de Miami a través de United Realty Group, ante los agentes de Miami and South Florida REALTORS®, con una página de aterrizaje con IA por inmueble que lo presenta a agentes de Florida y hace seguimiento con quienes aportan un comprador. Mínimo tres inmuebles durante tres meses, renovable mes a mes hasta un año. Las tarifas se envían con la confirmación del registro.",
        facts: [
          `${fig("members").replace(",", ".")} miembros de la asociación`,
          "69.000 millones de dólares en volumen inmobiliario vendido por los miembros de la asociación en 2025",
          `Más de 437 acuerdos internacionales con asociaciones en el extranjero`,
          `Más de 260 MLS de EE. UU. a través de RPR y ${fig("mlsDataExchanges")} intercambios de datos MLS`,
          `Más de 200 portales internacionales en ${fig("languages")} idiomas`,
        ],
        cta: "Consultar el acceso de pago",
      },
    ],
    note: "Cifras de la asociación: Miami and South Florida REALTORS® (anuncio de fusión de abril de 2026, Global Council, International Referral Network) y Realtors Property Resource. El alta en el MLS y la sindicación están sujetas a revisión del inmueble, de la correduría, de la plataforma, legal y de cumplimiento. Ninguna vía garantiza exposición, comprador ni venta.",
  },
};

export function CooperationRoutes({ lang, registerHref }: { lang: Lang; registerHref?: string }) {
  const t = COPY[lang];
  const register = registerHref ?? COOPERATION_REGISTER_PATH[lang];
  const ctaClass =
    "group mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink transition-colors hover:text-navy-deep";

  return (
    <section id="routes" className="bg-ivory py-14 md:py-20 px-6">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{t.eyebrow}</p>
        <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-deep md:text-4xl">{t.h2}</h2>
        <div className="mt-10 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
          {t.routes.map(({ icon: Icon, ...r }, i) => (
            <div key={r.title} className="flex flex-col bg-white p-7">
              <div className="flex items-center justify-between">
                <Icon size={20} className="text-gold" />
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{r.tag}</span>
              </div>
              <h3 className="mt-4 font-serif text-xl text-navy-deep">{r.title}</h3>
              <p className="mt-1 font-sans text-xs uppercase tracking-[0.08em] text-ink-primary/50">{r.who}</p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink-primary/65">{r.body}</p>
              {r.facts.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4">
                  {r.facts.map(f => (
                    <li key={f} className="flex gap-2 font-sans text-sm leading-snug text-navy-deep">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex-1" />
              {i === 0 ? (
                register.startsWith("#") ? (
                  <a href={register} className={ctaClass}>
                    {r.cta} <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </a>
                ) : (
                  <Link to={register} className={ctaClass}>
                    {r.cta} <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                )
              ) : i === 1 ? (
                <a href={CONTACT.whatsappBrokerSpain} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                  {r.cta} <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </a>
              ) : (
                <Link to="/global-desk#listing-request" className={ctaClass}>
                  {r.cta} <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 font-sans text-xs leading-relaxed text-ink-primary/55">{t.note}</p>
      </div>
    </section>
  );
}
