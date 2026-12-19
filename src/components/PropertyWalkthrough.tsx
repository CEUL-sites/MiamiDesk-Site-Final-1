import { ArrowRight, LockKeyhole, MapPin, MessageCircle, Files } from "lucide-react";
import { COOPERATION_REGISTER_PATH } from "./CooperationRoutes";
import { PORTAL_AGENT_HASH } from "./portal/PortalBrowser";
import { pushEvent } from "../lib/analytics";
import "./property-walkthrough.css";

type Lang = "en" | "es";

export function PropertyWalkthrough({lang, chooseLanguage}: {lang: Lang; chooseLanguage: (l: Lang) => void}) {
  const t = (en: string, es: string) => lang === "es" ? es : en;
  const track = (cta_type: string) => pushEvent("global_desk_cta_click", {cta_type, cta_location:"hero", language:lang});
  return <section className="walk" data-hp-entry="GlobalDesk" data-sticky-cta-guard lang={lang} aria-labelledby="global-hero-heading">
    <div className="walk-inner">
      <div className="walk-bar">
        Miami Global Desk
        <div role="group" aria-label={t("Language","Idioma")}>
          {(["en","es"] as const).map(l => <button key={l} aria-pressed={lang === l} onClick={() => chooseLanguage(l)} aria-label={l === "en" ? "English" : "Español"}>{l.toUpperCase()}</button>)}
        </div>
      </div>
      <div className="walk-intro">
        <div>
          <h1 id="global-hero-heading">{t("What will you actually do with my property?", "¿Qué harán con mi inmueble?")}</h1>
          <p>{t("We verify your authority to market it and compare it with requests from Florida agents. Registration is private and free. You keep your client relationship.", "Verificamos su autorización y comparamos el inmueble con las búsquedas de agentes de Florida. El registro es privado y gratuito. Usted mantiene la relación con su cliente.")}</p>
          <a className="walk-action" href={COOPERATION_REGISTER_PATH[lang]+"#register"} onClick={() => track("cooperation_register")}>{t("Register a property free","Registrar un inmueble gratis")} <ArrowRight size={18}/></a>
          <a className="walk-agent" href={PORTAL_AGENT_HASH} onClick={() => track("international_portal")}>{t("Florida agents","Agentes de Florida")} · <u>{t("Find a property for a buyer","Buscar un inmueble para un comprador")}</u></a>
        </div>
        <figure>
          <img src="/images/hero/home.webp" fetchPriority="high" alt={t("Two-storey villa with a pool at dusk","Villa de dos plantas con piscina al atardecer")}/>
          <figcaption><small>{t("Illustration · Not for sale","Ejemplo ficticio · No está en venta")}</small><MapPin size={18}/> Villa Oliva · Marbella</figcaption>
        </figure>
      </div>
      <nav aria-label={t("Property example","Ejemplo de inmueble")}>
        {["submission","presentation","inquiry"].map((id,i)=><a key={id} href={"#"+id}><b>0{i+1}</b>{[t("Submission","Registro"),t("Presentation","Ficha"),t("Inquiry","Consulta")][i]}</a>)}
      </nav>
      <div className="walk-story">
        <article id="submission">
          <small><LockKeyhole/>01 · {t("Free · Private","Gratis · Privado")}</small>
          <h2>{t("What you submit","Lo que nos envía")}</h2>
          <div className="walk-file" lang="es"><img src="/images/hero/home.webp" alt=""/><div><strong>Villa Oliva</strong><br/>Marbella, Málaga<br/>1.850.000 € · 320 m²<br/>4 dormitorios · 3 baños</div></div>
          <p>{t("Your agency sends the facts, photos and terms privately. We check the entry. No public page, MLS listing or outreach is included.","Su agencia envía datos, fotos y condiciones en privado. Revisamos la ficha. El registro no incluye página pública, alta en el MLS ni promoción.")}</p>
        </article>
        <article id="presentation">
          <small><Files/>02 · {t("Paid campaign","Campaña de pago")}</small>
          <h2>{t("What an agent can share","La ficha para el comprador")}</h2>
          <p>{t("With your approval, we prepare a bilingual page for South Florida agents.","Con su aprobación, preparamos una página bilingüe para los agentes del sur de Florida.")}</p>
          <div className="walk-sheet">
            <img className="mb-3 h-28 w-full rounded object-cover" src="/images/hero/home.webp" alt=""/><strong>Villa Oliva · Marbella · €1,850,000</strong>
            <div lang="en">4 beds · 3 baths · 3,444 sq ft</div>
            <div lang="es">4 dormitorios · 3 baños · 320 m²</div>
            <svg viewBox="0 0 300 119" role="img" aria-label={t("Ground floor with a terrace, living room and kitchen","Planta baja con terraza, salón y cocina")}>
              <path fill="#ece5d5" d="M7 5H293V35H7Z"/>
              <path fill="none" stroke="#142d41" strokeWidth="3" d="M8 36H53M123 36H292V114H167M139 114H8V36M184 36V68M184 91V114"/>
              <path stroke="#b89961" fill="none" d="M53 36H123M53 39H123M139 114V86Q167 86 167 114M197 42H286V106H272V55H197Z"/>
              <g textAnchor="middle" fill="#152d41" fontSize="11"><text x="150" y="24">Terraza / Terrace</text><text x="90" y="76">Salón / Living</text><text x="231" y="80">Cocina / Kitchen</text></g>
            </svg>
            {t("Ground floor · Illustrative, not to scale","Planta baja · Esquema sin escala")}
          </div>
        </article>
        <article id="inquiry">
          <small><MessageCircle/>03 · {t("Paid campaign","Campaña de pago")}</small>
          <h2>{t("Who handles the tour?","¿Quién gestiona la visita?")}</h2>
          <div className="walk-chat"><strong>{t("Miami agent · Sample inquiry","Agente de Miami · Consulta ficticia")}</strong><q>{t("Can my client tour next week?","¿Puede mi cliente visitarla la semana que viene?")}</q></div>
          <p>{t("With consent, Carlos forwards the request to your Marbella representative.","Con permiso, Carlos remite la consulta a su representante en Marbella.")}</p>
          <div className="walk-chat reply"><strong>{t("Marbella agency → Miami agent","Agencia de Marbella → Agente de Miami")}</strong><q>{t("I’ll check Tuesday with the owner and confirm with you.","Consultaré con el propietario si puede el martes y le confirmaré la hora.")}</q></div>
          <p>{t("Your team manages visits and negotiation. The Florida agent follows up with the buyer.","Su equipo gestiona visitas y negociación. El agente de Florida informa al comprador.")}</p>
        </article>
      </div>
    </div>
  </section>;
}
