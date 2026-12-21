import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { PORTAL_TYPE_LABELS } from "./portalModel";
import { pushEvent } from "../../lib/analytics";
import type { PortalLang } from "../../data/portalListings";

type Example = {ref:string; city:string; type:"villa"|"apartment"|"penthouse"; price:number; currency:string; beds:number};
const typeKey = {villa:"Villa", apartment:"Apartment", penthouse:"Penthouse"} as const;
const preview = import.meta.env?.DEV && typeof window !== "undefined" && window.location.hostname === "127.0.0.1";

// The production function denies all requests until an agent verification service
// exists. Nothing from the public listing model or a feed is joined to a brief.
export function AgentSearch({lang, reference, choose}: {
  lang:PortalLang; reference:string; choose:(ref:string)=>void;
}) {
  const t = (en:string,es:string) => lang==="es" ? es : en;
  const [results,setResults] = useState<Example[]>();
  const [state,setState] = useState<"idle"|"loading"|"locked"|"error">("idle");
  const button = useRef<HTMLButtonElement>(null);
  const active = useRef<AbortController|null>(null);
  const selectRef = useRef(choose);
  selectRef.current = choose;
  useEffect(()=>{
    const form = button.current?.form;
    const reset = (event:Event) => {
      if (!["location","amount","currency","type","beds"].includes((event.target as HTMLInputElement).name)) return;
      active.current?.abort();
      selectRef.current("");
      setResults(undefined);
      setState("idle");
    };
    form?.addEventListener("input",reset);
    return () => {active.current?.abort();form?.removeEventListener("input",reset);};
  },[]);

  async function search() {
    const form = button.current?.form;
    if (!form) return;
    const data = new FormData(form);
    const fields = ["location","type","amount","currency","beds"];
    const criteria = Object.fromEntries(fields.map(key=>[key,data.get(key)]));
    if (criteria.amount && Number(criteria.amount)<=0) {
      form.querySelector<HTMLInputElement>("[name=amount]")?.reportValidity();
      return;
    }
    const controller = new AbortController();
    active.current = controller;
    setState("loading");
    choose("");
    setResults(undefined);
    pushEvent("global_desk_search",{step:"search",language:lang});
    try {
      const response = await fetch("/.netlify/functions/agent-inventory",{
        method:"POST", cache:"no-store", headers:{"Content-Type":"application/json"},
        signal:controller.signal, body:JSON.stringify(criteria)
      });
      if (controller.signal.aborted) return;
      if (response.status===403 || response.status===401) {
        setState("locked");
        return;
      }
      if (!response.ok) throw new Error();
      const payload = await response.json();
      if (controller.signal.aborted) return;
      if (!preview || payload.simulated!==true || !Array.isArray(payload.matches)) throw new Error();
      setResults(payload.matches);
      setState("idle");
    } catch {
      if (!controller.signal.aborted) setState("error");
    }
  }

  return <div className="match-search">
    {preview && <p>{t("Local demo · Fictional properties only. Try Madrid, EUR and 2+ bedrooms. Blank filters are open. Timeline is for follow-up.","Demo local · Solo inmuebles ficticios. Pruebe Madrid, EUR y 2 o más dormitorios. Los campos vacíos no filtran. El plazo sirve para el seguimiento.")}</p>}
    {preview && <button ref={button} className="match-send" type="button" disabled={state==="loading"} onClick={search}>
      <Search size={18} aria-hidden="true"/>{t("Search properties","Buscar inmuebles")}
    </button>}
    <div role="status">
      {state==="loading" && t("Checking…","Consultando…")}
      {state==="locked" && t("Agent verification is required. Send the brief below so Carlos can verify your brokerage privately.","Se requiere verificación profesional. Envíe la búsqueda para que Carlos verifique su agencia en privado.")}
      {state==="error" && t("Search unavailable. Your criteria are ready to send below.","Búsqueda no disponible. Puede enviar sus criterios más abajo.")}
      {results && (results.length ? t("Fictional matches","Coincidencias ficticias")+" · "+results.length :
        t("No matches in this currency. Keep your criteria and send a private brief below.","Sin coincidencias en esta moneda. Conservamos sus criterios para que pueda enviar la búsqueda privada."))}
    </div>
    {results?.map(item=><article key={item.ref}>
      <small>{t("Fictional example","Ejemplo ficticio")} · {item.ref}</small>
      <h3>{item.city} · {PORTAL_TYPE_LABELS[lang][typeKey[item.type]]}</h3>
      <p>{new Intl.NumberFormat(lang==="es"?"es-ES":"en-US",{style:"currency",currency:item.currency,maximumFractionDigits:0}).format(item.price)} · {item.beds} {t("beds","dormitorios")}</p>
      <button type="button" aria-pressed={reference===item.ref} onClick={()=>{
        choose(item.ref);
        pushEvent("global_desk_search",{step:"terms_selected",language:lang});
        button.current?.form?.querySelector<HTMLSelectElement>("[name=representation]")?.focus();
      }}>{t("Request written cooperation terms","Solicitar condiciones de colaboración por escrito")}</button>
    </article>)}
    {reference && <p role="status"><strong>{reference}</strong> · {t("Finish the private request below.","Complete la solicitud privada más abajo.")} <button type="button" onClick={()=>choose("")}>{t("Remove","Quitar")}</button></p>}
    <input type="hidden" name="propertyRef" value={reference}/>
    <div className="match-grid">
      <label className="match-wide">{t("How would you like to proceed? (optional)","¿Cómo prefiere continuar? (opcional)")}
        <select name="representation" defaultValue="">
          <option value="">{t("No preference","Sin preferencia")}</option>
          <option value="referral">{t("Referral only","Solo referido")}</option>
          <option value="continue">{t("Discuss continued buyer representation","Consultar si puedo seguir representando al comprador")}</option>
          <option value="unsure">{t("Unsure","Por decidir")}</option>
        </select>
      </label>
    </div>
    <p>{t("The brokerages must review local rules and agree any role in writing. Do not send agreements or buyer data.","Las agencias deben revisar la normativa local y acordar las funciones por escrito. No envíe contratos ni datos del comprador.")}</p>
  </div>;
}
