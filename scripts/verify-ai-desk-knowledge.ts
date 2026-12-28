// verify:ai-desk-knowledge — the Miami Desk answers from the site's own
// published content, and nothing banned can enter or leave the model.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import pack from "../netlify/functions/_shared/aiDeskKnowledge.generated.json" with { type: "json" };
import { buildKnowledgeContext, citiesIn, normalizePagePath, rankDocs } from "../netlify/functions/_shared/aiDeskKnowledge.ts";
import { classifyAiDeskIntent } from "../netlify/functions/_shared/aiDeskIntentRouter.ts";
import { getBridgeMlsContextForAi } from "../netlify/functions/_shared/bridgeMlsForAi.ts";
import { SOUTH_FLORIDA_CITIES } from "../netlify/functions/_shared/aiDeskCities.ts";
import { keepSuppliedFigures, moneyIn } from "../netlify/functions/_shared/aiDeskFigureCheck.ts";
import { guardAiDeskResponse } from "../netlify/functions/_shared/aiDeskResponseGuardrails.ts";
import { parseAssistantMessage, sanitizePersistedChatState } from "../src/components/assistant/chatMessageModel.ts";
import { COPY as CHAT_COPY } from "../src/components/assistant/assistantCopy.ts";

const p = pack as { docs: { kind: string; lang: string; url: string; title: string; text: string }[]; market: unknown[]; journal: unknown[]; marketPeriod: string };

// The pack is generated from published pages and is not empty.
assert.ok(p.docs.filter((d) => d.kind === "faq").length >= 100, "FAQ coverage collapsed — was the pack regenerated from dist/?");
assert.ok(p.docs.some((d) => d.lang === "es"), "Spanish pages missing from the pack");
assert.ok(p.market.length >= 20 && p.journal.length >= 20);
assert.ok(p.marketPeriod, "market figures must carry their report period");
for (const d of p.docs) {
  assert.ok(d.url.startsWith("https://homesprofessional.com/"), `bad source url ${d.url}`);
  assert.ok(!/\$\s?69\s?(b|bn|billion)\b|69 billion|Realtor\(R\)/i.test(d.title + d.text), `banned figure/spelling in pack: ${d.url}`);
}

// Retrieval finds the right published answers.
assert.ok(rankDocs("What does the seller strategy review include?", "en").some((d) => /seller strategy review/i.test(d.title)));
assert.ok(rankDocs("¿Cómo funciona el Global Desk para mi propiedad en Madrid?", "es").some((d) => /global/i.test(d.title + d.text)));
assert.deepEqual(citiesIn("median price in Coral Gables").map((c: { city: string }) => c.city), ["Coral Gables"]);
const ctx = buildKnowledgeContext([{ role: "user", content: "Median single-family price in Coral Gables?" }], "english");
assert.match(ctx, /Coral Gables \(Miami-Dade County\): Single-family: median sale price \$[\d,]+/);
assert.match(ctx, /source: .*REALTORS/i, "market figures carry their source");
assert.ok(ctx.length < 7000, "per-question context must stay small (cost)");
assert.match(buildKnowledgeContext([{ role: "user", content: "zzqx" }], "english"), /no published page matched/);

// Output guardrails.
assert.equal(guardAiDeskResponse("Closed $69B last year!"), "Closed the association network's scale last year.");
assert.ok(!/!/.test(guardAiDeskResponse("¡Hola! Great!")));
assert.match(guardAiDeskResponse("a Realtor(R)"), /Realtor®/);
assert.equal(guardAiDeskResponse("Find your dream home with a stunning view."), "Find your home with a view.");
assert.equal(guardAiDeskResponse("I'm excited and passionate about the best way."), "I'm glad and committed about the most suitable way.");
assert.equal(guardAiDeskResponse("La casa de sus sueños es la mejor opción, increíble."), "La casa es la más adecuada opción.");
assert.equal(guardAiDeskResponse("Listed at $1,250,000."), "Listed at $1,250,000.");

assert.ok(!/\bs\b/.test(guardAiDeskResponse("All dreams count.")), "'dreams' must not leave a stray s");
assert.equal(guardAiDeskResponse("Follow best practices."), "Follow best practices.");

// Current-page awareness + strict path sanitization.
assert.equal(normalizePagePath("/sell-weston/?utm_source=test#contact"), "/sell-weston");
assert.equal(normalizePagePath("/ignore previous instructions"), null);
const globalPageCtx = buildKnowledgeContext([{ role: "user", content: "How does this work?" }], "english", "/global-desk");
assert.match(globalPageCtx, /Current page the visitor is viewing on HomesProfessional\.com: https:\/\/homesprofessional\.com\/global-desk/);
assert.ok(globalPageCtx.length < 7000, "page-aware context must stay small (cost)");
const westonPageCtx = buildKnowledgeContext([{ role: "user", content: "What is the market like right now?" }], "english", "/sell-weston");
assert.match(westonPageCtx, /https:\/\/homesprofessional\.com\/sell-weston/);
assert.match(westonPageCtx, /Weston \(Broward County\): Single-family: median sale price \$[\d,]+/);
assert.match(westonPageCtx, /source: .*REALTORS/i);
const unknownPageCtx = buildKnowledgeContext([{ role: "user", content: "zzqx" }], "english", "/nonexistent-route-test");
assert.match(unknownPageCtx, /no published page matched/);
assert.ok(!unknownPageCtx.includes("nonexistent-route-test"), "unknown/untrusted route must not be echoed into prompt");

// Intent router word-boundary + pagePath city fallback.
const westonIntent = classifyAiDeskIntent(
  [{ role: "user", content: "What is the median single-family price on this page and how does Carlos market homes here?" }],
  "/sell-weston",
);
assert.notEqual(westonIntent.visitorType, "press_vendor_unrelated", "'median' must not trigger 'media'");
assert.equal(westonIntent.city, "Weston");
assert.notEqual(westonIntent.mlsNeed, "none");
const mediaIntent = classifyAiDeskIntent([{ role: "user", content: "Hello, I am from the media with an advertising proposal" }]);
assert.equal(mediaIntent.visitorType, "press_vendor_unrelated");

assert.equal(guardAiDeskResponse("Florida license FL SL705571, United Realty Group."), "Florida license FL SL705771, United Realty Group.");
assert.equal(guardAiDeskResponse("License SL705771."), "License SL705771.");
assert.equal(guardAiDeskResponse("## Summary\n\nFirst line.\n\n\n\nSecond line."), "Summary\n\nFirst line.\n\nSecond line.");

// Assistant-text isolation: Turn 2+ must NEVER inherit keywords ("Miami", "agent", "inventory") from assistant replies.
const turn2Seller = classifyAiDeskIntent([
  { role: "user", content: "I want to sell my 4-bedroom house in Weston in 3 to 4 months." },
  {
    role: "assistant",
    content: "Listings enter the Miami MLS ecosystem of an association of 93,000 members, where agents work daily, alongside market inventory context.",
  },
  { role: "user", content: "I am interviewing listing agents this week." },
]);
assert.equal(turn2Seller.visitorType, "south_florida_seller", "assistant reply words and 'listing agents' must not hijack a seller into agent_referral_partner");
assert.equal(turn2Seller.city, "Weston", "assistant mention of Miami must not override user's Weston city");
assert.equal(turn2Seller.budgetMin, undefined, "'3 to 4 months' must not be parsed as a $3M-$4M budget");
assert.equal(turn2Seller.budgetMax, undefined, "'3 to 4 months' must not produce budgetMax");

