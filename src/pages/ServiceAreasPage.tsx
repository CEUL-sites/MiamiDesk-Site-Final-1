import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../components/DesktopStickyCTA";
import { CARLOS_OFFICE, CarlosOfficeCard } from "../components/CarlosOfficeCard";
import urgOffices from "../data/urgOffices.json";

// Hub for the coverage area: every South Florida city with a United Realty
// Group office, plus Miramar and Davie, which have no office and are served from Weston. Each is linked to its city page, with the URG branch shown as part
// of the brokerage network. Carlos's own office (Weston) leads the page so the
// name, address and phone match his Google Business Profile.
//
// Orlando is a URG office city but outside Carlos's South Florida service area,
// so it is listed in the brokerage note only, not as a coverage city.

const SITE = "https://homesprofessional.com";

type Branch = { id: string; name: string; city: string; state: string; address: string; status: string };

const COVERAGE: { county: string; cities: { city: string; slug: string; branchIds: string[] }[] }[] = [
  {
    county: "Broward County",
    cities: [
      { city: "Weston", slug: "sell-weston", branchIds: ["weston"] },
      { city: "Cooper City", slug: "sell-cooper-city", branchIds: ["cooper-city"] },
      { city: "Plantation", slug: "sell-plantation", branchIds: ["corporate-plantation", "plantation-nob-hill"] },
      { city: "Pembroke Pines", slug: "sell-pembroke-pines", branchIds: ["pembroke-pines"] },
      { city: "Miramar", slug: "sell-miramar", branchIds: [] },
      { city: "Davie", slug: "sell-davie", branchIds: [] },
      { city: "Fort Lauderdale", slug: "sell-fort-lauderdale", branchIds: ["fort-lauderdale"] },
      { city: "Coral Springs", slug: "sell-coral-springs", branchIds: ["coral-springs"] },
      { city: "Tamarac", slug: "sell-tamarac", branchIds: ["tamarac"] },
      { city: "Lighthouse Point", slug: "sell-lighthouse-point", branchIds: ["lighthouse-point"] },
    ],
  },
  {
    county: "Miami-Dade County",
    cities: [
      { city: "Aventura", slug: "sell-aventura", branchIds: ["aventura"] },
      { city: "Hialeah", slug: "sell-hialeah", branchIds: ["hialeah"] },
      { city: "Kendall", slug: "sell-kendall", branchIds: ["kendall"] },
    ],
  },
  {
    county: "Palm Beach County",
    cities: [
      { city: "Boca Raton", slug: "sell-boca-raton", branchIds: ["boca-raton"] },
      { city: "Delray Beach", slug: "sell-delray-beach", branchIds: ["delray-beach"] },
      { city: "Boynton Beach", slug: "sell-boynton-beach", branchIds: ["boynton-beach"] },
      { city: "Wellington", slug: "sell-wellington", branchIds: ["wellington"] },
      { city: "Royal Palm Beach", slug: "sell-royal-palm-beach", branchIds: ["royal-palm-beach"] },
      { city: "Palm Beach Gardens", slug: "sell-palm-beach-gardens", branchIds: ["palm-beach-gardens"] },
    ],
  },
];

const branches = new Map((urgOffices.officialBranches as Branch[]).map((b) => [b.id, b]));

export default function ServiceAreasPage() {
  const url = `${SITE}/service-areas`;
  const allCities = COVERAGE.flatMap((c) => c.cities);

  return (
    <>
      <Helmet>
        <title>Service Areas | Carlos Uzcategui, Weston FL</title>
        <meta name="description" content="Carlos Uzcategui represents sellers and buyers from the United Realty Group Weston office across Broward, Miami-Dade and Palm Beach. Find your city." />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content="Service Areas | Carlos Uzcategui, United Realty Group" />
        <meta property="og:description" content="Real estate representation from Weston across the South Florida cities with a United Realty Group office." />
        <meta property="og:image" content={`${SITE}/images/og-default.png`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <JsonLd id="service-areas-breadcrumb" data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Service areas", item: url },
        ],
      }} />
      <JsonLd id="service-areas-list" data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Carlos Uzcategui service areas",
        itemListElement: allCities.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${c.city}, FL`,
          url: `${SITE}/${c.slug}`,
        })),
      }} />

      <main id="main-content" className="min-h-screen bg-white-soft pb-20 lg:pb-0">
        <Navbar />

        <section className="bg-navy-deep px-6 pt-32 pb-12 text-center md:pt-36">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Service Areas · South Florida</p>
          <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-white md:text-5xl" style={{ textWrap: "balance" }}>
            Based in Weston, working across{" "}
            <em className="italic text-gold">the United Realty Group office cities.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-white/65">
            Carlos Uzcategui's license is held at the United Realty Group Weston office. From there he represents sellers and buyers in every South Florida city where the brokerage has an office, with local pricing from official city data for each one.
          </p>
        </section>

        <section className="bg-ivory py-14">
          <div className="mx-auto max-w-5xl px-6">
            <CarlosOfficeCard city="Weston" officeId="weston" officeOnly />
          </div>
        </section>

        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-5xl px-6">
            {COVERAGE.map((group) => (
              <div key={group.county} className="mb-12 last:mb-0">
                <h2 className="font-serif text-3xl text-navy-deep">{group.county}</h2>
                <ul className="mt-6 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
                  {group.cities.map((c) => {
                    const cityBranches = c.branchIds.map((id) => branches.get(id)).filter((b): b is Branch => Boolean(b));
                    return (
                      <li key={c.slug} className="bg-white p-6">
                        <Link to={`/${c.slug}`} className="font-serif text-xl text-navy-deep underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
                          Real estate agent in {c.city}
                        </Link>
                        {cityBranches.map((b) => (
                          <p key={b.id} className="mt-2 flex items-start gap-2 font-sans text-xs leading-relaxed text-ink-primary/65">
                            <MapPin size={13} className="mt-0.5 flex-shrink-0 text-gold" />
                            <span>
                              {b.id === "weston" ? `Carlos's office: ${CARLOS_OFFICE.display}` : `URG ${b.name}: ${b.address}`}
                              {b.status === "opening-soon" ? " (opening soon)" : ""}
                            </span>
                          </p>
                        ))}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <p className="mt-10 max-w-3xl font-sans text-xs leading-relaxed text-ink-primary/65">
              Office addresses from the United Realty Group office directory (urgfl.com/office-locations). There is no office in Miramar or Davie; Carlos serves both from Weston. United Realty Group also has an office in Orlando and branches in San Antonio, Texas and Greensboro, North Carolina; Carlos's practice covers Miami-Dade, Broward and Palm Beach counties. For other South Florida cities, see the <Link to="/sell" className="underline underline-offset-4 hover:text-gold-ink">seller hub</Link>.
            </p>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA />
      </main>
    </>
  );
}
