import { ArrowRight, LockKeyhole, MapPin, MessageCircle, Files } from "lucide-react";
import { COOPERATION_REGISTER_PATH } from "./CooperationRoutes";
import { PORTAL_AGENT_HASH } from "./portal/PortalBrowser";
import { pushEvent } from "../lib/analytics";
import "./advisory-heroes.css";
import "./property-walkthrough.css";

type Lang = "en" | "es";

export function PropertyWalkthrough({lang, chooseLanguage}: {lang: Lang; chooseLanguage: (l: Lang) => void}) {
  const t = (en: string, es: string) => lang === "es" ? es : en;
  const track = (cta_type: string) => pushEvent("global_desk_cta_click", {cta_type, cta_location:"hero", language:lang});
  return <section className="advisory-hero global-desk-editorial" data-hp-entry="GlobalDesk" data-sticky-cta-guard lang={lang} aria-labelledby="global-hero-heading">
    <picture>
      <source media="(max-width: 767px)" srcSet="/images/global-desk-panorama-mobile.webp" />
      <img className="global-desk-editorial-image" src="/images/global-desk-panorama-desktop.webp" width="1920" height="800" alt="" fetchPriority="high" decoding="async" />
    </picture>
    <div className="global-desk-editorial-scrim" aria-hidden="true" />
    <div className="global-desk-editorial-inner">
      <div className="global-desk-editorial-top">
        <p className="advisory-eyebrow">Miami Global Desk</p>
        <div className="global-language" role="group" aria-label={t("Language","Idioma")}>
          {(["en","es"] as const).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => chooseLanguage(l)} aria-label={l === "en" ? "English" : "Español"}>{l.toUpperCase()}</button>)}
        </div>
      </div>
      <div className="global-desk-editorial-copy">
        <h1 id="global-hero-heading">{t("International property.", "Propiedad internacional.")} <em>{t("Miami agent connections.", "Conexiones con agentes de Miami.")}</em></h1>
        <p className="advisory-summary">{t("Selected international properties introduced to South Florida licensed real estate agents. Register yours free and offer a referral payment to the Florida agent whose buyer purchases it. Paid access to the Miami REALTORS® MLS listing ecosystem, for three or more eligible properties, and exclusive representation are optional. Miami MLS placement requires approval.", "Inmuebles internacionales seleccionados, presentados a agentes inmobiliarios con licencia del sur de Florida. Registre el suyo gratis y ofrezca un pago de referido al agente de Florida cuyo comprador lo adquiera. El acceso de pago al ecosistema de listados del MLS de Miami REALTORS®, para tres o más inmuebles que cumplan los requisitos, y la representación en exclusiva son opcionales. El alta en el MLS de Miami requiere aprobación.")}</p>
        <div className="advisory-actions">
          <a className="advisory-primary" href={COOPERATION_REGISTER_PATH[lang]+"#register"} onClick={() => track("cooperation_register")}>{t("Register a property free","Registrar un inmueble gratis")} <ArrowRight size={18} aria-hidden="true"/></a>
          <a className="global-desk-agent-link" href={COOPERATION_REGISTER_PATH[lang]+"#campaign-review"} onClick={() => track("campaign_review")}>{t("Ask about paid MLS access","Consultar el acceso de pago al MLS")}</a>
        </div>
        <a className="advisory-secondary buyer-brief-link" href={PORTAL_AGENT_HASH} onClick={() => track("international_portal")}>{t("Florida agents · Send a buyer brief","Agentes de Florida · Enviar una solicitud de búsqueda")}</a>
        <a className="advisory-secondary" href="#routes" onClick={() => track("compare_options")}>{t("Compare the three options","Comparar las tres opciones")}</a>
      </div>
      <p className="global-desk-editorial-caption">{t("Illustrative image · Not a listing", "Imagen ilustrativa · No es un anuncio")}</p>
    </div>
  </section>;
}

export function PropertyWalkthroughExample({lang}: {lang: Lang}) {
  const t = (en: string, es: string) => lang === "es" ? es : en;
  return <section className="walk" data-sticky-cta-guard lang={lang} aria-labelledby="global-desk-example-heading">
    <div className="walk-inner">
      <div className="walk-example-header">
        <div>
          <p className="walk-example-kicker">{t("Fictional example · Not for sale","Ejemplo ficticio · No está en venta")}</p>
          <h2 id="global-desk-example-heading">{t("From property brief to buyer inquiry.","De la ficha a la consulta del comprador.")}</h2>
          <p>{t("The public-facing presentation and inquiry follow-up illustrate paid access to the Miami REALTORS® MLS listing ecosystem, not the free registration.", "La ficha para el comprador y el seguimiento ilustran el acceso de pago al ecosistema del MLS de Miami REALTORS®, no el registro gratuito.")}</p>
        </div>
        <figure>
          <img src="/images/hero/home.webp" loading="lazy" decoding="async" width="1280" height="720" alt={t("Illustration of a two-storey villa with a pool at dusk","Ilustración de una villa de dos plantas con piscina al atardecer")}/>
          <figcaption><MapPin size={16} aria-hidden="true"/> Villa Oliva · Marbella</figcaption>
        </figure>
      </div>
      <nav aria-label={t("Property example","Ejemplo de inmueble")}>
        {["submission","presentation","inquiry"].map((id,i)=><a key={id} href={"#"+id}><b>0{i+1}</b>{[t("Free registration","Registro gratuito"),t("Presentation","Ficha"),t("Inquiry","Consulta")][i]}</a>)}
      </nav>
      <div className="walk-story">
        <article id="submission">
          <small><LockKeyhole/>01 · {t("Free registration","Registro gratuito")}</small>
          <h2>{t("What you submit","Lo que nos envía")}</h2>
          <div className="walk-file"><img src="/images/hero/home.webp" alt="" loading="lazy" decoding="async"/><div><strong>Villa Oliva</strong><br/>Marbella, Málaga<br/>{t("€1,850,000 · 3,444 sq ft", "1.850.000 € · 320 m²")}<br/>{t("4 beds · 3 baths", "4 dormitorios · 3 baños")}</div></div>
          <p>{t("Your agency registers the link, location, price, a few photos and the referral payment offered to the Florida agent whose buyer purchases it. Carlos checks your authority. No public page or MLS listing is included.","Su agencia registra el enlace, la ubicación, el precio, unas fotos y el pago de referido que ofrece al agente de Florida cuyo comprador lo adquiera. Carlos verifica la autorización. No incluye página pública ni alta en el MLS.")}</p>
        </article>
        <article id="presentation">
          <small><Files/>02 · {t("Paid MLS access","Acceso MLS de pago")}</small>
          <h2>{t("What an agent can share","La ficha para el comprador")}</h2>
          <p>{t("With your approval, we prepare a bilingual page for South Florida agents.","Con su aprobación, preparamos una página bilingüe para los agentes del sur de Florida.")}</p>
          <div className="walk-sheet">
            <img className="mb-3 h-28 w-full rounded object-cover" src="/images/hero/home.webp" alt="" loading="lazy" decoding="async"/><strong>Villa Oliva · Marbella · €1,850,000</strong>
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
          <small><MessageCircle/>03 · {t("Paid MLS access","Acceso MLS de pago")}</small>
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
