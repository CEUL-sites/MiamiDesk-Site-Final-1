/** Cities offered in the seller form. A typed or chosen address is matched against this list. */
export const SELLER_CITIES = [
  "Aventura", "Bal Harbour", "Boca Raton", "Brickell", "Coconut Grove",
  "Coral Gables", "Coral Springs", "Doral", "Fort Lauderdale", "Hallandale Beach",
  "Hialeah", "Hollywood", "Homestead", "Kendall", "Key Biscayne",
  "Miami", "Miami Beach", "Miami Lakes", "Miramar", "North Miami", "North Miami Beach", "Palm Beach",
  "Davie", "Cooper City", "Southwest Ranches", "Pembroke Pines", "Pinecrest", "Plantation", "Pompano Beach", "South Miami",
  "Sunny Isles Beach", "Sunrise", "Weston", "West Palm Beach",
  "Boynton Beach", "Delray Beach", "Lighthouse Point", "Palm Beach Gardens",
  "Royal Palm Beach", "Tamarac", "Wellington",
  "Coconut Creek", "Cutler Bay", "Dania Beach", "Deerfield Beach", "Jupiter", "Lauderhill", "Margate",
  "Miami Gardens", "Miami Shores", "Miami Springs", "North Palm Beach", "Oakland Park", "Palmetto Bay", "Parkland",
  "Other",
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
 * The city comes after the street, so the last name in the text wins ("Weston Rd, Davie"),
 * and the longest one when two end together ("North Miami" over "Miami").
 */
export function matchCityFromAddress(address: string): string {
  const lower = address.toLowerCase();
  return SELLER_CITIES.filter((city) => city !== "Other" && lower.includes(city.toLowerCase()))
    .map((city) => ({ city, end: lower.lastIndexOf(city.toLowerCase()) + city.length }))
    .sort((a, b) => b.end - a.end || b.city.length - a.city.length)[0]?.city ?? "";
}

/**
 * City to file an address under when it was typed on a city page. The page's own city
 * is only a fallback for an address that names no place: "Oakland Park, FL" typed on the
 * Fort Lauderdale page is not a Fort Lauderdale home.
 */
export function cityForPage(address: AddressMatch, pageCity: string): string {
  if (address.city) return address.city;
  const namesPlace = Boolean(address.placeId) || /,\s*[a-z .'-]+,?\s*(fl|florida)\b|\b\d{5}(-\d{4})?\s*$/i.test(address.propertyAddress);
  return namesPlace ? "Other" : pageCity;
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
