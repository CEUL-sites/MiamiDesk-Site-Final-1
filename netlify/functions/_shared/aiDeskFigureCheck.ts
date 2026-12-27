/**
 * A market price in a chat reply must come from what the chat was given. The prompt rule alone did not hold:
 * asked about a condo in a city without a figure, the model quoted a county median from memory.
 */
import { detectLanguage } from "./aiDeskIntentRouter";
import { toAmount } from "./aiDeskMoney";

const UNIT = "(?:(millones|mill[oó]n|million|mil|thousand|mm|[mk])(?![\\p{L}]))";
// "$410,000", "US$ 1.41 million", "$706K", "410 mil dólares", and in a price sentence "895,000", "600k" or "1,31 millones".
const MONEY_RE = new RegExp(
  `(?:US\\s?\\$|USD\\s?|\\$)\\s*(\\d[\\d.,]*)\\s*${UNIT}?|(?<![\\d.,$])(\\d[\\d.,]*)\\s*${UNIT}|(?<![\\d.,$])(\\d{2,3}(?:[.,]\\d{3})+|\\d{5,})(?![\\d%]|\\s*(?:sq|square|pies|members?|miembros|agents?|agentes|realtors?|homes|properties|sales|ventas|m2|metros))`,
  "giu",
);
// Words that present a number as what the market does, not as one home's price.
const HOMES = "homes|houses|condos?|condominiums|townho(?:us|m)es|apartments|properties|units|casas|condominios|apartamentos|propiedades|viviendas|unidades";
const PRICED = "sell|sells|selling|sold|go|going|trade|trading|priced|cost|costs|run|range|start|average|list|se venden?|vend(?:en|ieron)|cuestan?|suelen|valen?|rondan?|cerr(?:ó|aron)|closed|se vendi(?:ó|eron)|est[aá]n|parten|van";
const MARKET_WORDS_RE = new RegExp(
  "(?<!\\p{L})(?:medians?|median[oa]s?|averages?|averaged|promedios?|(?:precios?|valor(?:es)?) medios?|(?:la|una) media|typical (?:[\\p{L}-]+ ){0,2}(?:prices?|values?|homes?|condos?|houses?|townho(?:us|m)es?)|(?:precios?|valor(?:es)?|casas?|condominios?|apartamentos?|propiedad(?:es)?|viviendas?) t[ií]pic[oa]s?|(?:market|home|house|condo|housing) prices|prices (?:in|there|here)|los precios|precios en|going rate|mid-range|precios? de mercado|per (?:square foot|sq\\.? ?ft)|(?:a|/) ?(?:square foot|sq\\.? ?ft)|pie cuadrado|market reports?|" +
    `(?:${HOMES})(?!\\p{L})[^.!?]{0,60}?(?<!\\p{L})(?:${PRICED}))(?!\\p{L})`,
  "iu",
);

export const moneyIn = (text: string): number[] =>
  [
    ...text
      .replace(/\*\*/g, "")
      // "$650-700K": the unit belongs to both ends.
      .replace(new RegExp(`(\\$\\s?\\d[\\d.,]*)\\s*([-–])\\s*\\$?(\\d[\\d.,]*)\\s*${UNIT}`, "giu"), "$1$4 $2 $$$3$4")
      .matchAll(MONEY_RE),
  ]
    .map((m) => toAmount(m[1] ?? m[3] ?? m[5], m[2] ?? m[4]))
    .filter((n) => Number.isFinite(n) && n > 0);

const REPLACEMENT = {
  en: "I do not have a published market figure for that here. Carlos can confirm it from recent closed sales.",
  es: "No tengo aquí una cifra de mercado publicada para eso. Carlos puede confirmarla con ventas cerradas recientes.",
};

