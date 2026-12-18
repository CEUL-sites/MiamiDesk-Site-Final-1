import { ArrowRight, BadgeCheck, Building2, Landmark, Lock, Scale, ShieldCheck } from "lucide-react";
import { CONTACT } from "../constants";
import { UrgLogo } from "./UrgLogo";

/**
 * Global Desk → Spain Partner Portal.
 *
 * A compact gateway, not a showcase. The residences, IDX selector, deal-flow
 * pipeline and advisory pillars live on the GILMAR landing page (/gilmar-spain);
 * this block only establishes the partner and sends the visitor there.
 *
 * The portal is multi-partner by design. GILMAR is the founding partner. The
 * open slots deliberately name no other company: compliance rule 8 bars naming
 * a Spanish agency without a signed cooperation agreement on file. Add a
 * partner here only once that agreement exists.
 *
 * Compensation gating: no rate, percentage or amount appears here, and the
 * "buyers" variant carries no agent-compensation language at all.
 */

type Lang = "en" | "es";
export type SpainPartnerPortalVariant = "global-desk" | "agents" | "buyers";

export const GILMAR_PORTAL_URL = "/gilmar-spain";

const GILMAR_STATS = [
  { value: "1983", en: "Founded", es: "Fundación" },
  { value: "36", en: "Teams", es: "Equipos" },
  { value: "10", en: "Languages", es: "Idiomas" },
  { value: "2,000+", en: "Spain properties", es: "Propiedades" },
] as const;

const GILMAR_SAFEGUARDS = [
  {
    icon: Scale,
    en: "Registry title and charge verification, contract review and notary coordination",
    es: "Verificación registral y de cargas, revisión de contratos y coordinación notarial",
  },
  {
    icon: Landmark,
    en: "Official valuations through THIRSA, homologated by the Bank of Spain",
    es: "Tasaciones oficiales a través de THIRSA, homologada por el Banco de España",
  },
  {
    icon: Building2,
    en: "In-house mortgage desk (Centro Hipotecario) for resident and international buyers",
    es: "Centro Hipotecario propio para compradores residentes e internacionales",
  },
  {
    icon: ShieldCheck,
    en: "Referral terms written per case and paid through United Realty Group to your brokerage",
    es: "Condiciones escritas por operación, abonadas vía United Realty Group a su brokerage",
  },
] as const;

const BUYER_SAFEGUARD = {
  icon: ShieldCheck,
  en: "Spanish notary closing with registry checks and after-sales coordination",
  es: "Cierre ante notario español con verificación registral y coordinación posventa",
} as const;

const PARTNER_SLOTS = [
  {
    en: ["New-development partners", "Spanish developers admitted by signed cooperation agreement."],
    es: ["Promotoras asociadas", "Promotoras españolas admitidas mediante acuerdo de cooperación firmado."],
  },
  {
    en: ["Regional agency partners", "Local agencies in markets outside the founding partner's coverage."],
    es: ["Agencias regionales asociadas", "Agencias locales en mercados fuera de la cobertura del socio fundador."],
  },
] as const;