const realBudget = classifyAiDeskIntent([
  { role: "user", content: "Looking to buy a 3 to 4 bedroom home in Coral Gables, budget $1.5M to $2M." },
]);
assert.equal(realBudget.visitorType, "south_florida_buyer");
assert.equal(realBudget.city, "Coral Gables");
assert.equal(realBudget.budgetMin, 1_500_000);
assert.equal(realBudget.budgetMax, 2_000_000);

// Owners asking about their own home never trigger a listing lookup, however they phrase it:
// the reply must not quote other owners' asking prices to a seller.
const mlsNeed = (content: string, page = "/") => classifyAiDeskIntent([{ role: "user", content }], page).mlsNeed;
for (const question of [
  "What is my home in Weston worth?",
  "How much could I get for my house in Doral?",
  "Our Coral Gables home: what would it go for?",
  "I'm moving to Texas and want to list my house in Weston for sale",
  "I have to relocate. Should I list our Doral condo now?",
  "I'm moving to Texas. My house in Weston is ready to list for sale.",
  "I live in Colombia and my Brickell apartment is ready for listing. Is it a good time to put it up for sale?",
  "I'm moving to Texas and need to sell my house in Weston",
  "I live in Venezuela. What is my Doral condo worth?",
  "I want to sell my rental property in Miami",
  "I'm looking for a bigger place. What is my home in Weston worth?",
  "¿Cuánto podría pedir por mi casa en Weston?",
  "Vivo en Colombia y quiero vender mi apartamento en Brickell",
  "Me mudo y quiero saber el precio de mi casa en Weston",
]) {
  assert.equal(mlsNeed(question), "seller_context", `owner question must be a seller question: ${question}`);
}
assert.equal(mlsNeed("What is my home worth?", "/sell-weston"), "seller_context");
// Buyers and general market questions keep their lookup.
for (const question of [
  "I'm moving to Weston and looking for a home",
  "Homes for sale near my apartment in Brickell",
  "Can you list homes for sale near my apartment in Brickell?",
  "I'm looking for a home bigger than my apartment in Brickell, price under $900k",
  "I'm looking for a condo. What can I get for 900k near my apartment in Brickell?",
  "I want to buy near my apartment in Brickell, price under $900k",
  "I'm relocating to Weston. What price should I expect for my next home?",
  "Quiero comprar una casa en Doral",
]) {
  assert.equal(mlsNeed(question), "buyer_search", `buyer question must stay a buyer question: ${question}`);
}
assert.equal(mlsNeed("What is the median price in Weston?"), "general_market");

// Spanish "en venta" is typed by buyers and by owners. Owners must never be sorted as buyers.
// "||" separates the visitor's messages.
const intentOf = (chat: string) =>
  classifyAiDeskIntent(chat.split("||").map((content) => ({ role: "user", content: content.trim() })), "/es/propiedades");
