import { useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";

type Coordinates = { lat: number; lng: number };

export function SellerPropertyMap({
  address,
  lat,
  lng,
}: {
  address: string;
  lat: string;
  lng: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapStatus, setMapStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [showAddressSearch, setShowAddressSearch] = useState(false);
  const latitude = Number(lat);
  const longitude = Number(lng);
  const hasCoordinates =
    lat.trim() !== "" && lng.trim() !== "" &&
    Number.isFinite(latitude) && Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) && Math.abs(longitude) <= 180;

  useEffect(() => {
    if (!hasCoordinates || !containerRef.current) return;
    let active = true;
    let marker: google.maps.Marker | undefined;
    let map: google.maps.Map | undefined;
    let tilesListener: google.maps.MapsEventListener | undefined;
    const container = containerRef.current;
    const timeout = window.setTimeout(() => {
      active = false;
      setMapStatus("unavailable");
    }, 5000);

    async function showMap(center: Coordinates) {
      try {
        const maps = window.google?.maps;
        if (!maps) throw new Error("Maps unavailable");
        const [mapLibrary, markerLibrary] = await Promise.all([
          maps.importLibrary("maps") as Promise<google.maps.MapsLibrary>,
          maps.importLibrary("marker") as Promise<google.maps.MarkerLibrary>,
        ]);
        if (!active) return;
        map = new mapLibrary.Map(container, {
          center,
          zoom: 17,
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
          gestureHandling: "cooperative",
          keyboardShortcuts: true,
        });
        marker = new markerLibrary.Marker({ map, position: center, title: address });
        tilesListener = maps.event.addListenerOnce(map, "tilesloaded", () => {
          if (!active) return;
          window.clearTimeout(timeout);
          setMapStatus("ready");
        });
      } catch {
        window.clearTimeout(timeout);
        if (active) setMapStatus("unavailable");
      }
    }

    void showMap({ lat: latitude, lng: longitude });
    return () => {
      active = false;
      window.clearTimeout(timeout);
      tilesListener?.remove();
      marker?.setMap(null);
      if (map) window.google?.maps?.event.clearInstanceListeners(map);
    };
  }, [address, hasCoordinates, latitude, longitude]);

  const status = hasCoordinates ? mapStatus : "unavailable";
  const mapQuery = encodeURIComponent(address);
  return (
    <div className="overflow-hidden border border-bone bg-ivory">
      <div className="flex items-start gap-3 p-4">
        <MapPin size={17} aria-hidden="true" className="mt-1 shrink-0 text-gold-ink" />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
            {hasCoordinates ? "Address matched by Google Maps" : "Address entered for review"}
          </p>
          <p className="mt-1 break-words font-sans text-sm font-medium text-navy">{address}</p>
          <p role="status" className="mt-1 font-sans text-xs leading-relaxed text-navy/70">
            {status === "loading" && "Loading your property map…"}
            {status === "ready" && "Check that the pin matches your property. It shows an approximate location."}
            {status === "unavailable" && (hasCoordinates
              ? "The map could not display. Your matched address is ready for our team to review."
              : "We’ll verify the address with you. To see a pin, edit the address and choose a suggestion if one appears.")}
          </p>
        </div>
      </div>
      {status === "unavailable" && (
        <div className="flex flex-wrap gap-x-4 border-t border-bone px-4">
          <button
            type="button"
            aria-expanded={showAddressSearch}
            onClick={() => setShowAddressSearch((open) => !open)}
            className="min-h-11 text-left font-sans text-sm font-medium text-gold-ink underline underline-offset-2"
          >
            {showAddressSearch ? "Hide address search" : "Look up this address on the map"}
          </button>
          {showAddressSearch && (
            <a
              className="inline-flex min-h-11 items-center gap-1 font-sans text-sm text-gold-ink underline underline-offset-2"
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Google Maps <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
      {status === "unavailable" && showAddressSearch && (
        <iframe
          className="block h-52 w-full border-0 sm:h-64"
          title="Google Maps address search"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
      {hasCoordinates && status !== "unavailable" && (
        <div
          ref={containerRef}
          role="region"
          aria-label="Map showing the approximate property location"
          className="h-52 w-full bg-bone sm:h-64"
        />
      )}
    </div>
  );
}
