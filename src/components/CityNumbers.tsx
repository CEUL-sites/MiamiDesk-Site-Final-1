import "./service-pages.css";
import "./city-seller.css";
import { getCityMarketStats, segmentPeriod, type SegmentStats } from "../data/cityMarketStats";

// minimumFractionDigits set explicitly: older ICU defaults it to 2 for currency
// and throws RangeError when min > max, which would stop prerendering.
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });

const TEXT = {
  en: {
    title: (place: string, period: string) => `${place} home sales, ${period}`,
    intro: (place: string) => `These are official figures for ${place} as a whole, not for your street. Your home’s condition, updates and location can put its price above or below them.`,
    singleFamily: "Single-family homes", condoTownhome: "Condos and townhomes",
    price: "median sale price", days: "days to contract, median", supply: "months of supply",
    source: (period: string) => `Source: MIAMI REALTORS® ${period} city report, from MLS sales compiled by Florida Realtors®.`,
    parent: (city: string, place: string) => `Figures cover the City of ${city}, which includes ${place}.`,
    supplyNote: "Median means half sold for more and half for less. Months of supply is how long the homes now for sale would last at the average monthly sales of the past 12 months. Information is deemed reliable but not guaranteed.",
  },
  es: {
    title: (place: string, period: string) => `Ventas de vivienda en ${place}, ${period}`,
    intro: (place: string) => `Son cifras oficiales de ${place} en conjunto, no de su calle. El estado, las mejoras y la ubicación de su propiedad pueden situar su precio por encima o por debajo.`,
    singleFamily: "Casas unifamiliares", condoTownhome: "Condominios y townhomes",
    price: "precio mediano de venta", days: "días hasta el contrato, mediana", supply: "meses de inventario",
    source: (period: string) => `Fuente: informe por ciudad de MIAMI REALTORS®, ${period}, con ventas del MLS recopiladas por Florida Realtors®.`,
    parent: (city: string, place: string) => `Las cifras corresponden a la Ciudad de ${city}, que incluye ${place}.`,
    supplyNote: "Mediana significa que la mitad se vendió por más y la mitad por menos. Los meses de inventario indican cuánto durarían las propiedades en venta según el promedio mensual de ventas de los últimos 12 meses. Información considerada confiable, pero no garantizada.",
  },
};

/** "Q3 2026" reads as "tercer trimestre de 2026" in Spanish. */
function periodName(period: string, lang: "en" | "es"): string {
  const [quarter, year] = period.split(" ");
  const names: Record<string, string> = { Q1: "primer", Q2: "segundo", Q3: "tercer", Q4: "cuarto" };
  return lang === "es" && names[quarter] ? `${names[quarter]} trimestre de ${year}` : period;
}

/** "Q3 2026" reads as "July to September 2026" in the English heading. */
function plainPeriod(period: string): string {
  const [quarter, year] = period.split(" ");
  const months: Record<string, string> = { Q1: "January to March", Q2: "April to June", Q3: "July to September", Q4: "October to December" };
  return months[quarter] ? `${months[quarter]} ${year}` : period;
}

/** Official closed-sale figures for one city, by property type. Every number comes from cityMarketStats.ts. */
export function CityNumbers({ area, condo = false, lang = "en" }: { area: string; condo?: boolean; lang?: "en" | "es" }) {
  const found = getCityMarketStats(area);
  if (!found) return null;
  const t = TEXT[lang];
  const { stats, dataCity, isParentCityData } = found;
  const period = periodName(segmentPeriod(stats.county, stats.singleFamily ? "singleFamily" : "condoTownhome"), lang);
  const rows = (condo ? ["condoTownhome", "singleFamily"] as const : ["singleFamily", "condoTownhome"] as const)
    .map((key) => ({ name: t[key], figures: stats[key] }))
    .filter((row): row is { name: string; figures: SegmentStats } => Boolean(row.figures));

  return (
    <section className="cn" aria-labelledby="city-numbers-title">
      <div className="cn-head">
        <h2 id="city-numbers-title" className="sv-title">{t.title(isParentCityData ? dataCity : area, lang === "es" ? period : plainPeriod(period))}</h2>
        <p className="sv-lead">{t.intro(isParentCityData ? dataCity : area)}</p>
      </div>
      {rows.map(({ name, figures }) => (
        <div key={name} className="cn-row">
          <h3>{name}</h3>
          <dl>
            <div><dt>{t.price}</dt><dd>{usd.format(figures.medianSalePrice)}</dd></div>
            <div><dt>{t.days}</dt><dd>{figures.medianDaysToContract}</dd></div>
            <div><dt>{t.supply}</dt><dd>{figures.monthsSupply}</dd></div>
          </dl>
        </div>
      ))}
      <p className="sv-source">{t.source(period)} {isParentCityData && `${t.parent(dataCity, area)} `}{t.supplyNote}</p>
    </section>
  );
}