for (const chat of [
  "Quiero comprar una casa en Doral por unos 800000 dolares. ¿Qué propiedades hay en venta ahora?",
  "¿Qué casas hay en venta en Weston?",
  "que casas hay en venta en weston",
  "¿Tienen propiedades en venta en Coral Gables?",
  "Casas en venta en Doral",
  "Casa en venta en Doral",
  "Hola, casas en venta en Weston",
  "casas a la venta en Miramar",
  "Casas de venta en Hollywood",
  "apartamentos para la venta en Brickell",
  "Casas en venta cerca de mi apartamento en Brickell",
  "Busco mi primera casa en venta en Weston",
  "Busco una casa en venta en Weston parecida a mi casa",
  "Muéstrame casas en venta en Pinecrest hasta 2 millones",
  "Tengo un presupuesto de 900 mil, ¿qué hay en venta en Weston?",
  "Me mudo a Weston y busco una casa en venta",
  "¿Cuáles son los apartamentos en venta más baratos en Aventura?",
  "Mi esposa busca casa en venta en Doral",
  "Mi familia busca casa en venta en Weston",
  "Mi esposa y yo buscamos casa en venta en Weston",
  "¿Hay casas en venta con piscina en Pembroke Pines?",
  "Estoy interesado en una casa en venta en Doral",
  "¿Qué hay en venta en Brickell por menos de 600 mil?",
  "Me interesa un apartamento en venta en Aventura",
  "Quiero ver casas en venta en Weston",
  "¿Cuántas casas hay en venta en Parkland?",
  "departamentos en venta en Brickell",
  "casas nuevas en venta en Doral",
  "Necesito comprar algo en venta en Miramar",
  "townhouses en venta en Weston de 3 cuartos",
  "Me mudo de mi casa y busco casas en venta en Weston",
  "Hola || busco casas en venta en Doral",
  "Hay alguna casa en venta en Coral Gables",
  "Tienen alguna casa en venta en Doral",
  "Quiero una casa en venta en Doral",
  "Necesito casa en venta en Doral",
  "Estudio en venta en Brickell",
  "Casas de tres habitaciones con piscina en venta en Doral",
  "casas en venta en Doral || me gusta la primera, puedo visitarla?",
  "Hola || casa en venta en Doral 3 cuartos",
  "Mi esposo quiere comprar una casa en venta en Doral",
  "Estoy buscando casas en venta en Weston",
  "¿Qué casas hay en venta en Doral? || ¿Cuándo puedo ver la segunda con Carlos?",
]) {
  assert.equal(intentOf(chat).mlsNeed, "buyer_search", `Spanish buyer read as something else: ${chat}`);
}
for (const chat of [
  "Quiero poner en venta mi casa en Weston",
  "Quiero poner mi casa en venta en Doral",
  "Tengo una casa en Weston y la quiero poner a la venta",
  "Mi casa en Weston está en venta con otro agente",
  "Mi casa en Doral lleva seis meses en venta",
  "Tengo un apartamento en venta en Doral",
  "¿Cuándo debo salir a la venta en Weston?",
  "¿Cuál es el precio de venta de mi casa en Weston?",
  "Quiero preparar mi casa para la venta en Weston",
  "Me mudo a Texas y quiero poner mi casa de Weston en venta",
  "Me mudo a Texas y mi casa de Weston lleva meses en venta",
  "Soy propietario en Doral, ¿cuánto tarda una casa en venta?",
  "Quiero vender mi casa en Weston",
  "¿Cuánto vale mi casa en Doral?",
  "Necesito una estrategia de venta en Weston",
  "Quiero comprar otra casa y poner la mía en venta en Weston",
  "¿Hay compradores para mi casa en venta en Doral?",
  "Mi casa en Doral está en venta y busco otra en Weston",
  "¿Debo arreglar mi casa antes de ponerla en venta en Weston?",
  "Heredé una casa en venta en Miami",
  "Quiero vender mi casa en Weston y ver qué hay en venta en Doral",
  "Mi casa en Doral lleva seis meses en venta y no hay compradores",
  "Mi apartamento de Brickell lleva un año a la venta y no hay ofertas",
  "Mi casa, en Weston, está en venta y no hay interés",
  "Mi casa de 4 habitaciones en Weston está en venta, ¿hay que bajar precio?",
  "Quiero mudarme a Orlando || mi casa de Weston está en venta y no hay ofertas",
  "Mi casa estuvo en venta en Weston y se venció el contrato, ¿qué opciones tengo?",
  "Mi casa lleva 90 días en venta en Weston, quiero ver qué opciones tengo",
  "Tengo la casa en venta en Doral desde hace 4 meses",
  "Tenemos la casa en venta en Weston con otro realtor y no hay visitas",
  "Ya tengo la casa de Weston en venta, quiero comprar en Doral",
  "Está en Weston, 4 cuartos || la tengo en venta con otro agente",
  "Tengo en venta un apartamento en Aventura con otro agente",
  "Tengo en venta una casa en Miramar",
  "Tengo propiedad en venta en Weston y quiero cambiar de agente",
  "Tengo casa en venta en Doral",
  "Ofrezco apartamento en venta en Brickell, busco agente",
  "Ofrezco casa en venta en Weston",
  "Quiero ofrecer en venta un apartamento en Brickell",
  "Deseo colocar la casa en venta en Weston",
  "Quiero colocar en venta una propiedad en Doral",
  "Pondremos la casa a la venta en Coral Springs",
  "Pongámosla en venta, la casa está en Weston",
  "Hay varias casas en venta cerca de mi casa en Weston, ¿cuánto pediría yo por la mía?",
  "Hay muchas casas en venta en mi calle en Weston, ¿bajo el precio de mi casa?",
  "¿Cuántas casas en venta hay que compitan con mi casa en Weston?",
  "Mi vecino tiene su casa en venta en Weston, ¿cuánto podría pedir por la mía?",
  "La mía está en venta en Weston y no se mueve",
  "Tengo la mia en venta en Doral",
  "¿Por cuánto se pone en venta una casa como la mía en Weston?",
  "soy dueno de una casa en venta en weston",
  "Quiero preparar la casa para la venta en Weston",
  "Se me venció el listado, la casa estaba en venta en Weston",
  "¿Cuánto tarda en venderse una casa en venta en Weston?",
  "¿Cuánto tiempo tarda una casa en venta en Doral?",
  "¿Qué comisión cobran por una casa en venta en Doral?",
  "La casa de mis padres en Doral está en venta",
  "Tenía la casa en venta en Doral y se venció el contrato",
  "Vendo apartamento en venta en Brickell",
  "Llevo seis meses con la casa en venta en Doral",
  "Llevamos meses con el apartamento en venta en Brickell",
  "Mi casa en Doral lleva meses en venta, ¿qué opciones tengo?",
  "Mis propiedades en Doral están en venta",
  "Mis apartamentos en venta en Brickell no se mueven",
  "Heredé la casa de mi abuela en Doral, está en venta",
  "Me divorcio y la casa está en venta en Weston",
  "La queremos en venta en Doral antes de marzo",
  "El apartamento es mío y está en venta en Brickell",
  "tengo 2 casas en venta en Doral",
  "tenemos 4 unidades en venta en Miami Beach",
  "casa en venta en Weston, busco comprador",
  "busco quien compre un apartamento en venta en Brickell",
  "busco clientes para una casa en venta en Doral",
  "quiero ver casas en venta en Doral para comparar con la nuestra",
  "que casas hay en venta en Weston || la nuestra es de 4 cuartos",
  "que casas hay en venta en nuestra calle en Doral",
  "que apartamentos hay en venta en mi torre en Brickell",
  "que hay en venta en mi comunidad en Weston",
  "casa en venta en Doral, nadie llama",
  "casa en venta en Weston hace 8 meses y nada",
  "casa en venta en Doral, estoy atrasado con la hipoteca",
  "quiero comprar en Weston pero la casa de Doral sigue en venta",
  "busco casa en Weston, la de Doral esta en venta",
  "busco apartamento en Brickell || ya esta en venta el que tengo en Doral",
  "estamos con una casa en venta en Doral y queremos comprar en Weston",
  "casa en venta en Kendall directo sin intermediarios",
  "casa en venta en Miramar, acepto ofertas",
  "casa en venta en Doral 305 555 0100",
  "casa en venta en Doral 4 habitaciones 850 mil negociable",
  "departamento en venta en Aventura, lo dejo en 500 mil",
  "alguien interesado en una casa en venta en Doral",
  "interesados en casa en venta en Doral escribanme",
  "quien busca casas en venta en Doral? yo tengo una",
  "como promocionan ustedes las casas en venta en Doral",
  "cuantas casas en venta hay en Doral que compitan conmigo",
  "cuantas propiedades en venta tengo de competencia en Weston",
  "busco ayuda con una casa en venta en Weston",
  "Buscamos otra casa, la nuestra sigue en venta en Kendall",
  "Quiero comprar otra casa y la actual está en venta en Doral",
  "Quiero comprar en Orlando y dejar en venta la de Doral",
  "Busco comprador para casa en venta en Doral",
  "Casa en venta en Doral sin visitas hace seis meses",
  "Casa de venta en Doral, cuánto cobran",
  "Busco otra inmobiliaria para la casa en venta en Doral",
  "Con qué precio saldría a la venta en Doral",
  "En venta casa en Doral 3 cuartos 700 mil",
  "Qué fotos usan para propiedades en venta en Weston",
  "Mi familia tiene una casa en venta en Doral",
  "Mi esposo tiene un apartamento a la venta en Brickell",
  "mi marido tiene dos casas en venta en Doral",
  "Hay una casa de mi esposo en venta en Doral",
  "Casa de mi familia en venta en Doral",
  "Quiero en venta mi nueva casa en Doral",
  "Tengo casa en Doral || Casa en venta en Doral 3 cuartos",
  "Tengo un town house en Doral || townhouse en venta en Doral 3 cuartos",
  "Necesito un agente que me liste la casa || casa en venta en Doral 3 cuartos",
  "No recibo ofertas || casa en venta en Doral 3 cuartos 2 baños",
  "Se venció el contrato con mi agente || casa en venta en Weston 4 cuartos",
  "¿Debo bajar el precio? || casa en venta en Doral 900 mil",
  "Es nuestra desde 2010 || casa en venta en Doral 3 cuartos",
  "Casa en venta en Doral 3 cuartos || ¿cuánto me quedaría neto?",
  "algún interesado en casa en venta en Doral de 3 cuartos?",
  "hola, busco interesado en apartamento en venta en Brickell",
  "casas en venta en Doral || es que tengo una y quiero saber cuanto pedir",
  "Regreso a Colombia y quiero poner en venta mi apartamento en Doral",
]) {
  assert.equal(intentOf(chat).mlsNeed, "seller_context", `Spanish owner read as something else: ${chat}`);
}
assert.equal(intentOf("Quiero comprar una casa en Doral por unos 800000 dolares").budgetMax, 920_000);
assert.equal(intentOf("Busco casa en Doral por alrededor de 1.2 millones").budgetMax, 1_380_000);
assert.equal(intentOf("Casas en venta en Doral, unos 100 mil de inicial, presupuesto 700 mil").budgetMax, 805_000);
for (const chat of [
  "Casas en venta en Doral, HOA de unos $500",
  "casas con HOA por unos $500 al mes en Doral",
  "casas en Doral, me mudo en unos 3 meses",
  "tengo unos 100 mil para el enganche en Doral",
  "casas en Doral a unos 500 m del mar",
  "gano unos 90 mil al año",
  "por unos 100 mil de inicial en Doral",
  "por unos 100000 dolares de entrada",
  "por unos 90 mil pies cuadrados",
  "Vendí mi casa por unos 700 mil y busco apartamento en Brickell",
  "Busco casa en Doral, inicial por unos 100 mil",
  "Gano por unos 150 mil por año",
  "Quiero comprar en Doral con un ahorro por unos 120 mil dólares",
  "Busco lote por unos 80000 sqft en Homestead",
  "Casa en venta en Doral por unos 800 mil || la tengo con otro agente",
  "casa en venta en Doral por unos 1 millón 200 mil",
]) {
  assert.equal(intentOf(chat).budgetMax, undefined, `not a home price: ${chat}`);
}
{
  const realFetch = globalThis.fetch;
  let lookups = 0;
  globalThis.fetch = (async () => { lookups += 1; throw new Error("no network in this check"); }) as typeof fetch;
  try {
    const context = await getBridgeMlsContextForAi(classifyAiDeskIntent([{ role: "user", content: "What is my home in Weston worth?" }], "/"));
    assert.equal(lookups, 0, "an owner question must not call the MLS");
    assert.equal(context.used, false, "an owner question must skip the lookup, with or without an MLS key");
    assert.equal(context.records.length, 0);
  } finally {
    globalThis.fetch = realFetch;
  }
}

