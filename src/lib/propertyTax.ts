/** Words for the estimated property tax beside every Florida home for sale (section 689.261, Florida Statutes). */
import { formatPrice } from "./format";

export interface TaxEstimate {
  /** Absent when the MLS record does not name a Florida county. */
  county?: string;
  /** Dollars a year. Absent without a county or a price; the link is then shown alone. */
  annual?: number;
  /** The county property appraiser's tax estimator, or the state's list of them. */
  url: string;
  /** The county has no working estimator, so `url` is the property appraiser's home page. */
  homepage?: boolean;
}

/** Year of the rates in netlify/functions/_shared/floridaTaxRates.json. */
export const TAX_RATE_YEAR = 2026;

export function taxAmount(tax: TaxEstimate, lang: "en" | "es"): string {
  if (!tax.annual) return "";
  return lang === "es" ? `${formatPrice(tax.annual)} al año` : `${formatPrice(tax.annual)} a year`;
}

export function taxLinkText(tax: TaxEstimate, lang: "en" | "es"): string {
  if (!tax.county) return lang === "es" ? "Calculadoras de impuestos por condado" : "County tax estimators";
  if (tax.homepage) return lang === "es" ? `Tasador de propiedades de ${tax.county}` : `${tax.county} property appraiser`;
  return lang === "es" ? `Calculadora de impuestos de ${tax.county}` : `${tax.county} tax estimator`;
}

export const TAX_LABEL = { en: "Estimated property tax", es: "Impuesto estimado a la propiedad" };

/** The disclaimer the statute requires wherever the county average rate is used. */
export const TAX_NOTE = {
  en: `Estimated property tax is our calculation, not MLS data: the list price multiplied by the county's ${TAX_RATE_YEAR} average tax rate from the Florida Department of Revenue. Millage rates of the taxing authorities may vary within a county. The estimate does not include all applicable non-ad valorem assessments, or exemptions, discounts and other tax benefits, including the transfer of the homestead assessment difference under section 4, Article VII of the State Constitution. Use the county estimator linked beside each home for a closer figure.`,
  es: `El impuesto estimado a la propiedad es un cálculo nuestro, no un dato del MLS: el precio de lista multiplicado por la tasa promedio de ${TAX_RATE_YEAR} del condado, publicada por el Departamento de Ingresos de Florida. Las tasas de las autoridades fiscales pueden variar dentro de un mismo condado. El cálculo no incluye todos los cargos que no se basan en el valor de la propiedad, ni exenciones, descuentos u otros beneficios fiscales, incluida la transferencia de la diferencia de valoración del homestead según la sección 4 del artículo VII de la Constitución de Florida. Use la calculadora del condado enlazada junto a cada propiedad para obtener una cifra más cercana.`,
};