// "Ft. Lauderdale", "Port St. Lucie" and "N. Miami" do not end a sentence.
const ABBREVIATION_END_RE = /(?:^|[\s(])(?:Ft|St|Mt|Ave|Blvd|Dr|Rd|Ln|Ct|Ter|Pl|No|approx|aprox|vs|\p{Lu})\.$/u;
const sentencesOf = (line: string) =>
  line.split(/(?<=[.!?](?:\*\*)?)\s+(?=[\p{Lu}¿¡*"“])/u).reduce<string[]>((all, part) => {
    if (all.length && ABBREVIATION_END_RE.test(all[all.length - 1])) all[all.length - 1] += ` ${part}`;
    else all.push(part);
    return all;
  }, []);

const near = (a: number, b: number, share = 0.005) => Math.abs(a - b) <= Math.max(b * share, 0.6);
/** "$815,000" may stand for a published $815,070, and a round "$400,000" for $397,490. */
const standsFor = (amount: number, published: number) => near(amount, published, String(Math.round(amount)).replace(/0+$/, "").length <= 2 ? 0.015 : 0.005);

/** Every amount is one the chat was given, or simple arithmetic on those in the same sentence. */
const isSourced = (sentence: string, known: number[], areas: number[]) => {
  const amounts = moneyIn(sentence);
  const given = amounts.filter((amount) => known.some((n) => standsFor(amount, n)));
  const shares = [...sentence.matchAll(/(\d+(?:[.,]\d+)?)\s*%/g)].map((m) => Number(m[1].replace(",", ".")) / 100);
  // "That is $35,100 under the city median", "about $818 a month" and "about $824 per sq ft" may leave the other number to the sentence before.
  const compares = /(?<!\p{L})(?:above|below|under|over|more|less|higher|lower|gap|difference|debajo|encima|m[aá]s|menos|diferencia)(?!\p{L})/iu.test(sentence);
  const monthly = /(?<!\p{L})(?:month|monthly|mes|mensual(?:es)?)(?!\p{L})/iu.test(sentence);
  const perArea = /square foot|sq\.? ?ft|pie cuadrado/i.test(sentence);
  const fromBefore = [
    ...(compares ? given.flatMap((a) => known.map((b) => Math.abs(a - b))) : []),
    ...(monthly ? known.map((n) => n / 12) : []),
    ...(perArea ? known.flatMap((n) => areas.map((area) => n / area)) : []),
  ];
  const worked = given.flatMap((a) => [
    ...given.flatMap((b) => [Math.abs(a - b), a + b]),
    ...shares.flatMap((share) => [a * share, a * (1 - share)]),
    ...areas.map((area) => a / area),
    a / 12,
    // Florida deed stamps: 0.7%, or 0.6% in Miami-Dade.
    a * 0.007,
    a * 0.006,
  ]);
  return amounts.every((amount) => given.includes(amount) || worked.some((n) => n > 0 && near(amount, n, 0.01)) || fromBefore.some((n) => n > 0 && near(amount, n)));
};

/** Swaps any sentence that states a market price the chat was not given for a plain admission, once. */
export const keepSuppliedFigures = (reply: string, supplied: string): string => {
  const known = moneyIn(supplied);
  const areas = [...supplied.matchAll(/(\d[\d,]*) sq ft/g)].map((m) => Number(m[1].replace(/,/g, ""))).filter((n) => n > 0);
  const admission = REPLACEMENT[detectLanguage(reply) === "spanish" ? "es" : "en"];
  let admitted = false;
  let underMarketHeading = false;
  const lines = reply.split("\n").map((line) => {
    const marker = line.match(/^\s*(?:[-*•]|\d+\.)\s+/)?.[0] ?? "";
    if (!marker && line.trim()) underMarketHeading = false;
    let changed = false;
    let announced = false;
    const kept = sentencesOf(line.slice(marker.length)).map((sentence) => {
      const saysMarket = MARKET_WORDS_RE.test(sentence);
      // "The median is published. It was $333,000."
      const isMarket = saysMarket || (marker && underMarketHeading) || (announced && /^(?:It|That|This|Fue|Es|Era|Son)\b/.test(sentence));
      announced = saysMarket && !moneyIn(sentence).length;
      if (!isMarket || isSourced(sentence, known, areas)) return sentence;
      changed = true;
      if (admitted) return "";
      admitted = true;
      // "- Condos: median $333,000" keeps saying what it is about.
      const label = marker ? (sentence.match(/^[^$\d:]{1,60}:(?:\*\*)?\s/)?.[0] ?? "") : "";
      return label + admission;
    });
    if (!marker && /:\s*(?:\*\*)?\s*$/.test(line)) underMarketHeading = MARKET_WORDS_RE.test(line);
    if (!changed) return line;
    const text = kept.filter(Boolean).join(" ");
    if (!text) return null;
    return marker + ((text.match(/\*\*/g) ?? []).length % 2 ? text.replace(/\*\*/g, "") : text);
  });
  return admitted ? lines.filter((line) => line !== null).join("\n") : reply;
};
