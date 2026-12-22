/** Florida documentary stamp tax on the deed of a single-family home (Fla. Stat. 201.02). */
export type DeedCounty = "Broward" | "Miami-Dade";

/** Cents of tax per $100 of price. Miami-Dade's single-family rate is lower; its surtax applies to other property types only. */
const CENTS_PER_100: Record<DeedCounty, number> = { Broward: 70, "Miami-Dade": 60 };

export function deedTax(price: number, county: DeedCounty): number {
  // The tax is charged on each $100 or part of $100.
  return Math.ceil(price / 100) * CENTS_PER_100[county] / 100;
}
