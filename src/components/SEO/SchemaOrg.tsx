import { useLocation } from "react-router-dom";
import { ASSOCIATION_STATS, CONTACT, GOOGLE_PLACE_ID, isGlobalDeskRoute, isSpainLineRoute, isSpainMarketRoute } from "../../constants";
import { JsonLd } from "./JsonLd";

type JsonLdSchema = Record<string, unknown> & {
  "@id"?: string;
  name: string;
};

const SITE_URL = "https://homesprofessional.com";

const sitewideSchema: JsonLdSchema[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "HomesProfessional.com",
    url: SITE_URL,
    inLanguage: ["en-US", "es"],
    description:
      "South Florida real estate strategy, Miami MLS listing exposure, and bilingual advisory by Carlos Uzcategui with United Realty Group.",
    publisher: { "@id": `${SITE_URL}/#agent` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: CONTACT.brokerage,
    url: "https://www.urgfl.com/",
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/urg-logo-original.webp`,
    },
    description:
      "United Realty Group brokerage infrastructure supporting South Florida residential, luxury, and referral transactions.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1200 S Pine Island Rd, Suite 600",
      addressLocality: "Plantation",
      addressRegion: "FL",
      postalCode: "33324",
      addressCountry: "US",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${SITE_URL}/#agent`,
    name: CONTACT.name,
    alternateName: ["Carlos Uzcategui Real Estate", "HomesProfessional.com"],
    description:
      "Carlos Uzcategui is a South Florida listing agent and Florida real estate sales associate (SL705771, licensed since 2001) with United Realty Group. He provides seller representation, pricing strategy, cooperating buyer-agent relations, MLS positioning, and contract negotiation in English and Spanish. International services operate through applicable professional relationships and written agreements, subject to eligibility and brokerage approval.",
    url: SITE_URL,
    telephone: CONTACT.phoneUS,
    email: CONTACT.email,
    image: `${SITE_URL}${CONTACT.headshot}`,
    priceRange: "$$$$",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    // Ties the practice node to the Person node emitted on /about, so answer
    // engines resolve "Carlos Uzcategui" the business and the individual as
    // one entity. Nested references only - the standalone Person stays on /about.
    employee: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: CONTACT.name },
    memberOf: [
      {
        "@type": "Organization",
        name: "Miami and South Florida REALTORS®",
        url: "https://www.miamirealtors.com",
      },
      {
        "@type": "Organization",
        name: "National Association of REALTORS®",
        url: "https://www.nar.realtor",
      },
      {
        "@type": "Organization",
        name: "Florida REALTORS®",
        url: "https://www.floridarealtors.org",
      },
      {
        "@type": "Organization",
        name: "Institute for Luxury Home Marketing",
        url: "https://www.luxuryhomemarketing.com",
      },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "Florida Real Estate License SL705771",
        identifier: "SL705771",
        recognizedBy: {
          "@type": "GovernmentOrganization",
          name: "Florida Department of Business and Professional Regulation (DBPR)",
          url: "https://www.myfloridalicense.com",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "Certified Luxury Home Marketing Specialist (CLHMS)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "Seller Representative Specialist (SRS)",
      },
    ],
    knowsAbout: [
      "South Florida Luxury Real Estate",
      "Post-Occupancy Leaseback Agreements",
      "Florida Save Our Homes Homestead Portability",
      "Seller Equity Structuring",
      "Miami MLS Global Syndication",
      "Bilateral Spain-US Real Estate Mandates",
      "FIRPTA Withholding Compliance Coordination",
      "Weston Luxury Home Sales",
      "Coral Gables Residential Properties",
      "Miami-Dade and Broward Real Estate Advisory",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "15951 SW 41st St, Suite 700",
      addressLocality: "Weston",
      addressRegion: "FL",
      postalCode: "33331",
      addressCountry: "US",
    },
    // The Weston Google Business Profile, so search engines join the site and
    // the Maps listing into one entity.
    hasMap: `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.0692218,
      longitude: -80.3615951,
    },
    // areaServed states where this agent serves, and search engines and AI
    // answer engines lift it verbatim. It must not exceed the licence this same
    // node advertises (Florida, SL705771) - naming Spanish or Latin American
    // territory here made that claim in machine-readable form, with no room for
    // the qualifying language the visible copy carries everywhere else.
    // International origins belong in a free-text description, which can carry
    // the qualifier; see the Global Desk service node below.
    areaServed: [
      "Miami-Dade County",
      "Broward County",
      "Palm Beach County",
      "Miami",
      "Coral Gables",
      "Brickell",
      "Miami Beach",
      "Aventura",
      "Weston",
      "Doral",
      "Fort Lauderdale",
      "Boca Raton",
      "Kendall",
      "Coral Springs",
      "Pembroke Pines",
      "Miramar",
      "Davie",
      "Plantation",
      "Sunrise",
      "Downtown Miami",
      "North Miami",
      "Pompano Beach",
      "Hallandale Beach",
      "Cooper City",
      "Tamarac",
      "Lighthouse Point",
      "Hialeah",
      "Delray Beach",
      "Boynton Beach",
      "Wellington",
      "Royal Palm Beach",
      "Palm Beach Gardens",
    ],
    openingHours: ["Mo-Fr 09:00-18:00", "Sa 10:00-16:00"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: CONTACT.phoneUS,
        availableLanguage: ["English", "Spanish"],
        areaServed: "US",
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: CONTACT.phoneSpain,
        availableLanguage: ["Spanish", "English"],
        areaServed: "ES",
      },
    ],
    knowsLanguage: ["en", "es"],
    makesOffer: [
      {
        "@type": "Offer",
        name: "Private Seller Strategy Review",
        description:
          "Comprehensive in-person or virtual property valuation, MLS pricing strategy, post-occupancy transition structuring, and buyer-agent distribution modeling.",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/sell#contact`,
      },
    ],
    sameAs: [
      CONTACT.linkedin,
      CONTACT.youtube,
      "https://www.realtor.com/realestateagents/56b2bc997e54f7010020ea51",
      "https://www.homes.com/real-estate-agents/carlos-uzcategui/tgh3j9b/",
      "https://www.loopnet.com/commercial-real-estate-brokers/profile/carlos-uzcategui/35mjrefb",
      "https://reviews.birdeye.com/carlos-uzcategui-pa-171703249888930",
      "https://www.facebook.com/sfloridahome/",
    ],
  },
];

