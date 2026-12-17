import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, House, MapPin, UserRound, Wallet } from "lucide-react";
import { ReferralIntakeForm } from "../forms/ReferralIntakeForm";
import type { ListingStart } from "../forms/GlobalDeskListingForm";
import type { PortalLang } from "../../data/portalListings";
import { pushEvent } from "../../lib/analytics";
import "./portal.css";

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

type Mode = "submit" | "search";
const blank = { location: "", type: "", detail: "" };

export function PortalBrowser({lang, onReview}: {lang: PortalLang; onReview: (start: ListingStart) => void}) {
  const es = lang === "es";
  const t = (en: string, spanish: string) => es ? spanish : en;
  const [mode, setMode] = useState<Mode>("submit");
  const [drafts, setDrafts] = useState({submit: blank, search: blank});
  const [register, setRegister] = useState(false);
  const agentPanel = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const buyer = mode === "search";
  const draft = drafts[mode];
  const typeLabel = categories.find(([key]) => key === draft.type)?.[es ? 2 : 1];
  const brief = [t("Buyer search", "Búsqueda para comprador"), draft.location, typeLabel, draft.detail].filter(Boolean).join(" · ");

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
      if (location.hash === PORTAL_AGENT_HASH) setMode("search");
      if (location.hash === PORTAL_SUBMIT_HASH || location.hash === "#" + PORTAL_ANCHOR) setMode("submit");
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  function update(key: keyof typeof blank, value: string) {
    setDrafts(old => ({...old, [mode]: {...old[mode], [key]: value}}));
  }

  function choose(next: Mode) {
    setMode(next);
    history.replaceState(history.state, "", next === "search" ? PORTAL_AGENT_HASH : PORTAL_SUBMIT_HASH);
    pushEvent("portal_tab_switch", {portal_tab: next, language: lang});
  }

  function proceed(event: FormEvent) {
    event.preventDefault();
    pushEvent("global_desk_cta_click", {cta_type: buyer ? "buyer_search_registration" : "international_review", cta_location: "international_portal", language: lang});
    if (buyer) {
      setRegister(true);
      requestAnimationFrame(() => agentPanel.current?.focus());
      return;
    }
    const role = roles.find(([key]) => key === draft.detail)?.[0];
    if (role) onReview({role, location: draft.location.trim(), type: draft.type});
  }

  return <section ref={section} data-sticky-cta-guard id={PORTAL_ANCHOR} className="network-portal" lang={lang} aria-labelledby="international-portal-heading">
    <span id={PORTAL_SUBMIT_HASH.slice(1)} />
    <span id={PORTAL_AGENT_HASH.slice(1)} />
    <div className="network-inner">
      <div className="network-intro">
        <p className="network-label">Miami Global Desk</p>
        <h2 id="international-portal-heading">{buyer
          ? t("Where is your buyer looking?", "¿Dónde busca su comprador?")
          : t("Bring your property to South Florida agents", "Presente su inmueble a agentes del sur de Florida")}</h2>
        <p>{buyer
          ? t("Register your brokerage and tell us what your buyer needs. We’ll verify your details and ask cooperating agencies for available properties and written terms.", "Registre su agencia e indique qué busca su comprador. Verificaremos sus datos y consultaremos a las agencias colaboradoras sobre disponibilidad y condiciones por escrito.")
          : t("Selling or renting a property outside the U.S.? Carlos Uzcategui and United Realty Group review your authority to market it, eligibility for the Miami MLS and options for reaching South Florida buyer agents.", "¿Vende o alquila un inmueble fuera de EE. UU.? Carlos Uzcategui y United Realty Group revisan su autorización, los requisitos del MLS de Miami y las vías para llegar a agentes del sur de Florida.")}</p>
      </div>
      <div className="network-tabs" role="tablist" aria-label={t("International property services", "Servicios inmobiliarios internacionales")}>
        {(["submit","search"] as const).map(item =>
          <button key={item} role="tab" id={"portal-tab-"+item} aria-selected={mode === item} aria-controls="portal-panel" tabIndex={mode === item ? 0 : -1}
            onClick={() => choose(item)} onKeyDown={event => {
              if (!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
              event.preventDefault();
              const next = event.key === "Home" ? "submit" : event.key === "End" ? "search" : buyer ? "submit" : "search";
              choose(next);
              document.getElementById("portal-tab-"+next)?.focus();
            }}>
            {item === "submit" ? t("Submit a property","Presentar inmueble") : t("Find properties for a buyer","Buscar para un comprador")}
          </button>)}
      </div>
      <div role="tabpanel" id="portal-panel" aria-labelledby={"portal-tab-"+mode}>
        <form className="network-bar" onSubmit={proceed}>
          <label><MapPin/><input required pattern=".*\S.*" maxLength={140} aria-label={t("City and country","Ciudad y país")} placeholder={t("City and country","Ciudad y país")} value={draft.location} onChange={e=>update("location",e.target.value)}/></label>
          <label><House/><select required aria-label={t("Property type","Tipo de inmueble")} value={draft.type} onChange={e=>update("type",e.target.value)}>
            <option value="">{t("Property type","Tipo de inmueble")}</option>
            {categories.map(([key,en,spanish])=><option key={key} value={key}>{t(en,spanish)}</option>)}
          </select></label>
          {buyer ? <label><Wallet/><input maxLength={60} placeholder={t("Budget & currency","Presupuesto y moneda")} aria-label={t("Budget and currency","Presupuesto y moneda")} value={draft.detail} onChange={e=>update("detail",e.target.value)}/></label>
          : <label><UserRound/><select required aria-label={t("Your role","Su función")} value={draft.detail} onChange={e=>update("detail",e.target.value)}>
            <option value="">{t("Your role","Su función")}</option>
            {roles.map(([key,en,spanish])=><option key={key} value={key}>{t(en,spanish)}</option>)}
          </select></label>}
          <button>{buyer ? t("Register for matches","Registrarme para buscar") : t("Start review","Iniciar revisión")} <ArrowRight/></button>
        </form>
        <p className="network-note">{buyer ? t("Share the search criteria first. Keep your buyer’s contact details private.", "Empiece con los criterios de búsqueda. Reserve los datos de contacto de su comprador.")
          : draft.detail === "owner" ? t("For owners and landlords, we begin with a local professional introduction to review representation.", "Para propietarios y arrendadores, empezamos con una presentación a un profesional local para revisar la representación.")
          : t("MLS placement requires approval and a written agreement. Each property is reviewed individually.", "La publicación en el MLS requiere aprobación y acuerdo por escrito. Revisamos cada inmueble por separado.")}</p>
        <div className="network-categories" aria-label={t("Choose a property type","Elija un tipo de inmueble")} role="group">
          {categories.slice(0,4).map(([key,en,spanish])=>
            <button key={key} aria-pressed={draft.type===key} onClick={()=>update("type",key)}>
              <img src={"/images/desk-"+key+".webp"} alt="" loading="lazy" width="380" height="207"/>
              {t(en,spanish)} <ArrowRight size={20}/>
            </button>)}
        </div>
        {!buyer && <a className="network-register" href={es?"/es/registro-cooperacion":"/global-desk/cooperation-register"}>
          {t("Already authorized to offer buyer-agent cooperation? Open the cooperation register", "¿Ya tiene autorización para ofrecer colaboración? Abrir el registro de colaboración")} ↗
        </a>}
        {register && <div ref={agentPanel} tabIndex={-1} hidden={!buyer} className="network-agent">
          <p>{brief}</p>
          <ReferralIntakeForm language={lang} sourcePage="global-desk-agent-search" propertyContext={brief}/>
        </div>}
      </div>
    </div>
  </section>;
}