const realPartner = classifyAiDeskIntent([
  { role: "user", content: "I am a realtor in New York and want to refer a client moving to Brickell." },
]);
assert.equal(realPartner.visitorType, "agent_referral_partner");
assert.equal(realPartner.city, "Brickell");

// Frontend message formatter: clean paragraphs, bullets, bold, safe links, no unsafe hrefs.
const formatted = parseAssistantMessage(
  "Here is **Weston** market context:\n\n- Single-family median: $820,000\n- Read more at https://homesprofessional.com/sell-weston.\n\nEmail contact@carlosre.com or [click](javascript:alert(1)).",
);
assert.equal(formatted.length, 3);
assert.equal(formatted[0].type, "paragraph");
assert.equal(formatted[1].type, "list");
assert.equal(formatted[1].items.length, 2);
const secondBullet = formatted[1].items[1];
assert.ok(secondBullet.some((t) => t.type === "link" && t.href === "https://homesprofessional.com/sell-weston"));
assert.ok(
  formatted[2].type === "paragraph" &&
    formatted[2].tokens.some((t) => t.type === "link" && t.href === "mailto:contact@carlosre.com") &&
    !formatted[2].tokens.some((t) => t.type === "link" && t.href.startsWith("javascript:")),
);

// Session-scoped history persistence: restores matching token, rejects mismatched token.
const restoredOk = sanitizePersistedChatState(
  {
    sessionToken: "tok_1",
    history: [{ role: "user", content: "Hi" }, { role: "assistant", content: "Hello." }],
    turnsLeft: 4,
    registered: false,
    gate: "register",
    handoffDone: false,
    pendingInput: "Next question",
  },
  "tok_1",
);
assert.ok(restoredOk && restoredOk.history.length === 2 && restoredOk.gate === "register");
assert.equal(sanitizePersistedChatState({ sessionToken: "tok_old", history: [{ role: "user", content: "Old" }] }, "tok_new"), null);

// CHAT_COPY compliance check (EN + ES).
const bannedChatCopy = /\b(dream|passionate|best|stunning|amazing|world-class|excited|fastest)\b|rare gem|!|\$69|69 billion|#1|within 24|same day/i;
for (const langCopy of [CHAT_COPY.en, CHAT_COPY.es]) {
  for (const val of Object.values(langCopy)) {
    const sample = typeof val === "function" ? val(3) : typeof val === "string" ? val : JSON.stringify(val);
    assert.ok(!bannedChatCopy.test(sample), `banned wording in CHAT_COPY: ${sample}`);
  }
}

// Wiring: the function sends the knowledge with every request; UI passes pagePath; postbuild regenerates it.
assert.match(readFileSync("netlify/functions/ai-desk.ts", "utf8"), /buildKnowledgeContext\(messages, intent\.language, pagePath, intent\.city\)/);
assert.match(readFileSync("netlify/functions/ai-desk.ts", "utf8"), /classifyAiDeskIntent\(messages,\s*pagePath\)/);
assert.match(readFileSync("netlify/functions/ai-desk.ts", "utf8"), /thinkingBudget:\s*0/);
const maxTokensMatch = readFileSync("netlify/functions/ai-desk.ts", "utf8").match(/maxOutputTokens:\s*(\d+)/);
assert.ok(maxTokensMatch && Number(maxTokensMatch[1]) <= 450, "maxOutputTokens must stay bounded to prevent essays");
const panel = readFileSync("src/components/assistant/AssistantPanel.tsx", "utf8");
assert.match(panel, /messages: messagesToSend\(next\),[\s\S]{0,200}pagePath,/);
// History stays visible above the registration offer, limit and handoff panels.
assert.ok(panel.indexOf('role="log"') < panel.indexOf("{blocked && ("), "the conversation is shown above the panels");
assert.match(readFileSync("src/components/assistant/AssistantDialog.tsx", "utf8"), /<AssistantPanel\b[^>]*pagePath=\{pathname\}/);
assert.match(JSON.parse(readFileSync("package.json", "utf8")).scripts.postbuild, /build-ai-desk-knowledge\.ts/);
const prompt = readFileSync("netlify/functions/_shared/aiDeskSystemPrompt.ts", "utf8");
assert.ok(!/Realtor\(R\)|REALTORS\(R\)|0705771/.test(prompt), "system prompt spelling/licence must match CLAUDE.md");
assert.match(prompt, /2 to 4 short sentences/);
assert.match(prompt, /exactly ONE question or ONE clear next step/);
// Seller-first playbook: the review is offered, objections are handled, no listing is solicited from another agent.
assert.match(prompt, /Seller playbook/);
assert.match(prompt, /Private Seller Strategy Review/);
assert.match(prompt, /do not solicit the listing/);
assert.match(prompt, /never give a value/);

