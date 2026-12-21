import { ArrowRight, BookOpenCheck, FileSignature, Megaphone } from "lucide-react";
import { useState } from "react";
import { pushEvent } from "../lib/analytics";

// The three ways an owner or agency works with the Miami Global Desk.
// Shared by the Cooperation Register page and the Global Desk page so the
// routes read the same wherever they appear.
type Lang = "en" | "es";

export const COOPERATION_REGISTER_PATH = { en: "/global-desk/cooperation-register", es: "/es/registro-cooperacion" } as const;

export function CooperationRoutes({lang,registerHref,compact = false}: {lang:Lang; registerHref?:string; compact?:boolean}) {
  const [selected, setSelected] = useState(0);
  const t = (en:string,es:string) => lang === "es" ? es : en;
  const offers = [
    {
      Icon: BookOpenCheck, title:t("Free registration","Registro gratuito"),
      body:t("Register your property and the referral payment you offer to the Florida agent whose buyer purchases it. A Florida agent cannot act as buyer's agent abroad, so it is a referral payment. No call, payment or listing agreement. No public page or promotion: you are ready to cooperate with South Florida agents.","Registre su inmueble y el pago de referido que ofrece al agente de Florida cuyo comprador lo adquiera. Un agente de Florida no puede actuar como agente del comprador fuera de EE. UU., por eso es un pago de referido. Sin llamada, pago ni contrato de encargo. Sin página pública ni promoción: queda listo para colaborar con agentes del sur de Florida."),
      label:t("Register a property free","Registrar un inmueble gratis"),
      href:registerHref ?? COOPERATION_REGISTER_PATH[lang]+"#register"
    },
    {
      Icon: Megaphone,title:t("Paid access to the Miami REALTORS® MLS listing ecosystem","Acceso de pago al ecosistema de listados del MLS de Miami REALTORS®"),
      body:t("An optional step after registering, for at least three properties over 90 days. Miami MLS placement through United Realty Group where the property is eligible, putting it in the working network of the association's 93,000 members, plus a bilingual page for each property and follow-up with South Florida agents. Miami MLS placement requires approval. Pricing comes with your registration confirmation.","Un paso opcional después del registro, para al menos tres inmuebles durante 90 días. Alta en el MLS de Miami a través de United Realty Group cuando el inmueble cumple los requisitos, dentro de la red de trabajo de los 93.000 miembros de la asociación, con una página bilingüe por inmueble y seguimiento con agentes del sur de Florida. El alta en el MLS de Miami requiere aprobación. Las condiciones llegan con la confirmación del registro."),
      label:t("Ask about paid MLS access","Consultar el acceso de pago al MLS"),
      href:COOPERATION_REGISTER_PATH[lang]+"#campaign-review"
    },
    {
      Icon:FileSignature,title:t("Exclusive representation","Representación en exclusiva"),
      body:t("No upfront payment. An exclusive right to sell for a minimum of six months, or twelve for rural estates, farms and ranches. Florida owners sign directly with Carlos. Outside the U.S., Carlos works the exclusive with an affiliated local agency and the commission is shared. Terms agreed in writing.","Sin pago inicial. Exclusiva de venta con un mínimo de seis meses, o doce para fincas rústicas, granjas y ranchos. En Florida, el propietario firma directamente con Carlos. Fuera de EE. UU., Carlos trabaja la exclusiva con una agencia local colaboradora y la comisión se comparte. Condiciones por escrito."),
      label:t("Request an exclusive strategy review","Solicitar estrategia en exclusiva"),
      href:COOPERATION_REGISTER_PATH[lang]+"#exclusive-strategy"
    }
  ];
  const order = [0,1,2];
  if (compact) {
    const offer = offers[selected];
    const tags = [t("Free", "Gratis"), t("Optional · paid", "Opcional · de pago"), t("No upfront payment", "Sin pago inicial")];
    const shortTitles = [t("Free registration", "Registro gratuito"), t("Paid MLS access", "Acceso MLS de pago"), t("Exclusive", "Exclusiva")];
    return <section id="routes" lang={lang} data-sticky-cta-guard className="global-desk-choice scroll-mt-24 bg-ivory px-5 py-12 md:px-8 md:py-16" aria-labelledby="global-desk-choice-heading">
      <div className="mx-auto max-w-6xl">
        <div className="global-desk-choice-head">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-ink">{t("Three ways to work together", "Tres formas de colaborar")}</p>
            <h2 id="global-desk-choice-heading" className="mt-3 font-serif text-4xl leading-tight text-navy-deep md:text-5xl">{t("Choose your level of support.", "Elija el alcance que necesita.")}</h2>
          </div>
          <p>{t("Start by registering your property free. Paid MLS access and the exclusive are optional.", "Empiece registrando su inmueble gratis. El acceso de pago al MLS y la exclusiva son opcionales.")}</p>
        </div>
        <div className="global-desk-choice-buttons" role="group" aria-label={t("Compare the three options", "Compare las tres opciones")}>
          {order.map(i => { const {Icon} = offers[i]; return <button key={i} type="button" aria-pressed={selected === i} aria-controls="global-desk-choice-detail" onClick={() => {setSelected(i); pushEvent("global_desk_option",{option:["register","campaign","exclusive"][i],language:lang});}}>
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
