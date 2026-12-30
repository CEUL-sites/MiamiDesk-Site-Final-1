// Official city-level market statistics — Florida REALTORS®/MIAMI REALTORS®
// "Local Residential Market Metrics" Q3 2026 quarterly city reports for
// Miami-Dade, Broward and Palm Beach counties (Municipalities and CDPs; data
// released Friday, October 16, 2026; next quarterly data release is TBD).
// Median closed-sale prices, median days to contract (Median Time to Contract)
// and months supply are transcribed verbatim from the official county city
// reports, single-family and townhouse/condo segments alike.
// ytdClosedSales retains historical totals used only for display ordering.

export const MARKET_STATS_PERIOD = "Q3 2026";

// Q3 2026 city-level reports verified for both segments in all three counties.
// Keep the prior-period export for historical references elsewhere.
export const PRIOR_STATS_PERIOD = "Q2 2026";

/** The report period a given county+segment's figures are actually sourced from. */
export function segmentPeriod(
  county: CityMarketStats["county"],
  segment: "singleFamily" | "condoTownhome",
): string {
  return MARKET_STATS_PERIOD;
}

export interface SegmentStats {
  /** Median closed-sale price, USD */
  medianSalePrice: number;
  /** Months of supply of inventory */
  monthsSupply: number;
  /** Median days from listing to contract */
  medianDaysToContract: number;
  /** Year-to-date closed sales */
  ytdClosedSales: number;
}

export interface CityMarketStats {
  county: "Miami-Dade" | "Broward" | "Palm Beach";
  singleFamily?: SegmentStats;
  condoTownhome?: SegmentStats;
}

const s = (
  medianSalePrice: number,
  monthsSupply: number,
  medianDaysToContract: number,
  ytdClosedSales: number,
): SegmentStats => ({ medianSalePrice, monthsSupply, medianDaysToContract, ytdClosedSales });

