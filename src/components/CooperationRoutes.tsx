import { ArrowRight, BookOpenCheck, FileSignature, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT } from "../constants";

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
        title: "Global Cooperation Register",
        who: "Owners, agents and agencies anywhere",
        body: "Record a property and the fee you offer a Florida buyer's brokerage. It enters a private cooperation database used to match Florida agents and buyers. No call, no payment, no agreement to sign. No MLS entry, landing page or outreach.",
        cta: "Register a property",
      },
      {
        icon: FileSignature,
        tag: "No upfront fee",
        title: "Exclusive right of sale",
        who: "Owners ready to commit",
        body: "A minimum six-month exclusive, twelve months for rural estates and ranches. In Florida it is signed directly with Carlos Uzcategui. Outside the United States it is signed together with an affiliated local agency, which serves the client alongside the Miami Global Desk and shares the commission. Full marketing as an exclusive.",
        cta: "Discuss an exclusive",
      },
      {
        icon: Megaphone,
        tag: "Three-month plan",
        title: "Miami MLS three-month plan",
        who: "Agencies and owners without an exclusive",
        body: "A minimum of three listings for three months, renewable monthly for up to a year. Plan pricing is sent with your registration confirmation. Miami MLS placement through United Realty Group where the property is eligible, plus an AI landing page per property that presents it to Florida agents and follows up with those who bring a buyer.",
        cta: "Ask about the plan",
      },
    ],
    note: "MLS placement and syndication are subject to property, brokerage, platform, legal, and compliance review. No route guarantees exposure, a buyer or a sale.",
  },
  es: {
    eyebrow: "Tres Formas de Trabajar con el Miami Global Desk",
    h2: "Empiece gratis. Comprométase cuando convenga al inmueble.",
    routes: [
      {
        icon: BookOpenCheck,
        tag: "Gratuito",
        title: "Registro Global de Cooperación",
        who: "Propietarios, agentes y agencias de cualquier país",
        body: "Registre un inmueble y los honorarios que ofrece a la agencia del comprador de Florida. Entra en una base de datos privada de cooperación que se usa para relacionar agentes y compradores de Florida. Sin llamadas, sin pagos y sin contrato que firmar. Sin alta en el MLS, sin página de aterrizaje y sin campaña de prospección.",
        cta: "Registrar un inmueble",
      },
      {
        icon: FileSignature,
        tag: "Sin coste inicial",
        title: "Exclusiva de venta",
        who: "Propietarios dispuestos a comprometerse",
        body: "Exclusiva mínima de seis meses, doce meses para fincas rústicas y ranchos. En Florida se firma directamente con Carlos Uzcategui. Fuera de Estados Unidos se firma junto con una agencia local afiliada, que atiende al cliente junto al Miami Global Desk y comparte la comisión. Comercialización completa como exclusiva.",
        cta: "Hablar de una exclusiva",
      },
      {
        icon: Megaphone,
        tag: "Plan de tres meses",
        title: "Plan MLS de Miami de tres meses",
        who: "Agencias y propietarios sin exclusiva",
        body: "Un mínimo de tres inmuebles durante tres meses, renovable mes a mes hasta un año. Las tarifas del plan se envían con la confirmación del registro. Alta en el MLS de Miami a través de United Realty Group cuando el inmueble es elegible, y una página de aterrizaje con IA por inmueble que lo presenta a agentes de Florida y hace seguimiento con quienes aportan un comprador.",
        cta: "Consultar el plan",
      },
    ],
    note: "El alta en el MLS y la sindicación están sujetas a revisión del inmueble, de la correduría, de la plataforma, legal y de cumplimiento. Ninguna vía garantiza exposición, comprador ni venta.",
  },
} as const;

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
              <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-ink-primary/65">{r.body}</p>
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
