import { CitySellerPage, type CitySellerContent } from "../components/CitySellerPage";
import { getUrgCityPage, type UrgCityPageContent } from "../data/urgCityPages";
import NotFoundPage from "./NotFoundPage";

// The United Realty Group coverage-city pages. Content lives in
// src/data/urgCityPages.ts; this file only maps it to the shared template.
function toContent(page: UrgCityPageContent): CitySellerContent {
  const ogTitle = `Sell Your Home in ${page.city}, FL | Carlos Uzcategui`;
  return {
    slug: page.slug,
    sourcePage: page.slug,
    city: page.city,
    mlsCity: page.mlsZone,
    seo: {
      title: page.title,
      description: page.metaDescription,
      ogTitle,
      ogDescription: page.metaDescription,
    },
    alternate: page.slug === "sell-hialeah" ? { en: "sell-hialeah", es: "es/vender-hialeah" } : undefined,
    trail: [
      { name: "Service areas", path: "/service-areas" },
      { name: `${page.city}, FL`, path: `/${page.slug}` },
    ],
    service: {
      name: `Real estate representation for sellers and buyers in ${page.city}, FL`,
      type: "Residential real estate listing and buyer representation",
      areaServed: {
        "@type": "City",
        name: page.city,
        containedInPlace: { "@type": "AdministrativeArea", name: `${page.county} County, Florida` },
      },
    },
    hero: { title: page.heroTitle, second: page.heroSecond, summary: page.heroIntro },
    local: {
      title: page.contextHeading,
      paragraphs: page.context,
      factorsTitle: page.areasHeading,
      factors: page.areas.map((area) => ({ title: area.name, body: area.note })),
      note: page.dataNote,
    },
    faqs: page.faqs,
    guides: page.guides,
    officeId: page.officeId,
    buyerPoints: page.buyerPoints,
  };
}

export default function SellUrgCityPage({ slug }: { slug: string }) {
  const page = getUrgCityPage(slug);
  if (!page) return <NotFoundPage />;
  return <CitySellerPage content={toContent(page)} />;
}
