/**
 * Estimated property tax for a Florida home shown for sale, section 689.261(3), Florida Statutes
 * (in force February 1, 2027): list price x the county's average tax rate / 1,000.
 *
 * Rates and county links come from the Florida Department of Revenue and change every December:
 * update floridaTaxRates.json and TAX_RATE_YEAR in src/lib/propertyTax.ts together.
 * The current owner's assessment or tax bill is never used and never sent to the browser.
 */
import type { TaxEstimate } from "../../../src/lib/propertyTax";
import rates from "./floridaTaxRates.json";

interface CountyRate { name: string; rate: number; url: string; homepage?: boolean }
const COUNTIES = rates.counties as Record<string, CountyRate>;

function countyRate(value: unknown): CountyRate | undefined {
  const id = String(value ?? "").toLowerCase().replace(/\bcounty\b/, "").replace(/\bsaint\b/, "st").replace(/[^a-z]/g, "");
  const key = id === "dade" ? "miamidade" : id;
  return Object.hasOwn(COUNTIES, key) ? COUNTIES[key] : undefined;
}

/** Without a known county or sale price there is no figure, only the link to an official estimator. */
export function taxEstimate(county: unknown, listPrice: unknown): TaxEstimate {
  const found = countyRate(county);
  if (!found) return { url: rates.source };
  const price = typeof listPrice === "number" ? listPrice : Number(listPrice ?? 0);
  return {
    county: found.name,
    url: found.url,
    ...(found.homepage ? { homepage: true } : {}),
    ...(Number.isFinite(price) && price > 0 ? { annual: Math.round((price * found.rate) / 10) / 100 } : {}),
  };
}