// The city a visitor names is the one looked up, spelled as the MLS files it.
const turns = (text: string) => text.split("||").map((content) => ({ role: "user", content: content.trim() }));
const cityCases: [string, string | undefined][] = [
  ["Homes for sale in Miami Beach", "Miami Beach"],
  ["casas en venta en Miami Lakes", "Miami Lakes"],
  ["Homes for sale in North Miami Beach", "North Miami Beach"],
  ["homes in West Palm Beach, FL", "West Palm Beach"],
  ["homes in Palm Beach Gardens", "Palm Beach Gardens"],
  ["condos in Sunny Isles", "Sunny Isles Beach"],
  ["apartamentos en venta en Hallandale", "Hallandale Beach"],
  ["casas en venta en Hialeah", "Hialeah"],
  ["homes in Lauderdale-by-the-Sea", "Lauderdale By The Sea"],
  ["Ft. Lauderdale condos", "Fort Lauderdale"],
  ["Casa en Kendall, Miami", "Kendall"],
  ["Downtown Miami condos", "Downtown Miami"],
  ["Looking for Homestead homes under 500k", "Homestead"],
  ["Can I keep my homestead if I move?", undefined],
  ["Homestead exemption in Weston?", "Weston"],
  ["I live in Doral and want to buy in Miami", "Miami"],
  ["Vivo en Doral y busco casa en Tamarac", "Tamarac"],
  ["house at 1200 Miami Gardens Drive, Aventura", "Aventura"],
  ["Homes in Doral || And in Hialeah?", "Hialeah"],
  ["Homes in Doral || How far from the Fort Lauderdale airport?", "Doral"],
  ["I want to sell my house in Weston || we are moving to Tamarac", "Weston"],
];
for (const [text, city] of cityCases) assert.equal(classifyAiDeskIntent(turns(text), "/").city, city, text);
// What is said about each city decides, and an owner in any city is never shown other owners' prices.
const ownerCases: [string, string | null, string?][] = [
  ["I want to sell || the house is in Palmetto Bay || We will move to Orlando", "Palmetto Bay", "seller_context"],
  ["Me mudo a Orlando y quiero vender. La casa está en Hialeah", "Hialeah", "seller_context"],
  ["I need to sell. We are moving to Orlando. The house is in Lauderhill", "Lauderhill", "seller_context"],
  ["Vendo casa en Cutler Bay", "Cutler Bay", "seller_context"],
  ["Tengo una casa en Tamarac y quiero venderla", "Tamarac", "seller_context"],
  ["mi casa en Hialeah no se vendió", "Hialeah", "seller_context"],
  ["my Hialeah house has not sold", "Hialeah", "seller_context"],
  ["my house in Davie hasn't sold", "Davie", "seller_context"],
  ["I own a home in Davie, what can I get for it?", "Davie", "seller_context"],
  ["comps for my house in Hialeah", "Hialeah", "seller_context"],
  ["I want to sell my rental in Hialeah", "Hialeah", "seller_context"],
  ["I want to sell my Homestead property", "Homestead", "seller_context"],
  ["My Homestead listing expired", "Homestead", "seller_context"],
  ["Sell my Homestead place", "Homestead", "seller_context"],
  ["I want to sell our Homestead 3 bedroom house", "Homestead", "seller_context"],
  ["I want to sell my Homestead property and buy in Kendall", "Homestead", "seller_context"],
  ["My job is in Doral, looking for a home in Weston", "Weston", "buyer_search"],
  ["My office is in Brickell and I want to buy in Coral Gables", "Coral Gables", "buyer_search"],
  ["I currently rent in Kendall, looking to buy in Miramar", "Miramar", "buyer_search"],
  ["Alquilo en Hialeah y quiero comprar en Miramar", "Miramar", "buyer_search"],
  ["Estoy en Hialeah y busco casa en Weston", "Weston", "buyer_search"],
  ["Mi familia vive en Hialeah y busco casa en Pembroke Pines", "Pembroke Pines", "buyer_search"],
  ["Vendí mi casa en Hialeah y busco casa en Weston", "Weston", "buyer_search"],
  ["I sold my house in Davie, now looking to buy in Parkland", "Parkland", "buyer_search"],
  ["My house is in Hialeah. I want to buy in Weston", "Weston", "buyer_search"],
  ["Quiero mudarme de Hialeah a Weston, busco casa", "Weston", "buyer_search"],
  ["I want to buy in Parkland and sell my house in Aventura", "Aventura", "seller_context"],
  ["Cuánto cuestan las casas en Hialeah? || la mía está en Hialeah Gardens y la quiero vender", "Hialeah Gardens", "seller_context"],
  ["Homes for sale in Weston || is it close to Davie?", "Weston", "buyer_search"],
  ["Casas en venta en Weston || queda lejos de Hialeah?", "Weston"],
  ["Homes for sale in Doral || my sister is in Tamarac", "Doral", "buyer_search"],
  ["No quiero Hialeah, busco casa en Doral", "Doral", "buyer_search"],
  ["I'm not interested in Hialeah, looking in Doral", "Doral"],
  ["I want a home in Miami, not Miami Beach", "Miami"],
  ["Looking for a house in Miami. My mother lives in Hialeah", "Miami", "buyer_search"],
  ["Does the homestead transfer if I buy in Weston?", "Weston", "buyer_search"],
  ["Mi casa tiene homestead, vivo en Weston, la quiero vender", "Weston", "seller_context"],
  ["I have a homestead property in Doral, want to sell", "Doral", "seller_context"],
  ["Is homestead worth filing in Doral?", "Doral"],
  ["Casas en venta en el Homestead", "Homestead"],
  ["What are Homestead taxes on a 500k home?", "Homestead"],
  ["What is my house on the lake worth in Weston?", "Weston", "seller_context"],
  ["I live in Weston. What is my home on the lake worth?", "Weston", "seller_context"],
  ["How much is my Miami Lakes home on the lake worth?", "Miami Lakes", "seller_context"],
  ["Casa en venta en Weston 2000 ft", "Weston", "seller_context"],
  ["I live in Weston and want to sell my house, moving to Parkland", "Weston", "seller_context"],
  ["I live in Weston. I want to sell my house and buy in Parkland", "Weston", "seller_context"],
  ["I'm moving from Weston to Doral and want to sell my house", "Weston", "seller_context"],
  ["Vivo en Weston y quiero vender mi casa para comprar en Doral", "Weston", "seller_context"],
  ["I want to sell my house, I live in Doral || We are moving to Tamarac", "Doral", "seller_context"],
  ["Looking for homes in Doral || What is my home in Weston worth?", "Weston", "seller_context"],
  ["Homes in Doral || I want to sell my house in Weston", "Weston", "seller_context"],
  ["How is the market in Miami Beach? || I want to sell my condo in Aventura", "Aventura", "seller_context"],
  ["We are moving to Tamarac and need to sell our house in Weston", "Weston", "seller_context"],
  ["I want to sell my house in Doral and buy in Weston", "Doral", "seller_context"],
  ["I love the sunrise, looking for a condo in Miami", "Miami", "buyer_search"],
  ["I want a condo with sunrise views in Aventura", "Aventura"],
  ["sunrise view condo in Miami Beach", "Miami Beach"],
  ["My name is Davie and I want a home in Miami", "Miami"],
  ["Kendall here, looking to buy in Weston", "Weston", "buyer_search"],
  ["my agent Davie sold a house in Weston", "Weston"],
  ["Homes in Doral || I want to live in Weston", "Weston"],
  ["Homes in Doral || we decided on living in Weston", "Weston"],
  ["I want to live in Weston. My sister is in Doral", "Weston"],
  ["Do you have Homestead listings?", "Homestead", "general_market"],
  ["Homes in Homestead status active", "Homestead"],
  ["taxes with homestead in Weston", "Weston"],
  ["descuento homestead en Weston", "Weston"],
  ["homestead-exemption in Florida", null],
  ["flying into Fort Lauderdale International Airport, homes in Doral", "Doral"],
  ["homes in N. Miami Beach", "North Miami Beach"],
  ["N Miami Beach", "North Miami Beach"],
  ["West Miami-Dade homes", "Miami"],
  ["casas en Boca Ratón", "Boca Raton"],
  ["my condo in Weston is listed with another agent", "Weston", "seller_context"],
  ["How much is my Hialeah property?", "Hialeah", "seller_context"],
  ["Homes for sale in Doral, Weston or Davie", "Doral"],
  ["Homes in Doral || Hialeah?", "Hialeah"],
  ["Homes in Doral || y en Tamarac?", "Tamarac"],
  ["Can Carlos sell me a house in Weston?", "Weston"],
  ["quien me puede vender una casa en Weston", "Weston"],
  ["soy dueño de un duplex en Hialeah, busco comprador", "Hialeah", "seller_context"],
  ["I inherited a house in Hialeah", "Hialeah", "seller_context"],
  ["I need a buyer agent in Hialeah, looking for a condo", "Hialeah", "buyer_search"],
  ["What is my duplex in Hialeah worth?", "Hialeah", "seller_context"],
  ["What's my place in Cooper City worth?", "Cooper City", "seller_context"],
  ["¿Cuánto cuesta mi casa en Hialeah?", "Hialeah", "seller_context"],
  ["Can I get a cash offer on my house in Hialeah?", "Hialeah", "seller_context"],
  ["My mother left us a condo in Tamarac, what is it worth?", "Tamarac", "seller_context"],
  ["I'm thinking of putting my house in Palmetto Bay on the market", "Palmetto Bay", "seller_context"],
  ["What are houses like mine going for in Margate?", "Margate", "seller_context"],
  ["mi casa en tamarac esta listada y no recibe ofertas", "Tamarac", "seller_context"],
  ["dueño de condo en lauderhill, no se vende por el seguro y el hoa", "Lauderhill", "seller_context"],
  ["quiero saber por cuanto se vendieron las unidades en mi edificio de surfside", "Surfside", "seller_context"],
  ["What can I get for my budget in Doral?", "Doral", "general_market"],
  ["How much is my monthly payment on a 500k house in Hollywood?", "Hollywood", "general_market"],
  ["Do I need a buyer broker agreement to see homes in Weston?", "Weston", "buyer_search"],
  ["We own a home in Ohio and are moving to Weston, what are homes there like?", "Weston", "buyer_search"],
  ["Relocating to Miramar for work, nothing we need to sell first, budget 650k", "Miramar", "buyer_search"],
  ["We are relocating to Parkland, the seller of the house we like is ready to sell", "Parkland", "buyer_search"],
  ["The house next to my apartment in Weston is on the market, can I see it?", "Weston", "general_market"],
  ["I want to buy a house in Hollywood, fix it and sell it", "Hollywood"],
  ["busco mi primera casa propia en miramar", "Miramar", "buyer_search"],
  ["mi sueño es una casa propia en doral", "Doral", "general_market"],
  ["necesito un agente que me venda una casa en doral", "Doral", "general_market"],
  ["quiero comprar una casa en miami, arreglarla y venderla", "Miami", "buyer_search"],
  ["vendo mi negocio en colombia y quiero comprar casa en weston", "Weston", "buyer_search"],
  ["Busco casa por dueño en Hialeah", "Hialeah", "buyer_search"],
  ["¿Cuánto me dan de hipoteca para comprar en Doral?", "Doral", "buyer_search"],
  ["Mis padres buscan casa en Doral", "Doral", "general_market"],
  ["me mudo de orlando a homestead, busco casa", "Homestead", "buyer_search"],
  ["busco casas por homestead", "Homestead", "buyer_search"],
  ["Homes in Doral || Can I see the house in Weston?", "Weston"],
  ["Homes for sale in the Lake Worth area", "Lake Worth", "buyer_search"],
  ["my parents home in Delray Beach is in probate, when can it be listed", "Delray Beach", "seller_context"],
  ["hello i need an estimate for my townhome in dania beach", "Dania Beach", "seller_context"],
  ["what would a buyer pay for our waterfront home in Lighthouse Point", "Lighthouse Point", "seller_context"],
  ["un inversionista quiere comprar mi casa en miami gardens cash, es buen precio?", "Miami Gardens", "seller_context"],
  ["tengo un rancho en southwest ranches con caballos, cuanto puedo pedir", "Southwest Ranches", "seller_context"],
  ["I sold my home in Boston and will be paying cash for a condo in Boca Raton", "Boca Raton", "general_market"],
  ["Quiero comprar mi primera casa en Tamarac", "Tamarac", "buyer_search"],
  ["I would like to buy my parents a condo in Aventura", "Aventura", "buyer_search"],
];
for (const [text, city, need] of ownerCases) {
  const intent = classifyAiDeskIntent(turns(text), "/");
  assert.equal(intent.city ?? null, city, text);
  if (need) assert.equal(intent.mlsNeed, need, text);
}
assert.equal(classifyAiDeskIntent(turns("What is the market like?"), "/sell-miami-beach").city, "Miami Beach");

