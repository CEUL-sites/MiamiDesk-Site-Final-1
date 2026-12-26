import { formatPrice } from "../../lib/format";
import { listingKey, listingLocality, listingPhoto, type BridgeListing } from "../../lib/listings";
import { listedBy, sizeLine, typeLabel, type SearchLang } from "./propertySearchModel";
import { TaxLine } from "./TaxLine";
import "./property-search.css";

const TEXT = {
  en: { noPhoto: "No photo supplied", noPrice: "Price on request", noAddress: "Address not shown", pending: "Pending", open: "View details" },
  es: { noPhoto: "Sin foto", noPrice: "Precio a consultar", noAddress: "Dirección no mostrada", pending: "Bajo contrato", open: "Ver detalles" },
};

/** MLS listing cards. The map page also links each card to its pin through `active`, `onActive` and `cardRef`. */
export function PropertyCards({ listings, lang, onOpen, active, onActive, cardRef, eager = 0 }: {
  listings: BridgeListing[];
  lang: SearchLang;
  onOpen: (listing: BridgeListing) => void;
  active?: string | null;
  onActive?: (key: string) => void;
  cardRef?: (key: string, element: HTMLElement | null) => void;
  /** How many photos load immediately because they are on the first screen. */
  eager?: number;
}) {
  const t = TEXT[lang];
  return (
    <ul className="ps-grid">
      {listings.map((listing, index) => {
        const key = listingKey(listing, index);
        const photo = listingPhoto(listing);
        return (
          <li key={key} className={`ps-card${active === key ? " is-on" : ""}`} ref={(element) => cardRef?.(key, element)} onMouseEnter={() => onActive?.(key)}>
            <button type="button" onClick={() => onOpen(listing)} onFocus={() => onActive?.(key)}>
              <span className="ps-photo">
                {photo ? <img src={photo} alt="" loading={index < eager ? "eager" : "lazy"} decoding="async" /> : <span>{t.noPhoto}</span>}
                {listing.StandardStatus === "Pending" && <em>{t.pending}</em>}
              </span>
              <span className="ps-text-block">
                <strong>{listing.ListPrice != null ? formatPrice(listing.ListPrice) : t.noPrice}</strong>
                <span>{[sizeLine(listing, lang), typeLabel(listing, lang)].filter(Boolean).join(", ")}</span>
                <span>{listing.UnparsedAddress ?? `${t.noAddress}, ${listingLocality(listing)}`}</span>
                <span className="ps-by">{listedBy(listing, lang).replace(/\((\d{3})\) (\d{3})-(\d{4})$/, "($1)\u00a0$2\u2011$3")}</span>
                <span className="sr-only">{t.open}</span>
              </span>
            </button>
            <TaxLine tax={listing.TaxEstimate} lang={lang} />
          </li>
        );
      })}
    </ul>
  );
}
