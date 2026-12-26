import { TAX_LABEL, taxAmount, taxLinkText, type TaxEstimate } from "../../lib/propertyTax";
import type { SearchLang } from "./propertySearchModel";

/** Estimated property tax and the county's own estimator. Shown with every Florida home for sale. */
export function TaxLine({ tax, lang }: { tax?: TaxEstimate; lang: SearchLang }) {
  if (!tax) return null;
  const amount = taxAmount(tax, lang);
  return (
    <p className="ps-tax">
      {amount && <span>{TAX_LABEL[lang]}: <b>{amount}</b></span>}
      <a href={tax.url} target="_blank" rel="noopener noreferrer">{taxLinkText(tax, lang)}</a>
    </p>
  );
}
