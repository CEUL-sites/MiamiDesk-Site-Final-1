import { CONTACT, NAR_MEMBERSHIP_NOTICE, NAVIGATION, PUBLIC_COMPLIANCE, isSpainLineRoute, isSpanishLangRoute } from "../constants";
import { useLocation } from "react-router-dom";
import { AuroraBackground } from "./AuroraBackground";

type FooterLink = { name: string; href: string };

// Spanish footer navigation mirrors the Navbar's Spanish chrome: it links to
// the Spanish page where one exists and keeps the English target otherwise.
const NAVIGATION_ES: FooterLink[] = [
  { name: "Vender",      href: "/es/vender" },
  { name: "Valoración",  href: "/es/vender#informe" },
  { name: "Comprar",     href: "/es/comprar" },
  { name: "Agentes",     href: "/es/agentes" },
  { name: "Global Desk", href: "/es/spain-desk" },
  { name: "Journal",     href: "/journal" },
  { name: "Contacto",    href: "/es/contacto" },
];

// Submarket directory. `es` is set only where a Spanish city page exists.
type CityLink = { city: string; href: string; es?: string };
const SUBMARKETS: { headingEn: string; headingEs: string; cities: CityLink[] }[] = [
  {
    headingEn: "Miami-Dade Coastal & Urban",
    headingEs: "Miami-Dade: costa y centro urbano",
    cities: [
      { city: "Brickell", href: "/sell-brickell", es: "/es/vender-brickell" },
      { city: "Coral Gables", href: "/sell-coral-gables", es: "/es/vender-coral-gables" },
      { city: "Downtown Miami", href: "/sell-downtown-miami" },
      { city: "Aventura", href: "/sell-aventura", es: "/es/vender-aventura" },
    ],
  },
  {
    headingEn: "Miami-Dade Communities",
    headingEs: "Miami-Dade: comunidades",
    cities: [
      { city: "Miami", href: "/sell-miami", es: "/es/vender-miami" },
      { city: "Doral", href: "/sell-doral", es: "/es/vender-doral" },
      { city: "Kendall", href: "/sell-kendall", es: "/es/vender-kendall" },
      { city: "North Miami", href: "/sell-north-miami" },
      { city: "Hialeah", href: "/sell-hialeah", es: "/es/vender-hialeah" },
    ],
  },
  {
    headingEn: "Broward Prime Residential",
    headingEs: "Broward: zonas residenciales",
    cities: [
      { city: "Weston", href: "/sell-weston", es: "/es/vender-weston" },
      { city: "Fort Lauderdale", href: "/sell-fort-lauderdale", es: "/es/vender-fort-lauderdale" },
      { city: "Plantation", href: "/sell-plantation" },
      { city: "Sunrise", href: "/sell-sunrise" },
      { city: "Cooper City", href: "/sell-cooper-city" },
    ],
  },
  {
    headingEn: "Broward Coastal & Suburban",
    headingEs: "Broward: costa y áreas suburbanas",
    cities: [
      { city: "Pembroke Pines", href: "/sell-pembroke-pines", es: "/es/vender-pembroke-pines" },
      { city: "Miramar", href: "/sell-miramar" },
      { city: "Davie", href: "/sell-davie" },
      { city: "Coral Springs", href: "/sell-coral-springs" },
      { city: "Pompano Beach", href: "/sell-pompano-beach" },
      { city: "Hallandale Beach", href: "/sell-hallandale-beach" },
      { city: "Tamarac", href: "/sell-tamarac" },
      { city: "Lighthouse Point", href: "/sell-lighthouse-point" },
    ],
  },
  {
    headingEn: "Palm Beach County",
    headingEs: "Condado de Palm Beach",
    cities: [
      { city: "Boca Raton", href: "/sell-boca-raton" },
      { city: "Delray Beach", href: "/sell-delray-beach" },
      { city: "Boynton Beach", href: "/sell-boynton-beach" },
      { city: "Wellington", href: "/sell-wellington" },
      { city: "Royal Palm Beach", href: "/sell-royal-palm-beach" },
      { city: "Palm Beach Gardens", href: "/sell-palm-beach-gardens" },
    ],
  },
];

