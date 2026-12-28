import type { AiDeskIntent } from "./aiDeskIntentRouter";
import type { TaxEstimate } from "../../../src/lib/propertyTax";
import { placeFilter } from "./listingSearch";
import { median } from "./mlsCity";
import { taxEstimate } from "./propertyTax";

const getBridgeToken = () => (process.env.BRIDGE_API_TOKEN ?? "").trim();
const getBridgeBase = () => {
  const dataset = (process.env.BRIDGE_DATASET_ID ?? process.env.BRIDGE_DATASET ?? "miamire").trim();
  return (process.env.BRIDGE_BASE_URL ?? `https://api.bridgedataoutput.com/api/v2/OData/${dataset}/Property`).trim();
};

type BridgeRecord = Record<string, unknown>;

export type SafeMlsRecord = {
  mlsNumber?: string;
  address?: string;
  city?: string;
  subdivision?: string;
  propertyType?: string;
  status?: string;
  listPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  daysOnMarket?: number;
  tax?: TaxEstimate;
};

export type AiMlsContext = {
  used: boolean;
  available: boolean;
  contextType: AiDeskIntent["mlsNeed"];
  city?: string;
  records: SafeMlsRecord[];
  summary: string;
  disclaimer: string;
};

const DISCLAIMER =
  "MLS information is deemed reliable but not guaranteed and is subject to change, prior sale, withdrawal, price change, correction, or MLS update. Carlos can verify the details directly. Estimated property tax is the list price multiplied by the county average rate: rates may vary within a county, and it does not include all non-ad valorem assessments, or exemptions, discounts and other tax benefits, including the transfer of a homestead assessment difference.";

const NO_DATA =
  "I do not have confirmed MLS data for that request at this moment. Carlos can review the MLS directly and respond with verified information.";

const escapeOData = (value: string) => value.replace(/'/g, "''");

const numericFilter = (field: string, value?: number, operator: "ge" | "le" = "ge") =>
  value && Number.isFinite(value) ? `${field} ${operator} ${Math.round(value)}` : undefined;

/** Below this, a commercial or land "sale" is nearly always a space, lot or dock for rent, listed at its rent. */
const LOWEST_SALE_PRICE = 50_000;

const buildFilters = (intent: AiDeskIntent, status: string, propertyType: string, homeKind?: string) => {
  const filters = [`StandardStatus eq '${escapeOData(status)}'`];

  if (intent.city) filters.push(placeFilter(intent.city));
  // Homes unless the visitor asked for something else, so no shop, office or land comes up for "homes in Miami Lakes".
  filters.push(`PropertyType eq '${escapeOData(propertyType)}'`);
  if (homeKind) filters.push(`PropertySubType eq '${escapeOData(homeKind)}'`);

  const saleOnly = !propertyType.startsWith("Residential") && !intent.toRent && !(intent.budgetMax && intent.budgetMax <= LOWEST_SALE_PRICE);
  const min = numericFilter("ListPrice", intent.budgetMin ?? (saleOnly ? LOWEST_SALE_PRICE : undefined), "ge");
  const max = numericFilter("ListPrice", intent.budgetMax, "le");
  if (min) filters.push(min);
  if (max) filters.push(max);

  return filters.join(" and ");
};

const toNumber = (value: unknown) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const toStringValue = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : undefined);

export const sanitizeRecord = (record: BridgeRecord): SafeMlsRecord => ({
  mlsNumber: toStringValue(record.ListingId),
  address: toStringValue(record.UnparsedAddress),
  city: toStringValue(record.City),
  subdivision: toStringValue(record.MLSAreaMajor),
  propertyType: toStringValue(record.PropertySubType) ?? toStringValue(record.PropertyType),
  status: toStringValue(record.StandardStatus),
  listPrice: toNumber(record.ListPrice),
  bedrooms: toNumber(record.BedroomsTotal),
  bathrooms: toNumber(record.BathroomsTotalInteger) ?? toNumber(record.BathroomsTotalDecimal),
  squareFeet: toNumber(record.LivingArea),
  daysOnMarket: toNumber(record.DaysOnMarket),
  // A rent is not a price to estimate property tax from.
  tax: taxEstimate(record.CountyOrParish, /lease|rent/i.test(String(record.PropertyType)) || (/^(?:Commercial|Land)/.test(String(record.PropertyType)) && Number(record.ListPrice) < LOWEST_SALE_PRICE) ? undefined : record.ListPrice),
});

export const describeRecords = (records: SafeMlsRecord[]) => {
  if (records.length === 0) return NO_DATA;

  return records
    .map((record, index) => {
      const facts = [
        `${index + 1}. ${record.status ?? "Status not shown"}`,
        record.address ? `address: ${record.address}` : undefined,
        record.city ? `city: ${record.city}` : undefined,
        record.subdivision ? `area: ${record.subdivision}` : undefined,
        record.propertyType ? `type: ${record.propertyType}` : undefined,
        record.listPrice ? `list price: $${record.listPrice.toLocaleString()}` : undefined,
        record.bedrooms ? `${record.bedrooms} beds` : undefined,
        record.bathrooms ? `${record.bathrooms} baths` : undefined,
        record.squareFeet ? `${record.squareFeet.toLocaleString()} sq ft` : undefined,
        record.daysOnMarket ? `${record.daysOnMarket} days on market` : undefined,
        record.tax?.annual ? `estimated property tax: $${Math.round(record.tax.annual).toLocaleString("en-US")} a year` : undefined,
        record.tax ? `${record.tax.county ?? "county"} property tax estimator: ${record.tax.url}` : undefined,
      ].filter(Boolean);
      return facts.join("; ");
    })
    .join("\n");
};

