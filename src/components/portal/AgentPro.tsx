import { useEffect, useState } from "react";
import { pushEvent } from "../../lib/analytics";
import type { PortalLang } from "../../data/portalListings";
import { PORTAL_TYPE_LABELS } from "./portalModel";

type Sample = {ref:string;city:string;type:"apartment"|"villa"|"penthouse";beds:number;confirmed:boolean;payer?:string;until?:number};
const typeKey = {villa:"Villa",apartment:"Apartment",penthouse:"Penthouse"} as const;
export const localAgentDemo = import.meta.env?.DEV && typeof window!=="undefined" && window.location.hostname==="127.0.0.1";

// This directory is a simulator, never an entitlement or a source of search data.
export function AgentPro({lang}:{lang:PortalLang}) {
  const t = (en:string,es:string) => lang==="es" ? es : en;
  const [confirmed,setConfirmed] = useState(true);
  const [rows,setRows] = useState<Sample[]>();
  const [error,setError] = useState(false);
  const [receipt,setReceipt] = useState("");
  const [busy,setBusy] = useState(false);
  useEffect(()=>{
    if (!localAgentDemo) return;
    const controller=new AbortController();
    fetch("/.netlify/functions/agent-inventory",{
      method:"POST", cache:"no-store", signal:controller.signal,
      headers:{"Content-Type":"application/json"}, body:JSON.stringify({view:"referral",confirmed})
    }).then(async response=>{
      const data=await response.json();
      if (!response.ok || data.simulated!==true || !Array.isArray(data.matches)) throw new Error();
      if (!controller.signal.aborted) setRows(data.matches);
    }).catch(()=>{if(!controller.signal.aborted)setError(true);});
    return ()=>controller.abort();
  },[confirmed]);
  if(!localAgentDemo) return null;
  async function request(ref:string) {
    setBusy(true);
    setReceipt("");
    try {
      const response=await fetch("/.netlify/functions/agent-inventory",{
        method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({view:"confirm",ref,confirmed})
      });
      const data=await response.json();
      if(!response.ok || !data.simulated || data.accepted!==true)throw new Error();
      setReceipt(ref);
      pushEvent("global_desk_search",{step:"demo_broker_request",language:lang});
    } catch {setError(true);}
    finally {setBusy(false);}
  }
  return <section className="match-box pro-directory" aria-labelledby="pro-heading">
    <div className="match-head">
      <small>Agent Pro · {t("Fictional demo","Demo ficticia")}</small>
      <h2 id="pro-heading">{t("Referrals only","Solo referidos")}</h2>
      <p>{t("For introductions only. If you plan to represent the buyer, use buyer search. Do not identify your buyer or upload agreements.","Solo para presentaciones. Si prevé representar al comprador, use la búsqueda de inmuebles. No identifique al comprador ni envíe contratos.")}</p>
    </div>
    <div className="match-toggle" role="group" aria-label={t("Referral status","Estado del referido")}>
      {[true,false].map(flag=><button type="button" key={String(flag)} aria-pressed={flag===confirmed} disabled={busy}
        onClick={()=>{if(confirmed!==flag){setRows(undefined);setError(false);setReceipt("");setConfirmed(flag);}}}>
        {flag?t("Confirmed referrals","Referidos confirmados"):t("Terms pending","Condiciones pendientes")}
      </button>)}
    </div>
    <p className="mt-4">{t("Confirmation applies to the written terms on file. The brokerages must confirm eligibility and local rules for each transaction. No payment is guaranteed.","La confirmación se refiere al documento archivado. Las agencias deben verificar los requisitos y las normas locales en cada operación. No se garantiza ningún pago.")}</p>
    {error ? <p role="alert">{t("Verification unavailable. Please retry later.","No se pudo verificar. Inténtelo más tarde.")}</p> :
      !rows ? <p role="status">{t("Checking…","Verificando…")}</p> :
      !rows.length ? <p role="status">{t("No records","Sin registros")}</p> :
      rows.map(row=><article key={row.ref}>
        <small>{row.ref} · {t("Fictional","Ficticio")}</small>
        <h3>{row.city} · {PORTAL_TYPE_LABELS[lang][typeKey[row.type]]} · {row.beds} {t("beds","dormitorios")}</h3>
        <strong className={row.confirmed?"pro-confirmed":"pro-pending"}>{row.confirmed?
          t("Written referral terms on file · qualifying closing required","Condiciones de referido por escrito · se requiere un cierre que cumpla los requisitos"):
          t("Terms pending","Condiciones pendientes")}</strong>
        <details>
          <summary>{t("View conditions / request broker confirmation","Ver condiciones / solicitar confirmación del bróker")}</summary>
          {row.confirmed && row.until ? <p>{row.payer} · {t("Written commitment to pay the referring brokerage if a newly referred buyer is accepted and closes on this property. Confirm the introduction in writing before sharing any identity. Valid until","Compromiso escrito de pagar a la agencia que refiere si se acepta a un nuevo comprador referido y se cierra la compra de este inmueble. Confirme la presentación por escrito antes de identificar al comprador. Vigente hasta")} {new Date(row.until).toLocaleDateString(lang==="es"?"es-ES":"en-US",{timeZone:"UTC"})}.</p> :
          <p>{t("No current written commitment verified. Request a review before making an introduction.","No se ha verificado un compromiso escrito vigente. Solicite revisión antes de presentar a las partes.")}</p>}
          <button type="button" disabled={busy || receipt===row.ref} onClick={()=>request(row.ref)} className="match-send">
            {t("Request broker confirmation","Solicitar confirmación del bróker")}
          </button>
          {receipt===row.ref && <p role="status">{t("Simulated request only. No message sent or referral registered.","Solicitud simulada. No se envió ningún mensaje ni se registró un referido.")}</p>}
        </details>
      </article>)}
  </section>;
}
