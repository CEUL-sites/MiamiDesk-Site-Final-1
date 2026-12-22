import { useEffect, useRef, useState } from "react";
import { formatPrice } from "../../lib/format";
import { loadGooglePlaces } from "../../lib/googlePlaces";
import { listingKey, type BridgeListing } from "../../lib/listings";
import { hasPin, pinPrice, type SearchLang } from "./propertySearchModel";

const SOUTH_FLORIDA = { lat: 26.0, lng: -80.25 };

/** Price pins over Google Maps. Calls onUnavailable when the map cannot load, so the page can fall back to the list. */
export function SearchMap({ listings, active, lang, onSelect, onUnavailable }: {
  listings: BridgeListing[];
  active: string | null;
  lang: SearchLang;
  onSelect: (key: string) => void;
  onUnavailable: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const pins = useRef(new Map<string, HTMLButtonElement>());
  const select = useRef(onSelect);
  const fail = useRef(onUnavailable);
  const [ready, setReady] = useState(false);
  select.current = onSelect;
  fail.current = onUnavailable;

  useEffect(() => {
    let cancelled = false;
    const failed = () => { if (!cancelled) fail.current(); };
    loadGooglePlaces(async () => {
      // A rejected key is reported only after the first map is drawn.
      const earlier = window.gm_authFailure;
      window.gm_authFailure = () => { earlier?.(); failed(); };
      try {
        if (!window.google.maps.Map) await window.google.maps.importLibrary("maps");
        if (cancelled || !box.current) return;
        map.current = new window.google.maps.Map(box.current, {
          center: SOUTH_FLORIDA, zoom: 9, clickableIcons: false, mapTypeControl: false,
          streetViewControl: false, fullscreenControl: false, gestureHandling: "cooperative",
        });
        setReady(true);
      } catch {
        failed();
      }
    }, failed);
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const target = map.current;
    if (!ready || !target) return;
    const placed = listings.filter(hasPin);
    const overlays = placed.map((listing, index) => {
      const key = listingKey(listing, index);
      const position = new window.google.maps.LatLng(listing.Latitude, listing.Longitude);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ps-pin";
      button.textContent = listing.ListPrice ? pinPrice(listing.ListPrice) : "•";
      button.setAttribute("aria-label", [listing.ListPrice ? formatPrice(listing.ListPrice) : "", listing.UnparsedAddress ?? listing.City].filter(Boolean).join(", "));
      button.addEventListener("click", () => select.current(key));
      pins.current.set(key, button);
      const overlay = new window.google.maps.OverlayView();
      overlay.onAdd = () => {
        overlay.getPanes()?.overlayMouseTarget.appendChild(button);
        window.google.maps.OverlayView.preventMapHitsAndGesturesFrom(button);
      };
      overlay.draw = () => {
        const point = overlay.getProjection()?.fromLatLngToDivPixel(position);
        if (point) button.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -100%)`;
      };
      overlay.onRemove = () => button.remove();
      overlay.setMap(target);
      return overlay;
    });
    if (placed.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      placed.forEach((listing) => bounds.extend({ lat: listing.Latitude, lng: listing.Longitude }));
      target.fitBounds(bounds, 56);
      if (placed.length === 1) window.google.maps.event.addListenerOnce(target, "idle", () => target.setZoom(15));
    }
    return () => {
      overlays.forEach((overlay) => overlay.setMap(null));
      pins.current.clear();
    };
  }, [listings, ready]);

  useEffect(() => {
    pins.current.forEach((button, key) => button.classList.toggle("is-on", key === active));
  }, [active, listings, ready]);

  // Google Maps sets its own position on the element it draws in, so the sticky box is a wrapper.
  return <div className="ps-map"><div ref={box} role="region" aria-label={lang === "es" ? "Mapa de propiedades" : "Map of homes"} /></div>;
}
