/**
 * Topic pictures for the Journal list. Each article shows the picture of its subject.
 * They are for illustration, several made with AI, never a listing for sale, and the page says so.
 */
export type JournalTopic =
  | "costs" | "moving" | "value" | "condo" | "abroad" | "repairs"
  | "spain" | "buying" | "market" | "waterfront";

export const topicImage = (topic: JournalTopic, variant = 0) => `/images/journal/topics/${topic}${variant ? `-${variant + 1}` : ""}.webp`;

/** Subjects with many articles have more than one picture. */
const VARIANTS: Partial<Record<JournalTopic, number>> = { value: 3, condo: 2 };

/** One picture per card, taking turns so a subject does not repeat the same one side by side. */
export function cardImages(posts: readonly { slug: string; category?: string }[]): string[] {
  const seen: Partial<Record<JournalTopic, number>> = {};
  return posts.map((post) => {
    const topic = topicFor(post);
    const count = seen[topic] ?? 0;
    seen[topic] = count + 1;
    return topicImage(topic, count % (VARIANTS[topic] ?? 1));
  });
}

/** First match wins, so the specific subjects come before the broad ones. */
const RULES: readonly [RegExp, JournalTopic][] = [
  [/inherited|foreclosure|vacant|tenants/, "moving"],
  [/insurab|insurance|flood|roof/, "value"],
  [/as-is|permits|checklist/, "repairs"],
  [/madrid|espana|spain-american|spanish-prime|spain-cross/, "spain"],
  [/moving-from/, "buying"],
  [/abroad|firpta|international|foreign/, "abroad"],
  [/post-occupancy|downsizing|relocating|same-time|moving|portability|amendment-3-home/, "moving"],
  [/condo|sirs|hoa-/, "condo"],
  [/buyers?-guide|homebuyer|loan-limits|what-buyers|buyer-agent/, "buying"],
  [/closing|gastos|capital-gains|1031|property-tax|amendment-3|equity|listing-agreement|private-listing/, "costs"],
  [/waterfront|aventura|miami-beach|luxury/, "waterfront"],
  [/market|when-to-list|wait-until|mortgage/, "market"],
];

export function topicFor(post: { slug: string; category?: string }): JournalTopic {
  for (const [pattern, topic] of RULES) if (pattern.test(post.slug)) return topic;
  if (post.category === "International") return "abroad";
  if (post.category === "Buyer Guide") return "buying";
  if (post.category === "Market Analysis") return "market";
  return "value";
}

/** Articles written in Spanish. The index has no language field, so they are listed here. */
export const SPANISH_SLUGS: ReadonlySet<string> = new Set([
  "vender-vivienda-lujo-madrid-compradores-miami-eeuu-2027",
  "vender-casa-doral-valoracion-cma-gastos-netos-2027",
  "vender-propiedad-espana-compradores-miami-eeuu-2027",
  "gastos-de-cierre-y-firpta-al-vender-casa-miami-broward-2026",
  "valoracion-casa-miami-broward-espanol-2026",
  "vender-casa-miami-sur-florida-guia-2026",
]);

export const isSpanishPost = (slug: string) => SPANISH_SLUGS.has(slug) || /^(vender|valoracion|gastos|comprar)-/.test(slug);

type Relatable = { slug: string; category?: string; market?: string };

/**
 * Three articles to read next, in the same language. Two are the closest by city, subject
 * and category. The third is the next one in the list, wrapping at the end, so every article
 * is linked from at least one other. Always taking the newest left older guides with no
 * links, and search engines are slow to index pages nothing links to.
 */
export function relatedTo<T extends Relatable>(post: Relatable, posts: readonly T[]): T[] {
  const spanish = isSpanishPost(post.slug);
  const own = posts.filter((item) => isSpanishPost(item.slug) === spanish);
  const start = own.findIndex((item) => item.slug === post.slug);
  const following = [...own.slice(start + 1), ...own.slice(0, Math.max(start, 0))];
  const city = post.market && post.market !== "South Florida" ? post.market : "";
  const closeness = (item: T) =>
    (city && item.market === city ? 4 : 0) + (topicFor(item) === topicFor(post) ? 2 : 0) + (item.category === post.category ? 1 : 0);
  const [next, ...others] = following;
  // The sort is stable, so equally close articles keep the order of the list from here on.
  const closest = others.sort((x, y) => closeness(y) - closeness(x)).slice(0, 2);
  return next ? [...closest, next] : closest;
}

export type TopicKey = "all" | "selling" | "market" | "international" | "buying" | "spanish";

export const JOURNAL_TOPICS: readonly { key: TopicKey; label: string; category?: string }[] = [
  { key: "all", label: "All" },
  { key: "selling", label: "Selling", category: "Seller Strategy" },
  { key: "market", label: "Market reports", category: "Market Analysis" },
  { key: "international", label: "International", category: "International" },
  { key: "buying", label: "Buying", category: "Buyer Guide" },
  { key: "spanish", label: "En español" },
];

export const topicLabel = (key: TopicKey) => JOURNAL_TOPICS.find((topic) => topic.key === key)?.label ?? "All";

export function inTopic(post: { slug: string; category?: string }, key: TopicKey): boolean {
  if (key === "all") return true;
  if (key === "spanish") return isSpanishPost(post.slug);
  return post.category === JOURNAL_TOPICS.find((topic) => topic.key === key)?.category;
}

/** What owners ask first, each answered by one article. */
export const SELLER_QUESTIONS: readonly { question: string; slug: string }[] = [
  { question: "What is my home worth?", slug: "what-is-my-home-worth-south-florida-2026" },
  { question: "What will I keep after costs?", slug: "seller-closing-costs-south-florida-2026" },
  { question: "Can I stay after I sell?", slug: "post-occupancy-agreement-south-florida-2026" },
  { question: "Can I sell from abroad?", slug: "sell-florida-property-from-abroad-power-of-attorney-2026" },
  { question: "Can I sell as is?", slug: "florida-as-is-contract-seller-disclosure-2026" },
  { question: "My condo has an assessment", slug: "selling-florida-condo-special-assessment-2026" },
  { question: "I inherited a home", slug: "selling-inherited-home-south-florida-2026" },
  { question: "I am behind on my mortgage", slug: "sell-house-in-foreclosure-south-florida-2026" },
];
