import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../../components/DesktopStickyCTA";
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
  { title: "Vea sus opciones", body: "Indique la dirección para consultar ventas cercanas y formas de llegar a compradores." },
  { title: "Converse con Carlos", body: "Carlos le contacta para hablar del precio, los costos probables y la fecha de su mudanza." },
  { title: "Decida con los números", body: "Recibe un rango de precio, un estimado de costos y un plan de venta. Sin compromiso de listar." },
];

export default function EsVenderPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        {/* TODO: native Madrid editor review */}
        <title>Vender en Sur de Florida | Estrategia de Venta</title>
        {/* TODO: native Madrid editor review */}
        <meta
          name="description"
          content="Vendedores en Sur de Florida: su listado entra en el ecosistema del MLS en el que trabajan a diario más de 90.000 agentes, con 200+ portales. FL SL705771."
        />
        <link
          rel="canonical"
          href="https://homesprofessional.com/es/vender"
        />
        <meta property="og:title" content="Vender en Sur de Florida | Carlos Uzcategui" />
        <meta property="og:description" content="Vendedores en Sur de Florida. Ecosistema MLS de Miami and South Florida REALTORS® (93.000 miembros), 200+ portales. FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/es/vender" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vender en Sur de Florida | Carlos Uzcategui" />
        <meta name="twitter:description" content="Ecosistema MLS de Miami and South Florida REALTORS® (93.000 miembros), 200+ portales globales. United Realty Group · FL SL705771." />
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
                  <p className="sv-lead">Empiece por la dirección. Puede ver ventas cercanas y sus opciones antes de compartir sus datos de contacto.</p>
                </div>
                <div><NextSteps steps={NEXT_STEPS} label="Qué sucede después" /></div>
              </div>
              {/* id="contact": destination of the mobile "Vender mi casa" button and of links from /es. */}
              <div id="contact" className="scroll-mt-24"><SellerIntakeForm sourcePage="es-vender" es /></div>
            </div>
          </section>

          <SellerSellingSystem lang="es" />
          <HomeWhyAgents lang="es" />
          <SellerNetCalculator sourcePage="es-vender" lang="es" />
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
        <DesktopStickyCTA lang="es" />
        <ExitIntentModal lang="es" />
      </main>
    </>
  );
}