const SHOWN = 3;
/** The largest page the MLS returns; the site's own city figures use the same sample. */
const SAMPLE = 200;
const LOOKUP_MS = 8_000;

/** The homes priced closest to the middle of the sample, or to the start of its top tenth. */
export const typicalHomes = (records: SafeMlsRecord[], luxury = false) => {
  const priced = records.filter((record) => record.listPrice);
  const prices = priced.map((record) => record.listPrice as number).sort((a, b) => a - b);
  const middle = (luxury ? prices[Math.floor(prices.length * 0.9)] : median(prices)) ?? 0;
  const distance = (record: SafeMlsRecord) => Math.abs((record.listPrice as number) - middle);
  return priced.sort((a, b) => distance(a) - distance(b)).slice(0, SHOWN);
};

const statusesForIntent = (intent: AiDeskIntent) => {
  if (intent.mlsNeed === "seller_context") return ["Active", "Pending"];
  if (intent.mlsNeed === "buyer_search" || intent.mlsNeed === "investor_context") return ["Active"];
  if (intent.mlsNeed === "general_market") return ["Active"];
  return [];
};

export const getBridgeMlsContextForAi = async (intent: AiDeskIntent): Promise<AiMlsContext> => {
  // Sellers are never shown other owners' active or pending listing prices
  // (the prompt rule alone did not hold when the context carried them). The
  // desk answers sellers from the published, sourced city figures instead.
  if (intent.mlsNeed === "seller_context") {
    return {
      used: false,
      available: false,
      contextType: intent.mlsNeed,
      city: intent.city,
      records: [],
      summary: "Seller conversation: no listing lookup. Use the sourced city figures in the website knowledge and offer the Private Seller Strategy Review.",
      disclaimer: DISCLAIMER,
    };
  }
  if (intent.mlsNeed === "none" || !intent.city) {
    return { used: false, available: false, contextType: intent.mlsNeed, city: intent.city, records: [], summary: "No MLS lookup needed yet.", disclaimer: DISCLAIMER };
  }

  const token = getBridgeToken();
  if (!token) {
    return { used: true, available: false, contextType: intent.mlsNeed, city: intent.city, records: [], summary: NO_DATA, disclaimer: DISCLAIMER };
  }

  const selectedFields = [
    "ListingId",
    "ListingKey",
    "UnparsedAddress",
    "City",
    "CountyOrParish",
    "PostalCode",
    "ListPrice",
    "BedroomsTotal",
    "BathroomsTotalInteger",
    "BathroomsTotalDecimal",
    "LivingArea",
    "PropertyType",
    "PropertySubType",
    "StandardStatus",
    "DaysOnMarket",
    "MLSAreaMajor",
  ].join(",");

  // "Under $700k" starts at $700k and goes down. Anything else starts in the middle of what matches: with the
  // highest price first, "homes in West Palm Beach" was answered with an $85,000,000 penthouse.
  const onlyMaximum = Boolean(intent.budgetMax && !intent.budgetMin);
  const luxury = Boolean(intent.luxury && !intent.budgetMin && !intent.budgetMax);
  // One limit for both lookups, so the reply still fits in the page's own time limit.
  const signal = AbortSignal.timeout(LOOKUP_MS);
  /** Null when the MLS did not answer: that is not the same as having no match. */
  const lookUp = async (propertyType: string, homeKind?: string) => {
    const records: SafeMlsRecord[] = [];
    let answered = false;
    for (const status of statusesForIntent(intent)) {
      const params = new URLSearchParams({
        $filter: buildFilters(intent, status, propertyType, homeKind),
        $orderby: onlyMaximum ? "ListPrice desc" : "ModificationTimestamp desc",
        $top: String(onlyMaximum ? SHOWN : SAMPLE),
        $select: selectedFields,
      });

      try {
        const response = await fetch(`${getBridgeBase()}?${params.toString()}`, {
          headers: { Authorization: `Bearer ${token}` },
          signal,
        });
        if (!response.ok) {
          console.error(`[ai-desk] Bridge MLS lookup failed with status ${response.status}`);
          continue;
        }

        const data = await response.json();
        const value = Array.isArray(data?.value) ? data.value : [];
        records.push(...value.map((record: BridgeRecord) => sanitizeRecord(record)));
        answered = true;
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown Bridge lookup error";
        console.error("[ai-desk] Bridge MLS lookup error:", message);
      }
    }
    if (!answered) return null;
    return onlyMaximum ? records.slice(0, SHOWN) : typicalHomes(records, luxury);
  };

  const propertyType = intent.propertyType ?? "Residential";
  const kindAsked = intent.homeKind ?? (propertyType === "Residential Income" ? "multi-unit property" : undefined);
  const first = await lookUp(propertyType, intent.homeKind);
  // Nothing of that kind: other homes may still help, if the reply says that is what they are.
  const others = first?.length === 0 && kindAsked ? await lookUp("Residential") : null;
  const limitedRecords = (first?.length ? first : others) ?? [];
  const notes = [
    others?.length ? `No match was found for the kind of home asked for (${kindAsked}). These are other kinds: say so.` : "",
    onlyMaximum
      ? ""
      : `These homes sit ${luxury ? "in the upper part" : "in the middle"} of current asking prices for this request; many others cost less or more. Never give an average, median or price range worked out from them.`,
    intent.budgetMin || intent.budgetMax ? "" : "No price limit was used in this search. If the visitor gave one, say these homes may not fit it; if not, ask for the price range.",
  ].filter(Boolean);
  const summary = limitedRecords.length ? [describeRecords(limitedRecords), ...notes].join("\n") : NO_DATA;

  return {
    used: true,
    available: limitedRecords.length > 0,
    contextType: intent.mlsNeed,
    city: intent.city,
    records: limitedRecords,
    summary,
    disclaimer: DISCLAIMER,
  };
};