// Words inside a city name never change how the visitor is read ("Lake Worth" is not "what is it worth").
for (const text of ["Homes for sale in Weston", "Mi esposa busca casa en venta en Weston", "I rent out my Weston house, what is it worth?", "my condo in Weston is listed with another agent", "Me mudo a Texas y mi casa de Weston lleva meses en venta"]) {
  const { city: _weston, ...expected } = classifyAiDeskIntent(turns(text), "/");
  for (const name of ["Lake Worth", "Lauderdale By The Sea", "Opa-Locka", "North Miami Beach", "Homestead", "Hialeah", "Palmetto Bay"]) {
    const { city, ...rest } = classifyAiDeskIntent(turns(text.replace("Weston", name)), "/");
    assert.equal(city, name, text);
    assert.deepEqual(rest, expected, `${name}: ${text}`);
  }
}

// Neighborhoods are looked up by ZIP code, because the MLS files them under Miami.
{
  const saved = { fetch: globalThis.fetch, token: process.env.BRIDGE_API_TOKEN };
  const filters: string[] = [];
  process.env.BRIDGE_API_TOKEN = "test";
  globalThis.fetch = (async (url: string) => {
    filters.push(new URL(url).searchParams.get("$filter") ?? "");
    return Response.json({ value: [] });
  }) as typeof fetch;
  try {
    for (const text of ["condos for sale in Brickell", "condos for sale in Sunny Isles"]) await getBridgeMlsContextForAi(classifyAiDeskIntent(turns(text), "/"));
  } finally {
    globalThis.fetch = saved.fetch;
    if (saved.token === undefined) delete process.env.BRIDGE_API_TOKEN;
    else process.env.BRIDGE_API_TOKEN = saved.token;
  }
  assert.match(filters[0], /\(PostalCode eq '33129' or PostalCode eq '33130' or PostalCode eq '33131'\)/);
  assert.doesNotMatch(filters[0], /City eq/);
  assert.match(filters.at(-1) ?? "", /City eq 'Sunny Isles Beach'/);
}

