import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { ClosedSalesTicker } from "../../components/ClosedSalesTicker";
import { PropertySearch } from "../../components/listings/PropertySearch";

const TITLE = "Casas en venta en el sur de Florida | Miami MLS";
const DESCRIPTION = "Busque casas, condominios y townhouses en Miami-Dade, Broward y Palm Beach con datos en vivo del MLS, mapa y filtros en español.";
const URL = "https://homesprofessional.com/es/propiedades";
const IMAGE = "https://homesprofessional.com/images/og-default.png";

export default function EsPropiedadesPage() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/listings" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/listings" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/propiedades" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={IMAGE} />
      </Helmet>
      <JsonLd
        id="es-propiedades-page-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: "https://homesprofessional.com/es" },
            { "@type": "ListItem", position: 2, name: "Propiedades", item: URL },
          ],
        }}
      />
      <main id="main-content" className="min-h-screen bg-white-soft pb-20 lg:pb-0">
        <Navbar />
        <PropertySearch lang="es" />
        <ClosedSalesTicker period="month" lang="es" />
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
