import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { BuyerBrief, BuyerChecks, BuyerFromAbroad, BuyerHero } from "../../components/BuyerSections";
import { ClosedSalesTicker } from "../../components/ClosedSalesTicker";
import { ListingsBrowser } from "../../components/listings/ListingsBrowser";
import { Explore } from "../../components/PageGuide";
import { PageExplainer } from "../../components/PageExplainer";
import { RealtorAssociationVideoHub } from "../../components/RealtorAssociationVideoHub";
import { ProofStrip } from "../../components/SellersReachHero";
import { useHashScroll } from "../../lib/useHashScroll";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: "https://homesprofessional.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Español",
      item: "https://homesprofessional.com/es",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Comprar",
      item: "https://homesprofessional.com/es/comprar",
    },
  ],
};

export default function EsComprarPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        {/* TODO: native Madrid editor review */}
        <title>Comprar casa en el sur de Florida | Carlos Uzcategui</title>
        {/* TODO: native Madrid editor review */}
        <meta name="description" content="Representación bilingüe para compradores internacionales en el sur de Florida — 25 años y United Realty Group. Carlos Uzcategui, FL SL705771." />
        <link
          rel="canonical"
          href="https://homesprofessional.com/es/comprar"
        />
        <meta property="og:title" content="Comprar casa en el sur de Florida | Carlos Uzcategui" />
        <meta property="og:description" content="Representación bilingüe para compradores internacionales en el sur de Florida. También si vive en el extranjero. Carlos Uzcategui, REALTOR® FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/es/comprar" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Comprar casa en el sur de Florida | Carlos Uzcategui" />
        <meta name="twitter:description" content="Representación bilingüe para compradores en el sur de Florida, también desde el extranjero. Búsqueda en el MLS de Miami. United Realty Group." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/buy" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/buy" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/comprar" />
      </Helmet>
      <JsonLd id="es-comprar-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen pb-20 lg:pb-0">
        <Navbar />
        <div className="sv">
          <BuyerHero lang="es" />
          <ClosedSalesTicker period="month" lang="es" />
          <ListingsBrowser compact lang="es" />
          <PageExplainer film="buyersEs" />
          <BuyerBrief lang="es" />
          <ProofStrip lang="es" />
          <BuyerChecks lang="es" />
          <BuyerFromAbroad lang="es" />

          <section className="sv-more" aria-label="Más para compradores">
            <ul>
              <li><a className="sv-link" href="/es/propiedades">Buscar con mapa y filtros</a></li>
              <li><a className="sv-link" href="/es/informe-de-mercado">Informe de ventas cerradas y pendientes</a></li>
              <li><a className="sv-link" href="/es/vender">Vender antes de comprar</a></li>
            </ul>
          </section>
          <Explore title="Videos para compradores"><RealtorAssociationVideoHub variant="buyers" lang="es" /></Explore>
        </div>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
