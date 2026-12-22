/**
 * Bridge OData request with optional fields.
 *
 * Bridge answers 400 for the whole request when $select names a field the
 * dataset does not have. The brokerage contact, coordinates and opt-out fields
 * vary by dataset, so they are requested as optional: a rejected name is
 * dropped, remembered for this process, and the request is retried.
 */
export type Row = Record<string, unknown>;

const rejected = new Set<string>();
const MAX_RETRIES = 6;

/** Exposed for the verify script only. */
export function resetRejectedFields() {
  rejected.clear();
}

export class BridgeError extends Error {
  constructor(public status: number) {
    super(`Bridge IDX responded ${status}`);
  }
}

export interface BridgeRequest {
  base: string;
  token: string;
  filter: string;
  orderby: string;
  top: number;
  skip?: number;
  count?: boolean;
  required: readonly string[];
  optional: readonly string[];
}

export async function bridgeQuery(fetchImpl: typeof fetch, request: BridgeRequest): Promise<{ rows: Row[]; count: number | null }> {
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    const optional = request.optional.filter((name) => !rejected.has(name));
    const params = new URLSearchParams({
      $filter: request.filter,
      $orderby: request.orderby,
      $top: String(request.top),
      $select: [...request.required, ...optional].join(","),
    });
    if (request.skip) params.set("$skip", String(request.skip));
    if (request.count) params.set("$count", "true");
    const response = await fetchImpl(`${request.base}?${params.toString()}`, {
      headers: { Authorization: `Bearer ${request.token}` },
    });
    if (response.ok) {
      const data = await response.json();
      const count = data?.["@odata.count"];
      return { rows: (data?.value ?? []) as Row[], count: typeof count === "number" ? count : null };
    }
    if (response.status !== 400 || optional.length === 0) throw new BridgeError(response.status);
    const message = await response.text().catch(() => "");
    const named = optional.filter((name) => new RegExp(`\\b${name}\\b`).test(message));
    // When the error names every optional field (an echo of the request) or none, drop them one at a time.
    const drop = named.length > 0 && named.length < optional.length ? named : attempt < MAX_RETRIES - 1 ? [optional[optional.length - 1]] : optional;
    for (const name of drop) rejected.add(name);
    console.warn(`[bridge] dataset rejected optional field(s): ${drop.join(", ")}`);
  }
  throw new BridgeError(400);
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Contact fields, in the order they are preferred for display. */
export const CONTACT_FIELDS = [
  "ListOfficePhone", "ListOfficeEmail", "ListAgentPreferredPhone", "ListAgentDirectPhone", "ListAgentEmail", "AttributionContact",
] as const;

export const OPT_OUT_FIELDS = ["InternetEntireListingDisplayYN", "InternetAddressDisplayYN"] as const;

/**
 * The listing side's phone or email, required beside the firm name on every
 * IDX display (MLS Rules 30.6.12). The broker's own attribution contact wins.
 */
export function listingContact(row: Row): string {
  for (const field of ["AttributionContact", ...CONTACT_FIELDS.slice(0, 5)]) {
    const value = text(row[field]);
    if (!value || value.length > 80) continue;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return value.toLowerCase();
    const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
    if (digits.length === 10 && !/^0+$/.test(digits)) return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return "";
}

/** A seller who opted out of internet display is never returned (30.6.3). */
export function displayable(row: Row): boolean {
  return row.InternetEntireListingDisplayYN !== false;
}
