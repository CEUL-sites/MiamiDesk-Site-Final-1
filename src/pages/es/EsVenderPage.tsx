import { NextMoveFilms } from "../../components/NextMoveFilms";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../../components/DesktopStickyCTA";
import { EsSellerFaq, EsSellerReviews } from "../../components/es/EsSellerProof";
import { ExitIntentModal } from "../../components/ExitIntentModal";
import { EsCityLinks } from "../../components/es/EsCityLinks";
import { GlobalPartnerNetwork } from "../../components/GlobalPartnerNetwork";
import { HomeWhyAgents } from "../../components/HomeBelowTicker";
import { NextSteps } from "../../components/NextSteps";
import { Explore } from "../../components/PageGuide";
import { SellerIntakeForm } from "../../components/forms/SellerIntakeForm";
import { SellerNetCalculator } from "../../components/SellerNetCalculator";
import { SellerSellingSystem } from "../../components/SellerSellingSystem";
import { SellersReachHero } from "../../components/SellersReachHero";
import { useHashScroll } from "../../lib/useHashScroll";
import { CarlosBand } from "../../components/CarlosBand";
import { PageExplainer } from "../../components/PageExplainer";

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
      name: "Vender",
      item: "https://homesprofessional.com/es/vender",
    },
  ],
};

const NEXT_STEPS = [
  { title: "Indique la dirección", body: "Carlos revisa las ventas recientes de propiedades similares cerca de la suya." },
  { title: "Converse con Carlos", body: "Carlos le contacta para hablar del precio, los costos probables y la fecha de su mudanza." },
  { title: "Decida con los números", body: "Recibe un rango de precio, un estimado de costos y un plan de venta. Sin compromiso de listar." },
];

export default function EsVenderPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        {/* TODO: native Madrid editor review */}
        <title>Vender su casa en el sur de Florida | Carlos Uzcategui</title>
        {/* TODO: native Madrid editor review */}
        <meta
          name="description"
          content="Vea en cuánto podría vender y cuánto le quedaría después de costos e hipoteca. Revisión privada con Carlos Uzcategui, en español. FL SL705771."
        />
        <link
          rel="canonical"
          href="https://homesprofessional.com/es/vender"
        />
        <meta property="og:title" content="Vender su casa en el sur de Florida | Carlos Uzcategui" />
        <meta property="og:description" content="Vea en cuánto podría vender y cuánto le quedaría después de costos e hipoteca. Revisión privada con Carlos Uzcategui, en español. FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/es/vender" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vender su casa en el sur de Florida | Carlos Uzcategui" />
        <meta name="twitter:description" content="Vea en cuánto podría vender y cuánto le quedaría después de costos e hipoteca. Revisión privada con Carlos Uzcategui, en español. FL SL705771." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/vender" />
      </Helmet>
      <JsonLd id="es-vender-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen pb-20 lg:pb-0">
        <Navbar />
        <div className="sv">
          <SellersReachHero lang="es" />

          <section id="informe" className="scroll-mt-24 sv-ask" aria-labelledby="informe-title">
            <div className="sv-cols sv-cols--form">
              <div>
                <div>
                  <h2 id="informe-title" className="sv-title">¿En cuánto podría vender y cuánto le quedaría?</h2>
                  <p className="sv-lead">Dos pasos cortos: la dirección y, después, su nombre y cómo prefiere que Carlos le contacte.</p>
                </div>
                <div><NextSteps steps={NEXT_STEPS} label="Qué sucede después" /></div>
              </div>
              {/* id="contact": destination of the mobile "Vender mi casa" button and of links from /es. */}
              <div id="contact" className="scroll-mt-24"><SellerIntakeForm sourcePage="es-vender" es /></div>
            </div>
          </section>

          <PageExplainer film="sellersEs" />
          <SellerSellingSystem lang="es" />
          <HomeWhyAgents lang="es" />
          <SellerNetCalculator sourcePage="es-vender" lang="es" />
          <NextMoveFilms lang="es" />
          <EsSellerReviews />
          <EsSellerFaq />
          <EsCityLinks />

          <section className="sv-more" aria-label="Más para propietarios">
            <ul>
              <li><a className="sv-link" href="/es/informe-de-mercado">Informe de ventas cerradas y pendientes</a></li>
              <li><a className="sv-link" href="/es/venta-de-fincas-rusticas">Vender una finca rústica</a></li>
              <li><a className="sv-link" href="/es/propiedades">Propiedades para su próxima mudanza</a></li>
            </ul>
          </section>
          <Explore title="La red internacional de la asociación">
            <GlobalPartnerNetwork lang="es" />
          </Explore>
          <CarlosBand lang="es" source="sellers_close" />
        </div>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA lang="es" ctaHref="#contact" />
        <ExitIntentModal lang="es" />
      </main>
    </>
  );
}
