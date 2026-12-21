import { AgentPro, localAgentDemo } from "./AgentPro";
import "../forms/private-match.css";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, House, MapPin, UserRound } from "lucide-react";
import { ReferralIntakeForm } from "../forms/ReferralIntakeForm";
import type { ListingStart } from "../forms/GlobalDeskListingForm";
import type { PortalLang } from "../../data/portalListings";
import { pushEvent } from "../../lib/analytics";
import "./portal.css";
import { PortalShowcase, isPortalRegistered, markPortalRegistered } from "./PortalShowcase";

export const PORTAL_ANCHOR = "international-portal";
export const PORTAL_SUBMIT_HASH = "#international-portal-submit";
export const PORTAL_AGENT_HASH = "#international-portal-agent";

const categories = [
  ["villa", "Villas", "Villas"],
  ["apartment", "Apartments", "Apartamentos"],
  ["new_build", "New developments", "Obra nueva"],
  ["plot", "Land", "Terrenos"],
  ["penthouse", "Penthouses", "Áticos"],
  ["other", "Other property", "Otro inmueble"],
] as const;
const roles = [
  ["owner", "Owner or landlord", "Propietario o arrendador"],
  ["agent", "Listing agent", "Agente inmobiliario"],
  ["agency", "Agency or brokerage", "Agencia inmobiliaria"],
  ["developer", "Developer", "Promotor"],
  ["professional", "Other professional", "Otro profesional"],
] as const;

type Mode = "submit" | "search" | "referrals";
const modes: Mode[] = localAgentDemo ? ["search","referrals","submit"] : ["search","submit"];
const blank = { location: "", type: "", detail: "" };

