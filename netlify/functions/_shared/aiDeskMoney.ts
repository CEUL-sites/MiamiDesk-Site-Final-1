/** Reads "1,410,000", "1.410.000", "1.41 million", "1,2 millones", "700k" and "700 mil" as amounts. */
export const toAmount = (digits: string, unit = "") => {
  const raw = digits.replace(/[.,]+$/, "");
  const u = unit.toLowerCase();
  const millions = /^(?:mm?$|million|mill[oó]n)/.test(u);
  // "1,410,000" and the Spanish "1.410.000" are whole numbers; "1.41", "1,41" and "1.247 million" are decimals.
  const grouped = /^\d{1,3}(?:[.,]\d{3})+$/.test(raw) && !(millions && /^\d+[.,]\d{3}$/.test(raw));
  const value = Number(grouped ? raw.replace(/[.,]/g, "") : raw.replace(/,(?=\d{3}(?:\D|$))/g, millions ? "." : "").replace(",", "."));
  return value * (millions ? 1_000_000 : /^(?:k|mil|thousand)$/.test(u) ? 1_000 : 1);
};
