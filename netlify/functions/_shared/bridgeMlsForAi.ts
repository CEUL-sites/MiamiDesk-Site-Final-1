import type { AiDeskIntent } from "./aiDeskIntentRouter";
import type { TaxEstimate } from "../../../src/lib/propertyTax";
import { placeFilter } from "./listingSearch";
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
  listingPhotoUrl?: string;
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

const buildFilters = (intent: AiDeskIntent, status: string) => {
  const filters = [`StandardStatus eq '${escapeOData(status)}'`];

  if (intent.city) filters.push(placeFilter(intent.city));
  if (intent.propertyType) filters.push(`PropertyType eq '${escapeOData(intent.propertyType)}'`);

  const min = numericFilter("ListPrice", intent.budgetMin, "ge");
  const max = numericFilter("ListPrice", intent.budgetMax, "le");
  if (min) filters.push(min);
  if (max) filters.push(max);

  return filters.join(" and ");
};

const pickPhotoUrl = (media: unknown) => {
  if (!Array.isArray(media)) return undefined;
  const first = media.find((item) => item && typeof item === "object") as BridgeRecord | undefined;
  const url = first?.MediaURL ?? first?.MediaUrl ?? first?.ThumbnailURL ?? first?.ThumbnailUrl;
  return typeof url === "string" ? url : undefined;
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
  propertyType: toStringValue(record.PropertyType),
  status: toStringValue(record.StandardStatus),
  listPrice: toNumber(record.ListPrice),
  bedrooms: toNumber(record.BedroomsTotal),
  bathrooms: toNumber(record.BathroomsTotalInteger) ?? toNumber(record.BathroomsTotalDecimal),
  squareFeet: toNumber(record.LivingArea),
  daysOnMarket: toNumber(record.DaysOnMarket),
  // A rent is not a price to estimate property tax from.
  tax: taxEstimate(record.CountyOrParish, /lease|rent/i.test(String(record.PropertyType)) ? undefined : record.ListPrice),
  listingPhotoUrl: pickPhotoUrl(record.Media),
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
    "StandardStatus",
    "DaysOnMarket",
    "MLSAreaMajor",
    "Media",
  ].join(",");

  const records: SafeMlsRecord[] = [];

  for (const status of statusesForIntent(intent)) {
    const params = new URLSearchParams({
      $filter: buildFilters(intent, status),
      $orderby: "ListPrice desc",
      $top: "3",
      $select: selectedFields,
    });

    try {
      const response = await fetch(`${getBridgeBase()}?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        console.error(`[ai-desk] Bridge MLS lookup failed with status ${response.status}`);
        continue;
      }

      const data = await response.json();
      const value = Array.isArray(data?.value) ? data.value : [];
      records.push(...value.map((record: BridgeRecord) => sanitizeRecord(record)));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown Bridge lookup error";
      console.error("[ai-desk] Bridge MLS lookup error:", message);
    }
  }

  const limitedRecords = records.slice(0, 4);
  const summary = describeRecords(limitedRecords);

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