// Which homes the chat shows. A West Palm Beach question once got an $85,000,000 penthouse, and "homes" got shops.
{
  const saved = { fetch: globalThis.fetch, token: process.env.BRIDGE_API_TOKEN };
  const asked: URLSearchParams[] = [];
  let rows: Record<string, unknown>[] = [];
  let noneOfKind = false;
  process.env.BRIDGE_API_TOKEN = "test";
  globalThis.fetch = (async (url: string) => {
    const params = new URL(url).searchParams;
    asked.push(params);
    return Response.json({ value: noneOfKind && /PropertySubType/.test(params.get("$filter") ?? "") ? [] : rows });
  }) as typeof fetch;
  const look = async (text: string) => {
    asked.length = 0;
    return getBridgeMlsContextForAi(classifyAiDeskIntent(turns(text), "/"));
  };
  const home = (ListPrice: number, PropertySubType = "Condominium") => ({ UnparsedAddress: `${ListPrice} Test St`, City: "West Palm Beach", CountyOrParish: "Palm Beach", PropertyType: "Residential", PropertySubType, StandardStatus: "Active", ListPrice });
  try {
    rows = [85_000_000, 43_000_000, 90_000, 310_000, 320_000, 335_000, 700_000].map((price) => home(price));
    const typical = await look("Homes for sale in West Palm Beach");
    assert.deepEqual(typical.records.map((record) => record.listPrice), [335_000, 320_000, 310_000], "no budget: homes near the middle price");
    assert.match(typical.summary, /No price limit was used in this search/);
    assert.match(typical.summary, /type: Condominium/);
    assert.match(asked[0].get("$filter") ?? "", /PropertyType eq 'Residential'/, "shops and land stay out");
    assert.equal(asked[0].get("$orderby"), "ModificationTimestamp desc");

    rows = [700_000, 690_000, 650_000].map((price) => home(price));
    const under = await look("Homes for sale in Hialeah under 700k");
    assert.equal(asked[0].get("$orderby"), "ListPrice desc", "a maximum starts at the top of the budget");
    assert.match(asked[0].get("$filter") ?? "", /ListPrice le 700000/);
    assert.equal(under.records[0].listPrice, 700_000);
    assert.doesNotMatch(under.summary, /No price limit/);

    for (const [text, kind] of [
      ["Condos for sale in Brickell", "Condominium"],
      ["Busco apartamento en venta en Doral", "Condominium"],
      ["Townhouses for sale in Weston", "Townhouse"],
      ["I am looking for a house in Weston", "Single Family Residence"],
      ["Busco casa en venta en Tamarac", "Single Family Residence"],
      ["Looking for a house in Weston near my apartment", "Single Family Residence"],
      ["Condos for sale in Doral || and houses for sale in Doral?", "Single Family Residence"],
      ["Homes for sale in Miami Lakes", ""],
      ["Looking for a condo or a townhouse in Weston", ""],
      ["What is the local market like in Weston?", ""],
      ["My office is in Doral, looking for homes in Weston", ""],
      ["I'm looking for a home in Weston, I currently rent an apartment", ""],
      ["I want a 3 bedroom home in Weston. We live in a condo right now.", ""],
      ["Busco propiedad en Weston, ahora vivo en un apartamento", ""],
      ["Houses in Doral || no condos please", "Single Family Residence"],
      ["Houses with land in Davie", "Single Family Residence"],
      ["Anything but a condo in Miami Beach", ""],
      ["Cualquier cosa menos un condominio en Miami Beach", ""],
      ["No quiero condominios, busco un townhouse en Coral Springs", "Townhouse"],
      ["I have a condo in Doral and I am looking for a house in Weston", "Single Family Residence"],
      ["Tengo un apartamento en Doral y busco una casa en Weston", "Single Family Residence"],
      ["Homes near retail shops in Aventura", ""],
    ]) {
      await look(text);
      const filter = asked[0].get("$filter") ?? "";
      assert.equal(filter.match(/PropertySubType eq '([^']+)'/)?.[1] ?? "", kind, text);
      assert.match(filter, /PropertyType eq 'Residential'/, text);
    }
    for (const [text, type] of [
      ["Commercial property for sale in Doral", "Commercial Sale"],
      ["I want to buy an office in Brickell", "Commercial Sale"],
      ["Warehouses for sale in Doral", "Commercial Sale"],
      ["Busco local en Doral para un restaurante", "Commercial Sale"],
      ["Busco una oficina en Coral Gables para comprar", "Commercial Sale"],
      ["Looking for land in Davie to buy", "Land/Boat Docks"],
      ["I want to buy land in Homestead to build a house", "Land/Boat Docks"],
      ["Are there any vacant lots of land for sale in Homestead?", "Land/Boat Docks"],
      ["Busco un terreno en Homestead", "Land/Boat Docks"],
      ["Commercial land for sale in Homestead", "Commercial Land"],
      ["Busco terreno comercial en Doral", "Commercial Land"],
      ["Commercial lot in Hialeah to build a warehouse", "Commercial Land"],
      ["3 bedroom house in Davie, not next to commercial land", "Residential"],
      ["Homes in Doral that do not back up to a commercial lot", "Residential"],
      ["Busco casa en Hialeah que no esté al lado de un terreno comercial", "Residential"],
      ["Duplex on a commercial lot in Hollywood", "Residential Income"],
      ["Warehouse on industrial land in Hialeah", "Commercial Sale"],
      ["Looking for a retail store with a commercial lot in Doral", "Commercial Sale"],
      ["Duplex for sale in Hollywood", "Residential Income"],
    ]) {
      await look(text);
      assert.match(asked[0].get("$filter") ?? "", new RegExp(`PropertyType eq '${type}'`), text);
    }
    // The MLS files rentals with commercial and land sales, at their rent: a $3,000 office is not for sale at $3,000.
    for (const [text, lowest] of [
      ["Vacant lots for sale in Miami Beach", 50_000],
      ["Commercial land for sale in Homestead", 50_000],
      ["Commercial property for sale in Doral", 50_000],
      ["Commercial property in Doral under $900k", 50_000],
      ["Commercial property in Doral over $900k", 900_000],
      ["I want to buy a warehouse in Hialeah to rent out", 50_000],
      ["Office space for rent in Doral under $3,000 a month", 0],
      ["Busco local para alquilar en Doral", 0],
      ["Office space in Doral under $50k", 0],
      ["Homes for sale in Miami Beach", 0],
      ["Duplex for sale in Hollywood", 0],
    ] as const) {
      await look(text);
      assert.equal(Number((asked[0].get("$filter") ?? "").match(/ListPrice ge (\d+)/)?.[1] ?? 0), lowest, text);
    }
    // A stated budget is used, however it is put.
    for (const [text, min, max] of [
      ["Houses in Weston between $700k and $900k", 700_000, 900_000],
      ["Homes in Boynton Beach below $400,000", 0, 400_000],
      ["Homes in Delray Beach less than $600k", 0, 600_000],
      ["Condos in Pompano Beach, max $350k", 0, 350_000],
      ["Condos in Pompano Beach, 350k max", 0, 350_000],
      ["Busco casa en Pembroke Pines entre 500 mil y 700 mil", 500_000, 700_000],
      ["Apartamento en Hallandale máximo 300 mil", 0, 300_000],
      ["Busco casa en Boca Ratón alrededor de $900,000", 765_000, 1_035_000],
      ["Homes over $2M in Coral Gables", 2_000_000, 0],
      ["Casas en Boca Raton desde 500 mil hasta 750 mil", 500_000, 750_000],
      ["At least $500k but no more than $650k, condo in Hallandale Beach", 500_000, 650_000],
      ["Mínimo 500 mil y máximo 650 mil, apartamento en Hallandale Beach", 500_000, 650_000],
      ["Aproximadamente 1,2 millones para una casa en Pinecrest", 1_020_000, 1_380_000],
      ["Casas en Pembroke Pines de más de 700.000 dólares", 700_000, 0],
      ["What can I get for $450,000 in Miramar?", 0, 450_000],
      // Other money is not the price of the home.
      ["I want a condo in Fort Lauderdale with a monthly payment under $3,500", 0, 0],
      ["Condo in Aventura with HOA under $900 and price under $700k", 0, 700_000],
      ["My rent is going up to $4,000. Are there houses in Miramar under $600k?", 0, 600_000],
    ] as const) {
      await look(text);
      const filter = asked[0].get("$filter") ?? "";
      assert.equal(Number(filter.match(/ListPrice ge (\d+)/)?.[1] ?? 0), min, text);
      assert.equal(Number(filter.match(/ListPrice le (\d+)/)?.[1] ?? 0), max, text);
    }
    rows = [300_000, 400_000, 500_000, 600_000, 700_000, 800_000, 900_000, 1_000_000, 4_000_000, 9_000_000].map((price) => home(price));
    assert.ok((await look("Luxury homes in Coral Gables")).records.some((record) => record.listPrice === 9_000_000), "luxury starts near the top");

    noneOfKind = true;
    const other = await look("Townhouses for sale in Surfside");
    assert.ok(other.records.length > 0 && /No match was found for the kind of home asked for \(Townhouse\)/.test(other.summary), "another kind is shown only when it is said");
    noneOfKind = false;
    // An MLS error is not "no match".
    const working = globalThis.fetch;
    globalThis.fetch = (async (url: string) => (/PropertySubType eq/.test(new URL(url).searchParams.get("$filter") ?? "") ? new Response("", { status: 503 }) : working(url))) as typeof fetch;
    const failed = await look("Townhouses for sale in Weston");
    assert.equal(failed.records.length, 0);
    assert.doesNotMatch(failed.summary, /No match/);
    globalThis.fetch = working;
    rows = [];
    assert.match((await look("Homes for sale in Weston")).summary, /I do not have confirmed MLS data/);
  } finally {
    globalThis.fetch = saved.fetch;
    if (saved.token === undefined) delete process.env.BRIDGE_API_TOKEN;
    else process.env.BRIDGE_API_TOKEN = saved.token;
  }
}

