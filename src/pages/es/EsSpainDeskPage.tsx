import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { GLOBAL_DESK_COPY, GlobalDeskBody, GlobalDeskFaqSchema } from "../GlobalDeskPage";

const t = GLOBAL_DESK_COPY.es;

/** Spanish Global Desk. Same content as /global-desk, with its own address for search and sharing. */
export default function EsSpainDeskPage() {
  return (
    <>
      <Helmet>
        <title>{t.pageTitle}</title>
        <meta name="description" content={t.pageDescription} />
        <link rel="canonical" href="https://homesprofessional.com/es/spain-desk" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/global-desk" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/global-desk" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/spain-desk" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/es/spain-desk" />
        <meta property="og:title" content={t.pageTitle} />
        <meta property="og:description" content={t.pageDescription} />
        <meta property="og:locale" content="es_ES" />
        <meta property="og:image" content="https://homesprofessional.com/images/carlos-waterfront-editorial-20261012.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/carlos-waterfront-editorial-20261012.jpg" />
      </Helmet>
      <JsonLd
        id="es-spain-desk-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: "https://homesprofessional.com/es" },
            { "@type": "ListItem", position: 2, name: "Miami Global Desk", item: "https://homesprofessional.com/es/spain-desk" },
          ],
        }}
      />
      <GlobalDeskFaqSchema lang="es" />
      <GlobalDeskBody lang="es" />
    </>
  );
}
