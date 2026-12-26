import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CONTACT } from "../../constants";
import { trackContact } from "../../lib/analytics";
import { formatPrice } from "../../lib/format";
import { formatListingDate, listingLocality, type BridgeListing } from "../../lib/listings";
import { TAX_NOTE } from "../../lib/propertyTax";
import { listedBy, sizeLine, typeLabel, type SearchLang } from "./propertySearchModel";
import { TaxLine } from "./TaxLine";
import "./property-search.css";

const TEXT = {
  en: {
    close: "Close", prev: "Previous photo", next: "Next photo", photo: "photo", noPrice: "Price on request",
    noAddress: "Address not shown at the seller's request", type: "Home type", status: "Status", Active: "For sale",
    Pending: "Pending", perSqft: "Price per sq ft", days: "Days on market", mls: "MLS number", updated: "Last updated",
    ask: "Ask Carlos about this home", note: "Displayed through IDX. Information is deemed reliable but not guaranteed.",
    message: "Hello Carlos, I would like to ask about MLS number",
  },
  es: {
    close: "Cerrar", prev: "Foto anterior", next: "Foto siguiente", photo: "foto", noPrice: "Precio a consultar",
    noAddress: "Dirección no mostrada a petición del vendedor", type: "Tipo de propiedad", status: "Estado", Active: "En venta",
    Pending: "Bajo contrato", perSqft: "Precio por pie²", days: "Días en el mercado", mls: "Número de MLS", updated: "Última actualización",
    ask: "Preguntar a Carlos por esta propiedad", note: "Mostrada mediante IDX. Información considerada confiable pero no garantizada.",
    message: "Hola Carlos, me gustaría preguntar por la propiedad con número de MLS",
  },
};

export function ListingDetail({ listing, lang = "en", onClose }: { listing: BridgeListing; lang?: SearchLang; onClose: () => void }) {
  const t = TEXT[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photos = (listing.Media ?? []).map((item) => item.MediaURL).filter((url): url is string => Boolean(url)).slice(0, 12);
  const name = listing.UnparsedAddress ?? t.noAddress;
  const move = (step: number) => setIndex((current) => (current + step + photos.length) % photos.length);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);

  const status = listing.StandardStatus === "Pending" ? t.Pending : listing.StandardStatus === "Active" ? t.Active : listing.StandardStatus;
  const facts: [string, string | undefined][] = [
    [t.type, typeLabel(listing, lang)],
    [t.status, status],
    [t.perSqft, listing.ListPrice && listing.LivingArea ? formatPrice(Math.round(listing.ListPrice / listing.LivingArea)) : undefined],
    [t.days, listing.DaysOnMarket != null ? String(listing.DaysOnMarket) : undefined],
    [t.mls, listing.ListingId],
    [t.updated, formatListingDate(listing.ModificationTimestamp, lang)],
  ];
  const ask = `https://wa.me/${CONTACT.phoneUSLink.replace(/\D/g, "")}?text=${encodeURIComponent(`${t.message} ${listing.ListingId ?? ""}.`)}`;

  return (
    <dialog
      ref={dialog}
      className="ps-detail"
      aria-label={name}
      onClose={onClose}
      onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (photos.length < 2) return;
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="ps-detail-body">
        <button type="button" className="ps-close" onClick={() => dialog.current?.close()} aria-label={t.close}><X size={20} aria-hidden="true" /></button>
        {photos.length > 0 && (
          <div className="ps-gallery">
            <img src={photos[index]} alt={`${name}, ${t.photo} ${index + 1}`} />
            {photos.length > 1 && (
              <>
                <button type="button" onClick={() => move(-1)} aria-label={t.prev}><ChevronLeft size={22} aria-hidden="true" /></button>
                <button type="button" onClick={() => move(1)} aria-label={t.next}><ChevronRight size={22} aria-hidden="true" /></button>
                <span aria-live="polite">{index + 1} / {photos.length}</span>
              </>
            )}
          </div>
        )}
        <div className="ps-detail-text">
          <h2>{listing.ListPrice != null ? formatPrice(listing.ListPrice) : t.noPrice}</h2>
          <p>{sizeLine(listing, lang)}</p>
          <p>{name}<br />{listingLocality(listing)}</p>
          <p className="ps-by">{listedBy(listing, lang)}</p>
          <dl>
            {facts.filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <TaxLine tax={listing.TaxEstimate} lang={lang} />
          <a className="ps-primary" href={ask} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "listing_detail")}>{t.ask}</a>
          <p className="ps-small">{t.note}{listing.TaxEstimate && ` ${TAX_NOTE[lang]}`}</p>
        </div>
      </div>
    </dialog>
  );
}
