import { Fragment, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, Mail } from "lucide-react";
import type { PortalLang } from "../../data/portalListings";
import { pushEvent } from "../../lib/analytics";

/**
 * Photo frames of the properties Carlos approved for the portal, shown only to
 * visitors who registered through the buyer brief. Each frame names the
 * property by its Property ID and location; the owner, their contact details
 * and any fee are never part of the feed (netlify/functions/property-portal.ts).
 * Every next step goes to Carlos, so the visitor's interest becomes his lead.
 */
export interface ShowcaseProperty {
  id: string; country: string; region: string; type: string; price: string; currency: string;
  builtArea: string; plotArea: string; plotUnit: string; bedrooms: string; bathrooms: string;
  headline: string; photos: string[];
}

export const PORTAL_REGISTERED_KEY = "hp-portal-registered";
const FEED = "/.netlify/functions/property-portal";
const DESK_WHATSAPP = "19548656622";
const DESK_EMAIL = "contact@carlosre.com";

export function isPortalRegistered() {
  try {
    const at = Number(localStorage.getItem(PORTAL_REGISTERED_KEY) || 0);
    return at > 0 && Date.now() - at < 180 * 24 * 3600 * 1000;
  } catch { return false; }
}
export function markPortalRegistered() {
  try { localStorage.setItem(PORTAL_REGISTERED_KEY, String(Date.now())); } catch { /* private mode: frames show for this visit only */ }
}

const photoUrl = (id: string, file: string) => `${FEED}?property=${encodeURIComponent(id)}&file=${encodeURIComponent(file)}`;

function price(p: ShowcaseProperty, lang: PortalLang) {
  const n = Number(String(p.price).replace(/[^\d.]/g, ""));
  if (!p.price || !Number.isFinite(n) || n <= 0) return lang === "es" ? "Precio a consultar" : "Price on request";
  const currency = /^(EUR|USD|GBP)$/.test(p.currency) ? p.currency : "EUR";
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
}

function Frame({ p, lang }: { p: ShowcaseProperty; lang: PortalLang }) {
  const es = lang === "es";
  const [i, setI] = useState(0);
  const count = p.photos.length;
  const place = [p.region, p.country].filter(Boolean).join(", ");
  const facts = [
    p.bedrooms && `${p.bedrooms} ${es ? "dorm." : "bd"}`,
    p.bathrooms && `${p.bathrooms} ${es ? "baños" : "ba"}`,
    p.builtArea && `${p.builtArea} m²`,
    p.plotArea && `${p.plotArea} ${p.plotUnit || "m²"} ${es ? "de parcela" : "plot"}`,
  ].filter(Boolean).join(" · ");
  const ask = es
    ? `Hola Carlos, soy agente registrado en Miami Global Desk y quiero la información del inmueble ${p.id} (${place}).`
    : `Hello Carlos, I registered on the Miami Global Desk and would like the details of property ${p.id} (${place}).`;
  const track = (channel: string) => pushEvent("portal_property_request", { property_id: p.id, channel, language: lang });
  return <article className="showcase-frame">
    <div className="showcase-photo">
      <img src={photoUrl(p.id, p.photos[i])} alt={`${p.type || (es ? "Inmueble" : "Property")} · ${place} · ${es ? "foto" : "photo"} ${i + 1}`} loading="lazy" />
      {count > 1 && <>
        <button type="button" aria-label={es ? "Foto anterior" : "Previous photo"} onClick={() => setI((i - 1 + count) % count)}><ChevronLeft size={20} /></button>
        <button type="button" aria-label={es ? "Foto siguiente" : "Next photo"} onClick={() => setI((i + 1) % count)}><ChevronRight size={20} /></button>
        <span>{i + 1} / {count}</span>
      </>}
    </div>
    <div className="showcase-body">
      <small>{p.id}</small>
      <h3>{p.headline || [p.type, place].filter(Boolean).join(" · ")}</h3>
      <p>{place}</p>
      {facts && <p>{facts}</p>}
      <strong>{price(p, lang)}</strong>
      <div className="showcase-actions">
        <a href={`https://wa.me/${DESK_WHATSAPP}?text=${encodeURIComponent(ask)}`} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp")}>
          <MessageCircle size={16} aria-hidden="true" />{es ? "Pedir la información" : "Request the details"}
        </a>
        <a href={`mailto:${DESK_EMAIL}?subject=${encodeURIComponent(`${es ? "Inmueble" : "Property"} ${p.id}`)}&body=${encodeURIComponent(ask)}`} onClick={() => track("email")}>
          <Mail size={16} aria-hidden="true" />Email
        </a>
      </div>
    </div>
  </article>;
}

export function PortalShowcase({ lang, registered }: { lang: PortalLang; registered: boolean }) {
  const es = lang === "es";
  const [items, setItems] = useState<ShowcaseProperty[] | null>(null);
  useEffect(() => {
    let live = true;
    fetch(FEED).then(r => (r.ok ? r.json() : { properties: [] })).catch(() => ({ properties: [] }))
      .then((d: { properties?: ShowcaseProperty[] }) => { if (live) setItems(Array.isArray(d?.properties) ? d.properties : []); });
    return () => { live = false; };
  }, []);
  if (!items || items.length === 0) return null;
  if (!registered) return <p className="showcase-teaser">
    {es ? `${items.length} inmueble${items.length === 1 ? "" : "s"} con fotos disponible${items.length === 1 ? "" : "s"} para agentes registrados. Envíe la búsqueda de su comprador para verlos.`
      : `${items.length} propert${items.length === 1 ? "y" : "ies"} with photos available to registered agents. Send your buyer brief to see them.`}
  </p>;
  return <section className="showcase" aria-labelledby="showcase-heading">
    <h3 id="showcase-heading">{es ? "Inmuebles disponibles a través del desk" : "Properties available through the desk"}</h3>
    <p>{es ? "Las presentaciones, visitas y condiciones se coordinan con Carlos. Los datos del propietario no se comparten."
      : "Introductions, viewings and terms are arranged through Carlos. Owner details are not shared."}</p>
    <div className="showcase-grid">{items.map(p => <Fragment key={p.id}><Frame p={p} lang={lang} /></Fragment>)}</div>
  </section>;
}
