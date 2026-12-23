import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";

export function SellerPropertyMap({
  es=false, address,
  city,
  lat,
  lng,
  onEdit,
}: {
  es?:boolean; address: string;
  city: string;
  lat: string;
  lng: string;
  onEdit?: () => void;
}) {
  const [showAddressSearch, setShowAddressSearch] = useState(false);
  const latitude = Number(lat);
  const longitude = Number(lng);
  const hasCoordinates =
    lat.trim() !== "" && lng.trim() !== "" &&
    Number.isFinite(latitude) && Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) && Math.abs(longitude) <= 180;

  const parts = [address.trim()];
  if (city && city !== "Other" && !address.toLowerCase().includes(city.toLowerCase())) parts.push(city);
  if (!/\b(?:FL|Florida)\b/i.test(address) && !/\s\d{5}(?:-\d{4})?\s*$/.test(address)) parts.push("FL");
  const mapQuery = encodeURIComponent(hasCoordinates ? latitude + "," + longitude : parts.join(", "));
  return (
    <div className="overflow-hidden border border-bone bg-ivory">
      <div className="flex items-start gap-3 p-4">
        <MapPin size={17} aria-hidden="true" className="mt-1 shrink-0 text-gold-ink" />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
            {es ? "Su propiedad" : "Your property"}
          </p>
          <p className="mt-1 break-words font-sans text-sm font-medium text-navy">{address}</p>
          <p role="status" className="empty:hidden mt-1 font-sans text-xs leading-relaxed text-navy/70">
            {es ? (showAddressSearch ? "Compruebe el marcador y edite la dirección si es necesario." : "") : !showAddressSearch ? "" : hasCoordinates
              ? "Check that the pin matches your property. Edit the address if the location looks wrong."
              : "Check the street and location below. If the result looks wrong, edit the address or include a ZIP code. Our team will verify the location."}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-5 border-t border-bone px-4">
        {onEdit && (
          <button type="button" onClick={onEdit} className="min-h-11 text-left font-sans text-sm font-medium text-gold-ink underline underline-offset-2">
            {es ? "Editar dirección" : "Edit address"}
          </button>
        )}
        <button
          type="button"
          aria-expanded={showAddressSearch}
          onClick={() => setShowAddressSearch((open) => !open)}
          className="min-h-11 text-left font-sans text-sm font-medium text-gold-ink underline underline-offset-2"
        >
          {es ? (showAddressSearch?"Ocultar mapa":"Ver en el mapa") : showAddressSearch ? "Hide map" : "Check it on the map"}
        </button>
        {showAddressSearch && (
          <a
            className="inline-flex min-h-11 items-center gap-1 font-sans text-sm text-gold-ink underline underline-offset-2"
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {es?"Abrir Google Maps":"Open Google Maps"} <ExternalLink size={12} aria-hidden="true" />
          </a>
        )}
      </div>
      {showAddressSearch && (
        <iframe
          className="block h-52 w-full border-0 sm:h-64"
          title={hasCoordinates ? "Google Maps property location" : "Google Maps address search"}
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed${hasCoordinates ? "&z=17" : ""}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}
    </div>
  );
}
