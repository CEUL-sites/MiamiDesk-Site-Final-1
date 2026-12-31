/**
 * Contextual cross-links between the city seller pages.
 *
 * The footer already links every city sitewide, but sitewide boilerplate links
 * carry little topical weight. These in-content links between geographically
 * adjacent markets build a proper hub-and-spoke topical cluster: each /sell-<city>
 * page passes relevance to its neighbours, lifting the whole set in local search.
 */

type CityMeta = { slug: string; label: string };

const CITY: Record<string, CityMeta> = {
  "sell-miami":            { slug: "sell-miami",            label: "Miami" },
  "sell-brickell":         { slug: "sell-brickell",         label: "Brickell" },
  "sell-downtown-miami":   { slug: "sell-downtown-miami",   label: "Downtown Miami" },
  "sell-coral-gables":     { slug: "sell-coral-gables",     label: "Coral Gables" },
  "sell-doral":            { slug: "sell-doral",            label: "Doral" },
  "sell-kendall":          { slug: "sell-kendall",          label: "Kendall" },
  "sell-aventura":         { slug: "sell-aventura",         label: "Aventura" },
  "sell-north-miami":      { slug: "sell-north-miami",      label: "North Miami" },
  "sell-hallandale-beach": { slug: "sell-hallandale-beach", label: "Hallandale Beach" },
  "sell-weston":           { slug: "sell-weston",           label: "Weston" },
  "sell-fort-lauderdale":  { slug: "sell-fort-lauderdale",  label: "Fort Lauderdale" },
  "sell-pompano-beach":    { slug: "sell-pompano-beach",    label: "Pompano Beach" },
  "sell-coral-springs":    { slug: "sell-coral-springs",    label: "Coral Springs" },
  "sell-pembroke-pines":   { slug: "sell-pembroke-pines",   label: "Pembroke Pines" },
  "sell-plantation":       { slug: "sell-plantation",       label: "Plantation" },
  "sell-sunrise":          { slug: "sell-sunrise",          label: "Sunrise" },
  "sell-boca-raton":       { slug: "sell-boca-raton",       label: "Boca Raton" },
  "sell-boynton-beach":    { slug: "sell-boynton-beach",    label: "Boynton Beach" },
  "sell-cooper-city":      { slug: "sell-cooper-city",      label: "Cooper City" },
  "sell-davie":            { slug: "sell-davie",            label: "Davie" },
  "sell-delray-beach":     { slug: "sell-delray-beach",     label: "Delray Beach" },
  "sell-hialeah":          { slug: "sell-hialeah",          label: "Hialeah" },
  "sell-lighthouse-point": { slug: "sell-lighthouse-point", label: "Lighthouse Point" },
  "sell-miramar":          { slug: "sell-miramar",          label: "Miramar" },
  "sell-palm-beach-gardens": { slug: "sell-palm-beach-gardens", label: "Palm Beach Gardens" },
  "sell-royal-palm-beach": { slug: "sell-royal-palm-beach", label: "Royal Palm Beach" },
  "sell-tamarac":          { slug: "sell-tamarac",          label: "Tamarac" },
  "sell-wellington":       { slug: "sell-wellington",       label: "Wellington" },
};

// Geographic adjacency — each market links to 3-4 nearby markets.
const ADJACENCY: Record<string, string[]> = {
  "sell-miami":            ["sell-brickell", "sell-downtown-miami", "sell-coral-gables", "sell-kendall"],
  "sell-brickell":         ["sell-downtown-miami", "sell-miami", "sell-coral-gables", "sell-north-miami"],
  "sell-downtown-miami":   ["sell-brickell", "sell-miami", "sell-north-miami", "sell-coral-gables"],
  "sell-coral-gables":     ["sell-miami", "sell-brickell", "sell-kendall", "sell-doral"],
  "sell-doral":            ["sell-hialeah", "sell-miami", "sell-coral-gables", "sell-kendall", "sell-weston"],
  "sell-kendall":          ["sell-miami", "sell-coral-gables", "sell-doral", "sell-brickell"],
  "sell-aventura":         ["sell-north-miami", "sell-hallandale-beach", "sell-miami", "sell-fort-lauderdale"],
  "sell-north-miami":      ["sell-aventura", "sell-miami", "sell-downtown-miami", "sell-hallandale-beach"],
  "sell-hallandale-beach": ["sell-aventura", "sell-fort-lauderdale", "sell-pompano-beach", "sell-north-miami"],
  "sell-weston":           ["sell-davie", "sell-cooper-city", "sell-plantation", "sell-sunrise", "sell-pembroke-pines", "sell-coral-springs"],
  "sell-fort-lauderdale":  ["sell-plantation", "sell-sunrise", "sell-pompano-beach", "sell-hallandale-beach"],
  "sell-pompano-beach":    ["sell-lighthouse-point", "sell-fort-lauderdale", "sell-coral-springs", "sell-boca-raton"],
  "sell-coral-springs":    ["sell-tamarac", "sell-sunrise", "sell-plantation", "sell-pompano-beach", "sell-boca-raton"],
  "sell-pembroke-pines":   ["sell-miramar", "sell-weston", "sell-cooper-city", "sell-plantation", "sell-hallandale-beach", "sell-fort-lauderdale"],
  "sell-plantation":       ["sell-davie", "sell-sunrise", "sell-weston", "sell-fort-lauderdale", "sell-coral-springs"],
  "sell-sunrise":          ["sell-plantation", "sell-weston", "sell-coral-springs", "sell-fort-lauderdale"],
  "sell-boca-raton":       ["sell-delray-beach", "sell-boynton-beach", "sell-lighthouse-point", "sell-coral-springs"],
  "sell-boynton-beach":    ["sell-delray-beach", "sell-boca-raton", "sell-wellington", "sell-royal-palm-beach"],
  "sell-cooper-city":      ["sell-davie", "sell-weston", "sell-pembroke-pines", "sell-miramar", "sell-plantation", "sell-tamarac"],
  "sell-davie":            ["sell-cooper-city", "sell-plantation", "sell-weston", "sell-pembroke-pines"],
  "sell-delray-beach":     ["sell-boca-raton", "sell-boynton-beach", "sell-wellington", "sell-lighthouse-point"],
  "sell-hialeah":          ["sell-doral", "sell-miami", "sell-kendall", "sell-pembroke-pines"],
  "sell-lighthouse-point": ["sell-pompano-beach", "sell-boca-raton", "sell-fort-lauderdale", "sell-coral-springs"],
  "sell-miramar":          ["sell-pembroke-pines", "sell-cooper-city", "sell-weston", "sell-hallandale-beach"],
  "sell-palm-beach-gardens": ["sell-royal-palm-beach", "sell-wellington", "sell-boynton-beach", "sell-delray-beach"],
  "sell-royal-palm-beach": ["sell-wellington", "sell-palm-beach-gardens", "sell-boynton-beach", "sell-delray-beach"],
  "sell-tamarac":          ["sell-coral-springs", "sell-sunrise", "sell-plantation", "sell-lighthouse-point"],
  "sell-wellington":       ["sell-royal-palm-beach", "sell-palm-beach-gardens", "sell-boynton-beach", "sell-delray-beach"],
};

/** The neighbouring city seller pages for one page, by slug. */
export function nearbyMarkets(current: string): CityMeta[] {
  return (ADJACENCY[current] ?? []).map((slug) => CITY[slug]).filter(Boolean);
}
