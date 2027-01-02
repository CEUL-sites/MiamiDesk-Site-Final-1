import { Helmet } from "react-helmet-async";
import { AssociationFilms } from "../../components/AssociationFilms";
import { PageExplainer } from "../../components/PageExplainer";
import { JsonLd } from "../../components/SEO/JsonLd";
import { useState, lazy, Suspense } from "react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { ClosedSalesTicker } from "../../components/ClosedSalesTicker";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { HeroSellerForm, type HeroAddressTransfer } from "../../components/HeroSellerForm";
import { MiamiRealtorsBadge } from "../../components/MiamiRealtorsBadge";
import { HomeValueEntry } from "../../components/HomeValueEntry";
import { EsProof } from "../../components/es/EsProof";
import { EsDistribution } from "../../components/es/EsDistribution";
import { EsCityLinks } from "../../components/es/EsCityLinks";
import { SellerExecutionSystem } from "../../components/SellerExecutionSystem";
import { CONTACT } from "../../constants";
import figures from "../../data/figures.json";
import { Hero } from "../../components/Hero";
import { HomeSaleNumbers, HomeWhyAgents } from "../../components/HomeBelowTicker";
import { TwoSides } from "../../components/TwoSides";
import { AssistantCard } from "../../components/assistant/AssistantCard";

const MarketingReel3D = lazy(() => import("../../components/MarketingReel3D").then((m) => ({ default: m.MarketingReel3D })));
const SellerPathfinder = lazy(() => import("../../components/SellerPathfinder").then((m) => ({ default: m.SellerPathfinder })));

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": "https://homesprofessional.com/es",
    },
  ],
};

export default function EsHomePage() {
  const [addressTransfer, setAddressTransfer] = useState<HeroAddressTransfer | null>(null);

  return (
    <>
      <Helmet>
        <title>Inmobiliaria y Agente en Miami, FL | Carlos Uzcategui</title>
        <meta
          name="description"
          content="Carlos Uzcategui, REALTOR® FL SL705771 — agente inmobiliario bilingüe en Miami y Sur de Florida. Venta de casas, valoración y asesoría en español."
        />
        <link rel="canonical" href="https://homesprofessional.com/es" />
        <meta property="og:title" content="Bienes Raíces en Sur de Florida | United Realty Group" />
        <meta property="og:description" content="Carlos Uzcategui, REALTOR® FL SL705771, 25 años en Sur de Florida. Vendedores y compradores en Miami, Coral Gables, Weston y todo el Sur de Florida." />
        <meta property="og:url" content="https://homesprofessional.com/es" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bienes Raíces en Sur de Florida | Carlos Uzcategui" />
        <meta name="twitter:description" content="25 años en Sur de Florida. Representación de vendedores y compradores en Miami, Coral Gables, Weston y todo el Sur de Florida." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es" />
      </Helmet>
      <JsonLd id="es-home-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay pb-20 lg:pb-0">
        <Navbar />

        <Hero lang="es" onAddressSubmit={(address) => setAddressTransfer((prev) => ({ address, seq: (prev?.seq ?? 0) + 1 }))} />
        {/* Ventas cerradas del mes (otras corredurías), en vivo desde el feed IDX del MLS. */}
        <ClosedSalesTicker period="month" lang="es" />
        <PageExplainer film="homeEs" />
        <HomeWhyAgents lang="es" />

        {/* ─── Solicitud del vendedor ───────────────────────────── */}
        <section className="bg-navy-deep px-6 py-14 text-white md:py-20" aria-labelledby="es-consulta">
          <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="es-consulta" className="font-serif text-3xl leading-tight sm:text-4xl">Hable de su venta con Carlos.</h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85">
                Cuéntenos sobre su propiedad. Carlos revisará con usted las ventas comparables, los costos probables y la fecha en que desea mudarse.
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5" aria-label="Cifras de la red de Miami and South Florida REALTORS®">
                {[
                  { value: figures.members.value, label: "miembros de la asociación" },
                  { value: figures.globalWebsites.value, label: "portales globales" },
                  { value: figures.internationalAgreements.value, label: "acuerdos internacionales" },
                  { value: figures.usMls.value, label: "MLS de EE. UU. en el intercambio de datos RPR" },
                ].map((item) => (
                  <li key={item.label} className="text-sm leading-snug text-white/80">
                    <strong className="block font-serif text-3xl font-normal text-gold-soft">{item.value}</strong>
                    {item.label}
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/70">
                Fuentes: anuncio de fusión de Miami and South Florida REALTORS® (abril de 2026); intercambio nacional de datos MLS de RPR; Global Council de MIAMI REALTORS®. La distribución depende de la elegibilidad de la propiedad, las normas del MLS y la participación de los socios.
              </p>
              <AssistantCard lang="es" location="es_home" />
              <AssociationFilms lang="es" location="es_home_hero" />
            </div>
            <div id="list-here" data-sticky-cta-guard className="scroll-mt-28">
              <HeroSellerForm lang="es" addressTransfer={addressTransfer} />
            </div>
          </div>
        </section>
        <HomeSaleNumbers lang="es" />
        <TwoSides lang="es" />

        <EsProof />
        <SellerExecutionSystem lang="es" />
        <Suspense fallback={null}>
          <MarketingReel3D lang="es" />
        </Suspense>
        <Suspense fallback={null}>
          <SellerPathfinder lang="es" whatsappHref={CONTACT.whatsappUSEs} />
        </Suspense>

        <EsDistribution />
        <EsCityLinks />
        <HomeValueEntry lang="es" />

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
