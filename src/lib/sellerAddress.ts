import { getAttribution } from "./attribution";
import type { AddressMatch } from "./propertyAddress";

/**
 * Records an address as soon as a seller gives it, so Carlos still sees it when the
 * visitor leaves before the contact step. Uses the registered `seller-valuation-step1` form.
 */
export function recordSellerAddress(property: AddressMatch, sourcePage: string): void {
  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      "form-name": "seller-valuation-step1",
      "bot-field": "",
      ...property,
      sourcePage: sourcePage.slice(0, 200),
      ...getAttribution(),
    }).toString(),
  }).catch(() => {});
}