export function SpainPartnerPortal({
  variant = "global-desk",
  lang = "en",
}: {
  variant?: SpainPartnerPortalVariant;
  lang?: Lang;
}) {
  const es = lang === "es";
  const forBuyers = variant === "buyers";
  const gilmarHref = es ? `${GILMAR_PORTAL_URL}?lang=es` : GILMAR_PORTAL_URL;
  const registerHref =
    variant === "agents"
      ? "#south-florida-referral"
      : variant === "buyers"
        ? (es ? "/gilmar-spain?lang=es#register-desk" : "/gilmar-spain#register-desk")
        : es
          ? "/es/agentes#referral-form"
          : "/agents#south-florida-referral";
  const safeguards = forBuyers
    ? [...GILMAR_SAFEGUARDS.slice(0, 3), BUYER_SAFEGUARD]
    : GILMAR_SAFEGUARDS;

  const intro = forBuyers
    ? es
      ? "Cada promotora y agencia del portal opera bajo un acuerdo de cooperación firmado con United Realty Group. Usted recibe ejecución local en España y un único punto de contacto, un sales associate con licencia de Florida, en inglés o en español."
      : "Every developer and agency in the portal works under a signed cooperation agreement with United Realty Group. You get local execution in Spain and one point of contact, a Florida-licensed sales associate, in English or Spanish."
    : es
      ? "Cada promotora y agencia del portal opera bajo un acuerdo de cooperación firmado con United Realty Group. Su comprador recibe ejecución local en España; su relación y su honorario quedan documentados antes de la primera presentación."
      : "Every developer and agency in the portal works under a signed cooperation agreement with United Realty Group. Your buyer gets local execution in Spain; your relationship and your fee are documented before the first introduction.";

  const registerLabel = forBuyers
    ? es ? "Enviar su búsqueda en España" : "Send your Spain search brief"
    : es ? "Registrar un cliente y recibir las condiciones" : "Register a client and receive the written terms";

  const disclosure = forBuyers
    ? es
      ? "Los socios del portal se incorporan solo tras un acuerdo de cooperación firmado y la aprobación de United Realty Group. Disponibilidad, precios e impuestos en España requieren confirmación escrita vigente. No se garantiza disponibilidad, precio ni resultado de compra. "
      : "Portal partners are added only after a signed cooperation agreement and United Realty Group approval. Spanish availability, pricing and taxes require current written confirmation. No availability, price or purchase outcome is guaranteed. "
    : es
      ? "Los socios del portal se incorporan solo tras un acuerdo de cooperación firmado y la aprobación de United Realty Group. Disponibilidad, precios e impuestos en España requieren confirmación escrita vigente. Las condiciones de cooperación se emiten por escrito tras el registro del cliente, se documentan fuera del MLS y no garantizan aceptación, venta ni pago. "
      : "Portal partners are added only after a signed cooperation agreement and United Realty Group approval. Spanish availability, pricing and taxes require current written confirmation. Cooperation terms are issued in writing after client registration, are documented outside the MLS, and do not guarantee acceptance, a sale or payment. ";

  return (
    <section
      id="gilmar-global-desk"
      aria-labelledby="spain-partner-portal-heading"
      className="relative scroll-mt-20 overflow-hidden border-y border-gold/25 bg-[#071526] py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Portal header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
            {es ? "PORTAL DE SOCIOS EN ESPAÑA · ESPAÑA ↔ FLORIDA" : "SPAIN PARTNER PORTAL · SPAIN ↔ FLORIDA"}
          </p>
          <h2
            id="spain-partner-portal-heading"
            className="mt-4 text-balance font-serif text-3xl leading-tight text-white md:text-5xl"
          >
            {es
              ? "España, a través de socios que responden por escrito."
              : "Spain, through partners who answer in writing."}
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-white/75 md:text-lg">
            {intro}
          </p>
          {!forBuyers && (
            <p className="mt-5 border-l-2 border-gold pl-4 font-sans text-sm leading-relaxed text-white/85 md:text-base">
              {es
                ? "Agentes del sur de Florida: refieran a sus clientes con destino a España a agencias y promotoras españolas establecidas. Conserven la relación. Todo honorario de referencia acordado se abona a través de su brokerage conforme a condiciones escritas."
                : "South Florida agents: refer Spain-bound clients to established Spanish agencies and developers. Keep the relationship. Any agreed referral fee is paid through your brokerage under written terms."}
            </p>
          )}
        </div>

        {/* Founding partner — GILMAR */}
        <article className="relative mt-10 overflow-hidden border border-gold/40 bg-navy-deep shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
          <img
            src="/images/gilmar/balcon-terrace.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            width="1159"
            height="820"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06111F] via-[#06111F]/92 to-[#06111F]/70" />

          <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 bg-gold px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep">
                  <BadgeCheck size={12} aria-hidden="true" />
                  {es ? "Socio fundador" : "Founding partner"}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/60">
                  Madrid · Costa del Sol · {es ? "Sevilla" : "Seville"} · {es ? "Canarias" : "Canary Islands"}
                </span>
              </div>

              {/* GILMAR's own white logo (published on gilmar.es for dark backgrounds). GILMAR leads; URG appears only as the compliance seal below. */}
              <img
                src="/images/gilmar/gilmar-logo-white.svg"
                alt="GILMAR"
                width="159"
                height="42"
                loading="lazy"
                className="mt-7 h-10 w-auto sm:h-12"
              />

              <h3 className="mt-6 font-serif text-2xl leading-snug text-white md:text-3xl">
                {es
                  ? "Cuatro décadas de práctica en España, con servicios jurídicos, hipotecarios y de tasación propios."
                  : "Four decades of practice in Spain, with legal, mortgage and valuation services in house."}
              </h3>

              <dl className="mt-6 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
                {GILMAR_STATS.map((stat) => (
                  <div key={stat.value} className="bg-[#071526]/90 px-4 py-3">
                    <dt className="sr-only">{es ? stat.es : stat.en}</dt>
                    <dd className="font-serif text-2xl font-semibold text-gold md:text-3xl">{stat.value}</dd>
                    <dd className="mt-0.5 font-mono text-xs uppercase tracking-[0.14em] text-white/60" aria-hidden="true">
                      {es ? stat.es : stat.en}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-white/60">
                {es ? "Fuente: información de GILMAR, revisada nov. 2026" : "Source: GILMAR information, reviewed Nov 2026"}
              </p>

              {/* Compliance seal — licensing disclosure, not URG marketing */}
              <div className="mt-6 flex items-center gap-4 border-t border-gold/25 pt-5">
                <UrgLogo inverted className="h-6 w-auto shrink-0 opacity-70" />
                <p className="font-sans text-xs leading-relaxed text-white/60">
                  {es
                    ? "Comisiones y acuerdos de referido a través de United Realty Group · Carlos Uzcategui, REALTOR®, Florida licensed real estate sales associate SL705771"
                    : "Commissions and referral arrangements through United Realty Group · Carlos Uzcategui, REALTOR®, Florida licensed real estate sales associate SL705771"}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <ul className="space-y-3.5">
                {safeguards.map(({ icon: Icon, en, es: esText }) => (
                  <li key={en} className="flex items-start gap-3 font-sans text-sm leading-relaxed text-white/80">
                    <Icon size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    <span>{es ? esText : en}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3">
                <a
                  href={gilmarHref}
                  className="inline-flex items-center justify-between gap-3 bg-gold px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep shadow-lg transition-colors hover:bg-gold-soft"
                >
                  {es ? "Ver residencias y catálogo GILMAR" : "View GILMAR residences & portfolio"}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <a
                  href={registerHref}
                  className="inline-flex items-center justify-between gap-3 border border-white/25 px-6 py-4 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:border-gold hover:text-gold"
                >
                  {registerLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Additional partner slots — no company named until an agreement is signed */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {PARTNER_SLOTS.map((slot) => {
            const [title, body] = es ? slot.es : slot.en;
            return (
              <div key={slot.en[0]} className="flex items-start gap-4 border border-dashed border-white/20 bg-white/[0.02] p-5">
                <Lock size={16} className="mt-1 shrink-0 text-gold/70" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
                    {es ? "Admisión por acuerdo escrito" : "Admitted by written agreement"}
                  </p>
                  <p className="mt-1.5 font-serif text-lg text-white">{title}</p>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-white/60">{body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {!forBuyers && (
          <a
            href={variant === "global-desk" ? "#listing-request" : "/global-desk#listing-request"}
            className="mt-4 flex flex-col gap-3 border border-gold/40 bg-gold/[0.06] p-5 transition-colors hover:border-gold sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.12em] text-gold">
                {es ? "Agencias y promotoras en España" : "Spanish agencies and developers"}
              </span>
              <span className="mt-1.5 block font-serif text-lg text-white">
                {es
                  ? "Solicite la incorporación al portal y la cooperación con agentes del sur de Florida."
                  : "Apply to join the portal and work with South Florida agents."}
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-gold">
              {es ? "Solicitar una conversación" : "Request a partner discussion"}
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          </a>
        )}

        <p className="mt-6 max-w-4xl font-sans text-xs leading-relaxed text-white/60">
          {disclosure}
          {CONTACT.licenseDisplay} · {CONTACT.brokerage}.
        </p>
      </div>
    </section>
  );
}
