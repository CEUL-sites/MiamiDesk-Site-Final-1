import { ArrowRight, BookOpenCheck, FileSignature, Megaphone } from "lucide-react";
import { useState } from "react";
import { pushEvent } from "../lib/analytics";

// The three ways an owner or agency works with the Miami Global Desk.
// Shared by the Cooperation Register page and the Global Desk page so the
// routes read the same wherever they appear.
type Lang = "en" | "es";

export const COOPERATION_REGISTER_PATH = { en: "/global-desk/cooperation-register", es: "/es/registro-cooperacion" } as const;

export function CooperationRoutes({lang,registerHref,compact = false}: {lang:Lang; registerHref?:string; compact?:boolean}) {
  const [selected, setSelected] = useState(1);
  const t = (en:string,es:string) => lang === "es" ? es : en;
  const offers = [
    {
      Icon: BookOpenCheck, title:t("Free private review","Revisión privada gratuita"),
      body:t("Start with a private review of one property or a portfolio. Formal registration is separate. No call, payment or listing agreement required. No public page or promotion.","Empezamos con la revisión privada de un inmueble o una cartera. El registro formal es independiente. Sin llamada, pago ni encargo de venta. No incluye página pública ni promoción."),
      label:t("Request a free private review","Solicitar revisión privada gratuita"),
      href:registerHref ?? COOPERATION_REGISTER_PATH[lang]+"#register"
    },
    {
      Icon: Megaphone,title:t("Paid 90-day campaign","Campaña de pago de 90 días"),
      body:t("For eligible portfolios of at least three properties. We build bilingual pages, contact South Florida agents and route inquiries. Miami MLS placement requires approval.","Para carteras de al menos tres inmuebles que cumplan los requisitos. Creamos páginas bilingües, contactamos con agentes del sur de Florida y canalizamos consultas. El alta en el MLS de Miami requiere aprobación."),
      label:t("Request a campaign review","Solicitar revisión de campaña"),
      href:COOPERATION_REGISTER_PATH[lang]+"#campaign-review"
    },
    {
      Icon:FileSignature,title:t("Exclusive representation","Representación en exclusiva"),
      body:t("Owners can discuss a separate mandate with Carlos and a local agency. Minimum six months, or twelve for rural estates, farms and ranches. Terms agreed in writing.","Los propietarios pueden negociar un encargo aparte con Carlos y una agencia local. Mínimo seis meses, o doce para fincas rústicas, granjas y ranchos. Condiciones por escrito."),
      label:t("Request an exclusive strategy review","Solicitar estrategia en exclusiva"),
      href:COOPERATION_REGISTER_PATH[lang]+"#exclusive-strategy"
    }
  ];
  const order = [1,0,2];
  if (compact) {
    const offer = offers[selected];
    const tags = [t("Private", "Privado"), t("Non-exclusive", "No exclusiva"), t("Separate mandate", "Encargo aparte")];
    const shortTitles = [t("Free private review", "Revisión privada gratis"), t("90-day campaign", "Campaña de 90 días"), t("Exclusive", "Exclusiva")];
    return <section id="routes" lang={lang} data-sticky-cta-guard className="global-desk-choice scroll-mt-24 bg-ivory px-5 py-12 md:px-8 md:py-16" aria-labelledby="global-desk-choice-heading">
      <div className="mx-auto max-w-6xl">
        <div className="global-desk-choice-head">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-ink">{t("Three ways to work together", "Tres formas de colaborar")}</p>
            <h2 id="global-desk-choice-heading" className="mt-3 font-serif text-4xl leading-tight text-navy-deep md:text-5xl">{t("Choose your level of support.", "Elija el alcance que necesita.")}</h2>
          </div>
          <p>{t("Request a campaign review directly or start with a free private review.", "Solicite la revisión de campaña directamente o empiece con la revisión privada gratuita.")}</p>
        </div>
        <div className="global-desk-choice-buttons" role="group" aria-label={t("Compare the three options", "Compare las tres opciones")}>
          {order.map(i => { const {Icon} = offers[i]; return <button key={i} type="button" aria-pressed={selected === i} aria-controls="global-desk-choice-detail" onClick={() => {setSelected(i); pushEvent("global_desk_option",{option:["private","campaign","exclusive"][i],language:lang});}}>
            <span className="global-desk-choice-tag"><Icon size={16} aria-hidden="true"/>{tags[i]}</span>
            <span className="global-desk-choice-title">{shortTitles[i]}</span>
          </button>})}
        </div>
        <div id="global-desk-choice-detail" className="global-desk-choice-detail">
          <div aria-live="polite">
            <h3 className="font-serif text-2xl text-navy-deep">{offer.title}</h3>
            <p className="mt-2 leading-relaxed">{offer.body}</p>
          </div>
          <a href={offer.href}>{offer.label}<ArrowRight size={17} aria-hidden="true"/></a>
        </div>
        <p className="mt-4 text-sm">{t("No placement, inquiry or sale is guaranteed.","No se garantizan la publicación, las consultas ni la venta.")}</p>
      </div>
    </section>;
  }
  return <section id="routes" lang={lang} data-sticky-cta-guard className="scroll-mt-28 bg-ivory px-6 py-12 text-navy-deep">
    <div className="mx-auto max-w-5xl">
      <h2 className="mb-6 font-serif text-4xl">{t("Compare your options","Compare las tres opciones")}</h2>
      {order.map(i=>offers[i]).map(({Icon,title,body,label,href}) => <div key={title} className="grid items-start gap-4 border-t border-bone py-6 md:grid-cols-[1fr_1.7fr_1fr] md:gap-8">
        <h3 className="flex items-start gap-3 font-serif text-2xl"><Icon className="mt-1 shrink-0 text-gold-ink" size={21}/>{title}</h3>
        <p className="leading-relaxed">{body}</p>
        <a href={href} className="flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">{label}<ArrowRight size={17} className="shrink-0"/></a>
      </div>)}
      <p className="text-sm">{t("No placement, inquiry or sale is guaranteed.","No se garantizan la publicación, las consultas ni la venta.")}</p>
    </div>
  </section>;
}