const sellerServiceSchema: JsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/sell#service`,
  name: "South Florida Seller Representation",
  provider: { "@id": `${SITE_URL}/#agent` },
  serviceType: "Real Estate Listing and Seller Representation",
  areaServed: "South Florida",
  url: `${SITE_URL}/sell`,
  description: `Listing preparation, pricing strategy, cooperating buyer-agent positioning, offer negotiation and closing coordination for South Florida sellers through United Realty Group. MLS visibility through ${ASSOCIATION_STATS.associationName} and eligible syndication are subject to property eligibility, applicable rules, brokerage approval and partner participation.`,
};

const globalDeskServiceSchema: JsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/global-desk#service`,
  name: "Miami Global Listing Desk - International Property Positioning for South Florida",
  provider: { "@id": `${SITE_URL}/#agent` },
  serviceType: "International Property Positioning and Professional Cooperation",
  areaServed: "South Florida",
  url: `${SITE_URL}/global-desk`,
  availableLanguage: ["English", "Spanish"],
  description:
    "Miami Global Listing Desk works with agents, agencies, developers, and qualified local real estate professionals to prepare selected international properties for differentiated positioning and cooperation in the South Florida market, with relevance to U.S., Latin American, and international buyer and investor demand, including high-net-worth segments. The service is operated by Carlos Uzcategui, REALTOR® and Florida real estate licensee SL705771, through United Realty Group. The originating professional retains the client relationship and local representation. Every property and activity remains subject to eligibility, brokerage approval, platform participation, MLS, association, legal, and compliance requirements.",
};

const agentsServiceSchema: JsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/agents#service`,
  name: "Agent-to-Agent Referral Network",
  provider: { "@id": `${SITE_URL}/#agent` },
  serviceType: "Real Estate Agent Referral",
  url: `${SITE_URL}/agents`,
  description:
    "Confidential buyer and seller referral coordination for licensed agents with South Florida, Spain, and LATAM client needs.",
};

// Derives a stable, descriptive JsonLd id from each schema's @id URL fragment
// e.g. "https://homesprofessional.com/global-desk#service" -> "sitewide-global-desk-service"
function schemaIdSlug(schema: JsonLdSchema): string {
  const raw = (schema["@id"] as string | undefined) ?? schema.name;
  const afterOrigin = raw.replace(SITE_URL, "").replace(/^\//, "");
  const slug = afterOrigin
    .replace(/[#/]+/g, "-")
    .replace(/[^a-zA-Z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  return `sitewide-${slug || "schema"}`;
}

export function SchemaOrg() {
  const { pathname } = useLocation();
  const normPath = pathname.replace(/\/+$/, "") || "/";
  const allowSpain = isSpainMarketRoute(normPath);

  const routeServices: JsonLdSchema[] = [];
  if (
    normPath === "/sell" ||
    normPath.startsWith("/sell-") ||
    normPath === "/es/vender" ||
    normPath.startsWith("/es/vender-") ||
    normPath === "/home-value"
  ) {
    routeServices.push(sellerServiceSchema);
  }
  if (allowSpain || isGlobalDeskRoute(normPath)) {
    routeServices.push(globalDeskServiceSchema);
  }
  if (normPath === "/agents" || normPath === "/es/agentes") {
    routeServices.push(agentsServiceSchema);
  }

  const schemas = [...sitewideSchema, ...routeServices].map((schema) =>
    schema.contactPoint
      ? {
          ...schema,
          contactPoint: (schema.contactPoint as { areaServed: string }[]).filter(
            (point) => isSpainLineRoute(normPath) || point.areaServed !== "ES",
          ),
        }
      : schema,
  );
  return (
    <>
      {schemas.map((schema) => (
        <JsonLd key={schema["@id"] ?? schema.name} id={schemaIdSlug(schema)} data={schema} />
      ))}
    </>
  );
}