export const CITY_MARKET_STATS: Record<string, CityMarketStats> = {
  // ── Miami-Dade County ────────────────────────────────────────────────
  // ytdClosedSales retained from prior period for lead-segment logic only (not displayed)
  "Miami":              { county: "Miami-Dade", singleFamily: s(815_070, 6.1, 45, 373), condoTownhome: s(555_000, 16.8, 94, 849) },
  "Miami Beach":        { county: "Miami-Dade", singleFamily: s(3_300_000, 7.8, 91, 79), condoTownhome: s(495_000, 12.7, 91, 536) },
  "Coral Gables":       { county: "Miami-Dade", singleFamily: s(2_150_000, 4.5, 42, 129), condoTownhome: s(597_500, 7, 85, 71) },
  "Aventura":           { county: "Miami-Dade", condoTownhome: s(445_000, 16.8, 119, 262) },
  "Sunny Isles Beach":  { county: "Miami-Dade", condoTownhome: s(650_000, 18.9, 115, 221) },
  "Bal Harbour":        { county: "Miami-Dade", condoTownhome: s(2_087_500, 12.5, 46, 45) },
  "Key Biscayne":       { county: "Miami-Dade", singleFamily: s(5_000_000, 10.2, 111, 16), condoTownhome: s(1_400_000, 7.4, 60, 63) },
  "Doral":              { county: "Miami-Dade", singleFamily: s(1_010_000, 6.3, 49, 89), condoTownhome: s(489_000, 7.8, 74, 160) },
  "Kendall":            { county: "Miami-Dade", singleFamily: s(1_200_000, 3.6, 41, 102), condoTownhome: s(340_000, 5.7, 47, 124) },
  "Hialeah":            { county: "Miami-Dade", singleFamily: s(570_000, 5.3, 34, 142), condoTownhome: s(269_900, 5.9, 45, 145) },
  "Homestead":          { county: "Miami-Dade", singleFamily: s(525_000, 6.4, 51, 130), condoTownhome: s(325_000, 12.2, 70, 108) },
  "North Miami":        { county: "Miami-Dade", singleFamily: s(567_500, 6.5, 59, 62), condoTownhome: s(180_000, 25.2, 69, 46) },
  "North Miami Beach":  { county: "Miami-Dade", singleFamily: s(475_000, 7.8, 63, 50), condoTownhome: s(240_000, 18.3, 123, 49) },
  "Miami Lakes":        { county: "Miami-Dade", singleFamily: s(900_000, 5.8, 39, 37), condoTownhome: s(352_500, 4.3, 64, 35) },
  "South Miami":        { county: "Miami-Dade", singleFamily: s(1_485_000, 3.7, 44, 34) },
  "Pinecrest":          { county: "Miami-Dade", singleFamily: s(2_925_000, 6.3, 40, 63) },
  "Surfside":           { county: "Miami-Dade", singleFamily: s(1_457_500, 3.5, 54, 18), condoTownhome: s(1_190_000, 13.6, 62, 30) },

  // ── Broward County ───────────────────────────────────────────────────
  "Fort Lauderdale":    { county: "Broward", singleFamily: s(720_000, 6, 50, 493), condoTownhome: s(500_000, 10.5, 102, 577) },
  "Hollywood":          { county: "Broward", singleFamily: s(550_000, 5.1, 52, 324), condoTownhome: s(269_500, 13.5, 85, 258) },
  "Pembroke Pines":     { county: "Broward", singleFamily: s(685_000, 3.2, 33, 283), condoTownhome: s(220_000, 7.5, 67, 261) },
  "Coral Springs":      { county: "Broward", singleFamily: s(705_000, 2.4, 23, 268), condoTownhome: s(236_250, 10.8, 56, 125) },
  "Miramar":            { county: "Broward", singleFamily: s(650_000, 4.1, 37, 255), condoTownhome: s(370_000, 7.8, 70, 102) },
  "Plantation":         { county: "Broward", singleFamily: s(695_000, 3.6, 30, 209), condoTownhome: s(266_000, 8.6, 68, 119) },
  "Pompano Beach":      { county: "Broward", singleFamily: s(507_500, 4.6, 67, 199), condoTownhome: s(275_000, 9.1, 86, 340) },
  "Weston":             { county: "Broward", singleFamily: s(900_000, 4.1, 46, 173), condoTownhome: s(444_500, 8.3, 43, 72) },
  "Sunrise":            { county: "Broward", singleFamily: s(525_000, 2.6, 31, 162), condoTownhome: s(155_000, 10.1, 79, 199) },
  "Hallandale Beach":   { county: "Broward", singleFamily: s(529_000, 9.7, 68, 18), condoTownhome: s(244_950, 19, 97, 196) },
  // Added 2026-12-19 for the URG coverage-city pages, transcribed from the same
  // Q3 2026 Broward city reports (SF closed sales column used for ytdClosedSales).
  "Cooper City":        { county: "Broward", singleFamily: s(675_000, 2.8, 23, 89), condoTownhome: s(400_000, 3.6, 36, 13) },
  "Davie":              { county: "Broward", singleFamily: s(810_000, 3.5, 31, 158), condoTownhome: s(270_000, 6.9, 44, 110) },
  "Tamarac":            { county: "Broward", singleFamily: s(375_000, 4.6, 52, 133), condoTownhome: s(158_500, 8.7, 81, 150) },
  "Lighthouse Point":   { county: "Broward", singleFamily: s(1_510_000, 4.5, 55, 46), condoTownhome: s(167_000, 8.7, 99, 27) },

  // ── Palm Beach County ────────────────────────────────────────────────
  "West Palm Beach":    { county: "Palm Beach", singleFamily: s(599_500, 4.1, 59, 345), condoTownhome: s(316_000, 8, 77, 293) },
  "Boca Raton":         { county: "Palm Beach", singleFamily: s(1_410_000, 3.4, 26, 302), condoTownhome: s(569_000, 7.4, 79, 266) },
  "Palm Beach":         { county: "Palm Beach", singleFamily: s(12_000_000, 8.6, 115, 51), condoTownhome: s(1_600_000, 6.3, 119, 156) },
  // Added 2026-12-19 for the URG coverage-city pages, transcribed from the same
  // Q3 2026 Palm Beach city reports. Royal Palm Beach and Wellington are filed
  // as "(Village)" in the report.
  "Boynton Beach":      { county: "Palm Beach", singleFamily: s(428_500, 3.8, 38, 152), condoTownhome: s(223_500, 7.4, 78, 136) },
  "Delray Beach":       { county: "Palm Beach", singleFamily: s(760_000, 4.7, 32, 126), condoTownhome: s(320_000, 5.7, 51, 139) },
  "Palm Beach Gardens": { county: "Palm Beach", singleFamily: s(1_000_000, 3.3, 57, 219), condoTownhome: s(400_000, 3.7, 55, 141) },
  "Royal Palm Beach":   { county: "Palm Beach", singleFamily: s(535_000, 3.3, 39, 104), condoTownhome: s(272_500, 4.7, 38, 51) },
  "Wellington":         { county: "Palm Beach", singleFamily: s(755_000, 5.0, 44, 188), condoTownhome: s(385_000, 7.0, 78, 39) },
};

// Neighborhoods the MLS reports under their parent municipality.
export const STATS_AREA_ALIASES: Record<string, string> = {
  "Brickell": "Miami",
  "Coconut Grove": "Miami",
  "Downtown Miami": "Miami",
};

export interface CityStatsLookup {
  /** The municipality the figures are reported for (alias-resolved). */
  dataCity: string;
  /** True when `area` is a neighborhood reported under a parent city. */
  isParentCityData: boolean;
  stats: CityMarketStats;
}

export function getCityMarketStats(area: string): CityStatsLookup | null {
  const trimmed = area.trim();
  const dataCity = STATS_AREA_ALIASES[trimmed] ?? trimmed;
  const stats = CITY_MARKET_STATS[dataCity];
  if (!stats) return null;
  return { dataCity, isParentCityData: dataCity !== trimmed, stats };
}