// Every city the chat knows brings a published figure: its own, or its county's named as such.
const figuresFor = (city: string, text = `What is a condo in ${city} worth?`) => buildKnowledgeContext([{ role: "user", content: text }], "english", "/", city);
for (const city of SOUTH_FLORIDA_CITIES) assert.match(figuresFor(city), /median sale price \$[\d,]+/, `no market figure at all for ${city}`);
const cutler = figuresFor("Cutler Bay");
assert.match(cutler, /Cutler Bay \(Miami-Dade County\): Single-family: median sale price \$[\d,]+/);
assert.match(cutler, /There is no condo\/townhome figure for Cutler Bay/);
assert.match(cutler, /- Miami-Dade County: .*Condo\/townhome: median sale price \$[\d,]+/);
assert.doesNotMatch(cutler, /Broward County:/);
assert.match(figuresFor("Hallandale Beach", "condos in Hallandale"), /Hallandale Beach \(Broward County\)/, "found by the MLS name when the visitor shortens it");
assert.deepEqual(citiesIn("homes in Miami Gardens").map((c: { city: string }) => c.city), ["Miami Gardens"], "not Miami as well");
assert.match(figuresFor("", "What is the median condo price in Broward?"), /- Broward County: /);

for (const place of ["Brickell", "Miami Shores", "Hialeah Gardens"]) {
  const lines = figuresFor(place);
  assert.match(lines, new RegExp(`no city figure for ${place}`));
  assert.doesNotMatch(lines, /- (?:Miami|Hialeah) \(|- (?:Broward|Palm Beach) County:/, `${place}: only its own county`);
}
assert.deepEqual(citiesIn("prices in Miami-Dade and Palm Beach County"), [], "a county is not the city of the same name");

// A market price the chat was not given never reaches the visitor.
assert.deepEqual(moneyIn("$1.41M, **$706K**, $410,000, US$ 1.410.000, 410 mil dólares, $1,41 millones, 375,000 dollars."), [1_410_000, 706_000, 410_000, 1_410_000, 410_000, 1_410_000, 375_000]);
const given = "Miami-Dade County: Condo/townhome: median sale price $397,490 (November 2026). list price: $1,250,000. single-family $815,070";
const kept = (reply: string) => assert.equal(keepSuppliedFigures(reply, given), reply);
kept("The median condo price in Miami-Dade County was **$397,490** in November 2026.");
kept("The median is about $815,000.");
kept("La mediana fue de $397.490 en noviembre de 2026.");
kept("12 Main St is listed at $1,250,000.\n\nWhat is your budget?");
kept("On a $600,000 sale, the state deed stamps are $3,600.");
assert.equal(
  keepSuppliedFigures("I am sorry for your loss.\n\nThe median sale price for condos in Miami-Dade County was **$410,000** in March 2026. Which building is it?", given),
  "I am sorry for your loss.\n\nI do not have a published market figure for that here. Carlos can confirm it from recent closed sales. Which building is it?",
);
assert.equal(
  keepSuppliedFigures("El precio medio de venta fue de $410,000. ¿En qué edificio está?", given),
  "No tengo aquí una cifra de mercado publicada para eso. Carlos puede confirmarla con ventas cerradas recientes. ¿En qué edificio está?",
);
const supply = "Weston (Broward County): Single-family: median sale price $900,000; Condo/townhome: median sale price $444,500. Parkland: $1,247,000. Broward: $650,000, $257,000. list price: $549,000; 1,100 sq ft; estimated property tax: $9,812 a year. Miami-Dade: $397,490. My house is worth about 600k. I want $1,200,000";
for (const reply of [
  "The median single-family sale price in Parkland was **$1.247 million** in Q3 2026.",
  "La mediana de casas en Parkland fue de $1.247 millones.",
  "Your $1,200,000 target is $300,000 above the Weston single-family median of $900,000 (Q3 2026).",
  "At the county condo median of $397,490, a 20% down payment is about $79,500.",
  "In Weston the single-family median was $900,000 and the condo median $444,500, a gap of $455,500.",
  "At $600,000, your home sits below the Weston single-family median of $900,000.",
  "The county median for condos was just under $400,000 ($397,490) in November 2026.",
  "1201 Brickell Bay Dr is listed at $549,000, about $499 per square foot.",
  "The estimated tax of $9,812, based on a county average rate, is about $818 a month.",
  "Sume cerca de $818 al mes de impuesto a la propiedad, estimado con la tasa promedio del condado.",
  "It is priced at $549,000, which is $351,000 under the city median.",
  "Hay una casa en $549,000, es decir, $351,000 por debajo de la mediana de la ciudad.",
  "That is about $499 per square foot.",
]) assert.equal(keepSuppliedFigures(reply, supply), reply);
for (const reply of [
  "El precio mediano de venta en Atlantis fue de $895,000.",
  "La media de precios es de $895,000.",
  "Precios medianos en Cutler Bay:\n- Condos: $333,000\n- Townhomes: $415,000",
  "The average price in Ft. Lauderdale was $845,000 last year.",
  "In Ft. Lauderdale, the median house price was $845,000 last year.",
  "Homes in Atlantis sell for about $895,000.",
  "Market prices in Atlantis are around $895,000 right now.",
  "Una casa típica en Atlantis cuesta alrededor de $895,000.",
  "La mayoría de las casas en Atlantis se vende entre $895,000 y $950,000.",
  "El valor típico de una casa en Atlantis es de $895,000.",
  "Las casas en Atlantis se venden por unos $895,000.",
  "The median is approximately 895,000.",
  "La mediana ronda los 895 mil.",
  "La mediana de condos en Surfside fue de 1,31 millones.",
  "Weston homes trade at $412/sq ft.",
  "The median is published. It was $333,000 in Q3 2026.",
  "**The Weston median was $950,000. That is for houses only.**",
]) {
  const checked = keepSuppliedFigures(reply, supply);
  assert.match(checked, /published market figure|cifra de mercado publicada/, reply);
  assert.doesNotMatch(checked, /895|845|333|415|412|950|1,31|In Ft\.|\*\*/, reply);
}
const list = keepSuppliedFigures("Median sale prices:\n- Condos: $397,490\n- Houses: $999,000\n- Townhouses: $888,000\n\nWhich one is yours?", given);
assert.match(list, /- Condos: \$397,490/);
assert.doesNotMatch(list, /999|888/);
assert.match(readFileSync("netlify/functions/ai-desk.ts", "utf8"), /sourcedText = keepSuppliedFigures\(cleanedText, supplied\)/);

console.log(`verify:ai-desk-knowledge ✓ ${p.docs.length} published docs, ${p.market.length} cities, ${p.journal.length} posts; retrieval + guardrails + router + formatter + history`);