export function PortalBrowser({lang, onReview}: {lang: PortalLang; onReview: (start: ListingStart) => void}) {
  const es = lang === "es";
  const t = (en: string, spanish: string) => es ? spanish : en;
  const [mode, setMode] = useState<Mode>("search");
  const [draft, setDraft] = useState(blank);
  // Registered visitors (a buyer brief received on this device) see the photo frames.
  const [registered, setRegistered] = useState(false);
  useEffect(() => { setRegistered(isPortalRegistered()); }, []);
  const section = useRef<HTMLElement>(null);
  const buyer = mode === "search";
  useEffect(() => {
    const portal = section.current;
    if (!portal) return;
    const observer = new IntersectionObserver(([entry]) => {
      portal.toggleAttribute("data-portal-visible", entry.isIntersecting);
    }, {rootMargin: "0px 0px -10% 0px"});
    observer.observe(portal);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function followLink() {
      if (localAgentDemo && location.hash === "#agent-pro") setMode("referrals");
      if (location.hash === PORTAL_AGENT_HASH) setMode("search");
      if (location.hash === PORTAL_SUBMIT_HASH || location.hash === "#" + PORTAL_ANCHOR) setMode("submit");
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  function update(key: keyof typeof blank, value: string) {
    setDraft(old => ({...old, [key]: value}));
  }

  function choose(next: Mode) {
    setMode(next);
    history.replaceState(history.state, "", next === "referrals" ? "#agent-pro" : next === "search" ? PORTAL_AGENT_HASH : PORTAL_SUBMIT_HASH);
    pushEvent("portal_tab_switch", {portal_tab: next, language: lang});
  }

  function proceed(event: FormEvent) {
    event.preventDefault();
    pushEvent("global_desk_cta_click", {cta_type: "international_review", cta_location: "international_portal", language: lang});
    const role = roles.find(([key]) => key === draft.detail)?.[0];
    if (role) onReview({role, location: draft.location.trim(), type: draft.type});
  }

  return <section ref={section} data-sticky-cta-guard id={PORTAL_ANCHOR} className="network-portal" lang={lang} aria-labelledby="international-portal-heading">
    {localAgentDemo && <span id="agent-pro"/>}
    <span id={PORTAL_SUBMIT_HASH.slice(1)} />
    <span id={PORTAL_AGENT_HASH.slice(1)} />
    <div className="network-inner">
      <div className="network-intro" data-mode={mode}>
        <p className="network-label">Miami Global Desk</p>
        <h2 id="international-portal-heading">{mode==="referrals" ? "Agent Pro" : buyer
          ? t("Send a private buyer brief", "Envíe una solicitud de búsqueda privada")
          : t("Have a property?", "¿Tiene un inmueble?")}</h2>
        <p>{mode==="referrals" ? t("Referral-only directory · Local demonstration","Directorio de referidos · Demostración local") : buyer ? t("You keep the relationship. We check for a fit before any introduction.", "Usted conserva la relación. Comprobamos si hay coincidencias antes de presentar a las partes.") :
          t("Start with a free private review. No listing agreement required.", "Empiece con una revisión privada gratuita. Sin encargo de venta.")}</p>
      </div>
      <div className="network-tabs" role="tablist" aria-label={t("International property services", "Servicios inmobiliarios internacionales")}>
        {modes.map(item =>
          <button key={item} role="tab" id={"portal-tab-"+item} aria-selected={mode === item} aria-controls="portal-panel" tabIndex={mode === item ? 0 : -1}
            onClick={() => choose(item)} onKeyDown={event => {
              if (!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
              event.preventDefault();
              const index = modes.indexOf(item);
              const next = modes[event.key==="Home" ? 0 : event.key==="End" ? modes.length-1 : (index + (event.key==="ArrowLeft" ? -1 : 1) + modes.length) % modes.length];
              choose(next);
              document.getElementById("portal-tab-"+next)?.focus();
            }}>
            {item==="referrals" ? t("Agent Pro · Referrals","Agent Pro · Referidos") : item === "submit" ? t("Property review","Revisar inmueble") : t("Buyer brief","Solicitud de búsqueda")}
          </button>)}
      </div>
      <div role="tabpanel" id="portal-panel" aria-labelledby={"portal-tab-"+mode}>
        <div hidden={!buyer}>
          <ReferralIntakeForm language={lang} buyerBrief sourcePage="global-desk-agent-search"
            onRegistered={() => { markPortalRegistered(); setRegistered(true); pushEvent("portal_registered", {language: lang}); }} />
          <PortalShowcase lang={lang} registered={registered} />
        </div>
        {mode==="referrals" && <AgentPro lang={lang}/>}
        <div hidden={mode!=="submit"}>
          <a href={(es?"/es/registro-cooperacion":"/global-desk/cooperation-register")+"#register"} className="inline-flex items-center gap-2 bg-gold px-6 py-4 font-semibold text-navy-deep">
            {t("Request a free private review","Solicitar revisión privada gratuita")} <ArrowRight size={16}/>
          </a>
          <details className="mt-6">
          <summary className="cursor-pointer py-3">{t("Already preparing a full listing file with photos?", "¿Ya prepara un expediente completo con fotos?")}</summary>
          <form className="network-bar" onSubmit={proceed}>
          <label><MapPin/><input required pattern=".*\S.*" maxLength={140} aria-label={t("City and country","Ciudad y país")} placeholder={t("City and country","Ciudad y país")} value={draft.location} onChange={e=>update("location",e.target.value)}/></label>
          <label><House/><select required aria-label={t("Property type","Tipo de inmueble")} value={draft.type} onChange={e=>update("type",e.target.value)}>
            <option value="">{t("Property type","Tipo de inmueble")}</option>
            {categories.map(([key,en,spanish])=><option key={key} value={key}>{t(en,spanish)}</option>)}
          </select></label>
          <label><UserRound/><select required aria-label={t("Your role","Su función")} value={draft.detail} onChange={e=>update("detail",e.target.value)}>
            <option value="">{t("Your role","Su función")}</option>
            {roles.map(([key,en,spanish])=><option key={key} value={key}>{t(en,spanish)}</option>)}
          </select></label>
          <button>{t("Start review","Iniciar revisión")} <ArrowRight/></button>
        </form>
        <p className="network-note">{draft.detail === "owner" ? t("For owners and landlords, we begin with a local professional introduction to review representation.", "Para propietarios y arrendadores, empezamos con una presentación a un profesional local para revisar la representación.")
          : t("MLS placement requires approval and a written agreement. Each property is reviewed individually.", "La publicación en el MLS requiere aprobación y acuerdo por escrito. Revisamos cada inmueble por separado.")}</p>
        <div className="network-categories" aria-label={t("Choose a property type","Elija un tipo de inmueble")} role="group">
          {categories.slice(0,4).map(([key,en,spanish])=>
            <button key={key} aria-pressed={draft.type===key} onClick={()=>update("type",key)}>
              <img src={"/images/desk-"+key+".webp"} alt="" loading="lazy" width="380" height="207"/>
              {t(en,spanish)} <ArrowRight size={20}/>
            </button>)}
        </div>
          </details>
        </div>
      </div>
    </div>
  </section>;
}
