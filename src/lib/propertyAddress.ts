/** Cities offered in the seller form. A typed or chosen address is matched against this list. */
export const SELLER_CITIES = [
  "Aventura", "Bal Harbour", "Boca Raton", "Brickell", "Coconut Grove",
  "Coral Gables", "Coral Springs", "Doral", "Fort Lauderdale", "Hallandale Beach",
  "Hialeah", "Hollywood", "Homestead", "Kendall", "Key Biscayne",
  "Miami", "Miami Beach", "Miami Lakes", "Miramar", "North Miami", "North Miami Beach", "Palm Beach",
  "Davie", "Cooper City", "Southwest Ranches", "Pembroke Pines", "Pinecrest", "Plantation", "Pompano Beach", "South Miami",
  "Sunny Isles Beach", "Sunrise", "Weston", "West Palm Beach",
  "Boynton Beach", "Delray Beach", "Lighthouse Point", "Palm Beach Gardens",
  "Royal Palm Beach", "Tamarac", "Wellington", "Other",
];

export interface AddressMatch {
  propertyAddress: string;
  city: string;
  lat: string;
  lng: string;
  placeId: string;
}

/** Google Places fields that addressFromPlace reads. */
export const PLACE_FIELDS = ["formatted_address", "geometry", "place_id", "address_components"];

/**
 * Best-effort city from free-typed address text (e.g. "..., Weston, FL 33331"),
 * for visitors who type the address instead of choosing a Places suggestion.
 */
export function matchCityFromAddress(address: string): string {
  const lower = address.toLowerCase();
  return SELLER_CITIES.filter((city) => city !== "Other" && lower.includes(city.toLowerCase()))
    .sort((a, b) => b.length - a.length)[0] ?? "";
}

export function addressFromPlace(place: google.maps.places.PlaceResult, typed: string): AddressMatch {
  const propertyAddress = place.formatted_address ?? typed;
  const lat = place.geometry?.location?.lat() ?? null;
  const lng = place.geometry?.location?.lng() ?? null;
  const locality = place.address_components?.find((part) => part.types.includes("locality"))?.long_name ?? "";
  return {
    propertyAddress,
    city: SELLER_CITIES.find((city) => city.toLowerCase() === locality.toLowerCase()) ?? matchCityFromAddress(propertyAddress),
    lat: lat != null ? String(lat) : "",
    lng: lng != null ? String(lng) : "",
    placeId: place.place_id ?? "",
  };
}