const COPY = {
  en: {
    trustYears: "25 Years Florida Licensed Real Estate Advisory",
    trustAssociation: "MIAMI & SOUTH FLORIDA REALTORS® · 93,000 ASSOCIATION MEMBERS",
    trustUrg: "United Realty Group · 3,500+ Agents · 19 Florida Office Locations",
    license: "REALTOR® · Florida License SL705771",
    bio: "Florida licensed since 2001. With United Realty Group, Carlos works with local teams in South Florida, Spain and Latin America.",
    equalHousing: "Equal Housing Opportunity",
    membership: "United Realty Group is a proud member of Miami and South Florida REALTORS® — the largest local Realtor® association in the U.S. (per its April 2026 merger announcement).",
    servicesHeading: "Advisory Services",
    marketData: "Market Data & MLS Freshness",
    reviews: "Client Reviews & Track Record",
    about: "About Carlos Uzcategui",
    directHeading: "Direct Advisory",
    directWhatsapp: "Direct / WhatsApp:",
    spainWhatsapp: "Spain WhatsApp:",
    inquiries: "Inquiries:",
    brokerageOffice: "Brokerage office:",
    linkedin: "LinkedIn Professional Profile →",
    youtube: "YouTube Market Briefs (@homespros) →",
    consultation: "Private Consultation Request →",
    bilateralHeading: "Bilateral Desk & Prime Markets",
    bilateralBody: "Professional South Florida distribution for eligible international properties, coordinated with licensed local teams in Spain and subject to property, brokerage and compliance review.",
    spainFramework: "Spain → Miami MLS Listing Framework →",
    directoryHeading: "South Florida Seller Market Directory",
    directoryBody: "Seller representation across the Miami and South Florida REALTORS® footprint — Miami-Dade, Broward, Palm Beach, St. Lucie, and Martin counties.",
    allMarkets: "South Florida Market Data →",
    sellIn: "Sell in",
    disclaimerAffiliation: "Carlos Uzcategui is a REALTOR® and a Florida real estate licensee (SL705771) affiliated with United Realty Group. International and Spain-related services are provided through referral relationships, local professional partners, and applicable written agreements where available. Listing exposure, syndication, referral compensation, and platform distribution are subject to MLS rules, brokerage approval, property eligibility, and partner availability.",
    disclaimerMark: "REALTOR® is a registered collective membership mark identifying a real estate professional who is a member of the National Association of REALTORS® and subscribes to its Code of Ethics. Live MLS data is deemed reliable but not guaranteed and is subject to change without notice.",
    disclaimerJurisdiction: "Florida real estate brokerage services are provided through United Realty Group. International property opportunities may be handled through referral, marketing, cooperating broker, or advisory relationships depending on jurisdiction, property type, and applicable regulations. HomesProfessional.com does not imply licensure in any jurisdiction other than the State of Florida.",
    officeLabel: "Office:",
    disclaimerSources: "Association statistics referenced on this website reflect data published by Miami and South Florida REALTORS®, with sources cited where displayed. Information on this website is for general informational purposes only and does not constitute legal, tax, financial, or investment advice.",
    rights: "All Rights Reserved",
    bottomLinks: [
      { name: "Sell in South Florida", href: "/sell" },
      { name: "Free Home Valuation", href: "/home-value" },
      { name: "Buy in South Florida", href: "/buy" },
      { name: "Closed and Pending Homes", href: "/market-report" },
      { name: "Global Desk", href: "/global-desk" },
      { name: "Agents & Referrals", href: "/agents" },
      { name: "Journal", href: "/journal" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
    ] as FooterLink[],
  },
  // TODO: native Madrid editor review — every Spanish string in this block.
  // PUBLIC_COMPLIANCE and NAR_MEMBERSHIP_NOTICE are deliberately not translated:
  // rule 7 mandates the exact English lines on every public page, Spanish routes included.
  es: {
    trustYears: "25 años de asesoría inmobiliaria con licencia en Florida",
    trustAssociation: "MIAMI & SOUTH FLORIDA REALTORS® · 93.000 MIEMBROS DE LA ASOCIACIÓN",
    trustUrg: "United Realty Group · 3.500+ agentes · 19 ubicaciones de oficinas en Florida",
    license: "REALTOR® · Licencia de Florida SL705771",
    bio: "Con licencia en Florida desde 2001. Con United Realty Group, Carlos trabaja con equipos locales en el sur de Florida, España y América Latina.",
    equalHousing: "Igualdad de acceso a la vivienda",
    membership: "United Realty Group es miembro de Miami and South Florida REALTORS®, la mayor asociación local de REALTORS® de EE. UU. (según su anuncio de fusión de abril de 2026).",
    servicesHeading: "Servicios de asesoría",
    marketData: "Datos de mercado y actualización del MLS",
    reviews: "Opiniones de clientes y trayectoria",
    about: "Sobre Carlos Uzcategui",
    directHeading: "Contacto directo",
    directWhatsapp: "Directo / WhatsApp:",
    spainWhatsapp: "WhatsApp España:",
    inquiries: "Consultas:",
    brokerageOffice: "Oficina de la correduría:",
    linkedin: "Perfil profesional en LinkedIn →",
    youtube: "Canal de YouTube (@homespros) →",
    consultation: "Solicitar una consulta privada →",
    bilateralHeading: "Mesa bilateral y mercados principales",
    bilateralBody: "Distribución profesional en el sur de Florida para propiedades internacionales que cumplan los requisitos, coordinada con equipos locales con licencia en España y sujeta a revisión de la propiedad, de la correduría y de cumplimiento normativo.",
    spainFramework: "Marco de distribución España → Miami →",
    directoryHeading: "Directorio de mercados para vendedores en el sur de Florida",
    directoryBody: "Representación de vendedores en el ámbito de Miami and South Florida REALTORS®: condados de Miami-Dade, Broward, Palm Beach, St. Lucie y Martin.",
    allMarkets: "Datos del mercado del sur de Florida →",
    sellIn: "Vender en",
    disclaimerAffiliation: "Carlos Uzcategui es REALTOR® y titular de la licencia inmobiliaria de Florida SL705771, afiliado a United Realty Group. Los servicios internacionales y los relacionados con España se prestan mediante relaciones de referido, colaboradores profesionales locales y los acuerdos escritos aplicables, cuando existan. La exposición del listado, la sindicación, la compensación por referido y la distribución en plataformas están sujetas a las normas del MLS, la aprobación de la correduría, la elegibilidad del inmueble y la disponibilidad de los colaboradores.",
    disclaimerMark: "REALTOR® es una marca colectiva de afiliación registrada que identifica a un profesional inmobiliario miembro de la National Association of REALTORS® que suscribe su Código Ético. Los datos del MLS en directo se consideran fiables, pero no están garantizados y pueden cambiar sin previo aviso.",
    disclaimerJurisdiction: "Los servicios de corretaje inmobiliario en Florida se prestan a través de United Realty Group. Las oportunidades inmobiliarias internacionales pueden gestionarse mediante relaciones de referido, marketing, cooperating broker o asesoría, según la jurisdicción, el tipo de inmueble y la normativa aplicable. HomesProfessional.com no implica licencia en ninguna jurisdicción distinta del Estado de Florida.",
    officeLabel: "Oficina:",
    disclaimerSources: "Las estadísticas de la asociación citadas en este sitio web reflejan datos publicados por Miami and South Florida REALTORS®, con sus fuentes indicadas donde se muestran. La información de este sitio web tiene carácter meramente informativo y no constituye asesoramiento legal, fiscal, financiero ni de inversión.",
    rights: "Todos los derechos reservados",
    bottomLinks: [
      { name: "Vender en el sur de Florida", href: "/es/vender" },
      { name: "Valoración gratuita de su vivienda", href: "/es/vender#informe" },
      { name: "Comprar en el sur de Florida", href: "/es/comprar" },
      { name: "Buscar propiedades", href: "/es/propiedades" },
      { name: "Ventas cerradas y bajo contrato", href: "/es/informe-de-mercado" },
      { name: "Global Desk", href: "/es/spain-desk" },
      { name: "Agentes y referidos", href: "/es/agentes" },
      { name: "Journal", href: "/journal" },
      { name: "Contacto", href: "/es/contacto" },
      { name: "Privacidad", href: "/privacy" },
      { name: "Términos", href: "/terms" },
    ] as FooterLink[],
  },
} as const;

export function Footer() {
  const { pathname } = useLocation();
  const showSpainContact = isSpainLineRoute(pathname);
  // Language follows the rendered page (isSpanishLangRoute), not the Spain
  // line routing (isSpainLineRoute), which only decides the phone line.
  const es = isSpanishLangRoute(pathname);
  const t = es ? COPY.es : COPY.en;
  const navigation: FooterLink[] = es ? NAVIGATION_ES : NAVIGATION;

  return (
    // pb clears the fixed bottom CTAs: mobile sticky pill below lg, and desktop sticky bar at lg+
    <footer className="relative overflow-hidden bg-navy-deep text-white border-t border-gold/30 pb-24 lg:pb-16">
      <AuroraBackground variant="subtle" />


      {/* Tier 2: 4-Column Main Advisory & Directory Grid */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-7 px-6 py-9 md:grid-cols-2">
        
        {/* Column 1: Principal & Brokerage Governance */}
        <div>
          <img
            src="/images/urg-logo-original.webp" srcSet="/images/urg-logo-800.webp 800w" sizes="256px"
            alt="United Realty Group"
            width="150"
            height="45"
            loading="lazy"
            className="mb-4 h-9 w-auto opacity-85"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <p className="font-serif text-2xl text-white tracking-tight">Carlos Uzcategui</p>
          <p className="font-mono mt-1 text-xs uppercase tracking-[0.12em] text-gold font-medium">
            {t.license}
          </p>


          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 110"
                width="28"
                height="30"
                aria-label="Equal Housing Opportunity"
                role="img"
                className="flex-shrink-0 opacity-70 text-white"
              >
                <path d="M50 5 L5 45 L15 45 L15 95 L85 95 L85 45 L95 45 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
                <rect x="35" y="60" width="30" height="35" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="25" y="48" width="50" height="8" fill="currentColor" opacity="0.8" />
                <text x="50" y="108" textAnchor="middle" fontFamily="sans-serif" fontSize="9" fill="currentColor" opacity="0.7" letterSpacing="1">EQUAL HOUSING</text>
              </svg>
              <span className="font-sans text-xs text-white/75 font-light">{t.equalHousing}</span>
            </div>

          </div>
        </div>


        {/* Column 3: Direct Advisory Channels */}
        <div>
          <h2 className="font-mono mb-1 text-xs uppercase tracking-[0.12em] text-gold font-semibold">
            {t.directHeading}
          </h2>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.12em] text-white/60">
            United Realty Group
          </p>
          <div className="space-y-1 font-sans text-sm text-white/75 md:space-y-3">
            <p>
              {t.directWhatsapp}{" "}
              <a href={CONTACT.phoneUSLink} className="inline-flex min-h-11 items-center text-white underline underline-offset-2 hover:text-gold md:min-h-0">
                {CONTACT.phoneUS}
              </a>
            </p>
            {showSpainContact && (
              <p>
                {t.spainWhatsapp}{" "}
                <a
                  href={CONTACT.whatsappSpain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-white underline underline-offset-2 hover:text-gold md:min-h-0"
                >
                  {CONTACT.phoneSpain}
                </a>
              </p>
            )}
            <p>
              {t.inquiries}{" "}
              <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-11 items-center text-white underline underline-offset-2 hover:text-gold md:min-h-0">
                {CONTACT.email}
              </a>
            </p>
            <p className="text-xs leading-relaxed text-white/65">{CONTACT.address}</p>
            <p className="text-xs leading-relaxed text-white/65">
              {t.brokerageOffice}{" "}
              <a
                href={`tel:${CONTACT.officePhoneUS.replace(/[^0-9+]/g, "")}`}
                className="inline-flex min-h-11 items-center text-white/75 underline underline-offset-2 hover:text-gold md:min-h-0"
              >
                {CONTACT.officePhoneUS}
              </a>
            </p>
            <div className="flex flex-col md:gap-2 md:pt-2">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-mono md:min-h-0 text-xs uppercase tracking-[0.12em] text-gold hover:text-gold-soft transition-colors"
              >
                {t.linkedin}
              </a>
              <a
                href={CONTACT.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-mono md:min-h-0 text-xs uppercase tracking-[0.12em] text-gold hover:text-gold-soft transition-colors"
              >
                {t.youtube}
              </a>
              <a
                href={es ? "/es/contacto" : "/contact"}
                className="inline-flex min-h-11 items-center gap-1.5 font-mono md:min-h-0 text-xs uppercase tracking-[0.12em] text-white/70 hover:text-gold transition-colors"
              >
                {t.consultation}
              </a>
            </div>
          </div>
        </div>

      </div>
      <details className="hp-index">
        <summary>{es ? "Servicios y mercados · Florida y España" : "Services and local guides · Florida and Spain"}</summary>
        <div className="grid gap-6 pb-6 md:grid-cols-2">
        {/* Column 2: Client Advisory Services */}
        <div>
          <h2 className="font-mono mb-4 text-xs uppercase tracking-[0.12em] text-gold font-semibold">
            {t.servicesHeading}
          </h2>
          <div className="font-sans text-sm md:space-y-2.5">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1"
              >
                {item.name}
              </a>
            ))}
            <a href="/market-data" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">
              {t.marketData}
            </a>
            <a href="/reviews" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">
              {t.reviews}
            </a>
            <a href="/about" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">
              {t.about}
            </a>
          </div>
        </div>
        {/* Column 4: Bilateral Reach & Prime Markets */}
        <div>
          <h2 className="font-mono mb-4 text-xs uppercase tracking-[0.12em] text-gold font-semibold">
            {t.bilateralHeading}
          </h2>
          <p className="font-sans text-xs text-white/70 leading-relaxed mb-3">
            {t.bilateralBody}
          </p>
          <div className="font-sans text-sm md:space-y-2">
            <a href="/vender-madrid" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">Vender en Madrid</a>
            <a href="/vender-marbella" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">Vender en Marbella</a>
            <a href="/vender-costa-blanca" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">Vender en Costa Blanca</a>
            <a href="/vender-ibiza" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">Vender en Ibiza</a>
            <a href="/vender-barcelona" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">Vender en Barcelona</a>
            <a href="/vender-valencia" className="block py-3 text-white/75 transition-colors hover:text-gold md:py-1">Vender en Valencia</a>
            <a href="/spain-mls-listing" className="block text-gold underline underline-offset-2 transition-colors hover:text-gold-soft text-xs pt-1">
              {t.spainFramework}
            </a>
          </div>
        </div>
      </div>

      {/* Tier 3: Structured South Florida Submarket Directory (Preserves 100% SEO link equity) */}
      <div className="relative z-10 border-t border-white/10 bg-black/20 px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 border-b border-white/5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold font-semibold">
                {t.directoryHeading}
              </p>
              <p className="mt-1 font-sans text-xs text-white/70">
                {t.directoryBody}
              </p>
            </div>
            <a
              href="/market-data"
              className="inline-flex items-center font-mono text-xs uppercase tracking-[0.12em] text-gold hover:text-gold-soft transition-colors whitespace-nowrap"
            >
              {t.allMarkets}
            </a>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {SUBMARKETS.map((group) => (
              <div key={group.headingEn}>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold/90 mb-2.5 font-medium">
                  {es ? group.headingEs : group.headingEn}
                </p>
                <div className="font-sans text-sm text-white/75 md:space-y-1">
                  {group.cities.map((c) => (
                    <a key={c.href} href={es && c.es ? c.es : c.href} className="block py-3 transition-colors hover:text-gold md:py-0">
                      {t.sellIn} {c.city}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </details>

      {/* Tier 4: Regulatory Disclosures, Copyright & Legal Protection */}
      <div className="relative z-10 border-t border-white/10 px-6 py-6 md:py-8">
        <div className="mx-auto max-w-7xl space-y-4 md:space-y-6">
          <div className="max-w-5xl space-y-2.5 font-sans text-xs font-light leading-relaxed text-white/70 md:space-y-3 md:leading-loose" data-nosnippet>
            <p className="font-semibold text-white/90">{PUBLIC_COMPLIANCE}</p>
            <p className="text-white/80">{NAR_MEMBERSHIP_NOTICE}</p>
            <details><summary className="cursor-pointer py-3 text-white/90">{es ? "Información legal y fuentes" : "Disclosures and sources"}</summary>
              <p>{t.bio} {t.membership}</p>
            <p>{t.disclaimerAffiliation}</p>
            <p>{t.disclaimerMark}</p>
            <p>{t.disclaimerJurisdiction}</p>
            <p>
              {t.officeLabel} {CONTACT.address} · {t.brokerageOffice} {CONTACT.officePhoneUS}. {t.disclaimerSources}
            </p>
            </details>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-4 md:flex-row md:gap-5">
            <div className="font-mono text-xs uppercase tracking-[0.12em] text-white/60">
              © {new Date().getFullYear()} HomesProfessional.com — {t.rights}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 font-mono md:gap-y-2 text-xs uppercase tracking-widest text-white/70">
              {t.bottomLinks.map((link) => (
                <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center transition-colors hover:text-gold md:min-h-0">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
