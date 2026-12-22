import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { MarketReport } from "../components/MarketReport";
import "../components/market-report.css";

const TITLE = "Closed & Pending Homes | Miami-Dade & Broward";
const DESCRIPTION = "Closed and pending homes in Miami-Dade and Broward from the MLS, each with its listing brokerage, beside the published county figures.";
const URL = "https://homesprofessional.com/market-report";
const IMAGE = "https://homesprofessional.com/images/og-default.png";

export default function MarketReportPage() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/market-report" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/market-report" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/informe-de-mercado" />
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
        id="market-report-page-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com/" },
            { "@type": "ListItem", position: 2, name: "Market report", item: URL },
          ],
        }}
      />
      <main id="main-content" className="min-h-screen bg-white-soft pb-20 lg:pb-0">
        <Navbar />
        <MarketReport />
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
