import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Copy, LockKeyhole } from "lucide-react";
import { pushEvent, trackLead } from "../../lib/analytics";
import { COOPERATION_REGISTER_PATH } from "../CooperationRoutes";
import { matchFormName, requestMatch, type Lang, type MatchKind } from "./privateMatch";
import { AgentSearch } from "../portal/AgentSearch";

export function Invitation({lang}: {lang:Lang}) {
  const es = lang === "es";
  const [copy,setCopy] = useState<"idle"|"done"|"manual">("idle");
  // Never derive this link from location, a form field or a submitted record.
  const link = "https://homesprofessional.com" + COOPERATION_REGISTER_PATH[lang] + "#register";
  const invite = (es ? "Registre gratis su inmueble en el Registro Global de Cooperación de Miami Global Desk y ofrezca un pago de referido a los agentes inmobiliarios con licencia del sur de Florida. " :
    "Register your property free on the Miami Global Desk cooperation registry and offer a referral payment to South Florida licensed real estate agents. ") + link;
  return <div className="match-invite">
    <strong>{es ? "Invitar a otro profesional" : "Invite a colleague"}</strong>
    <p>{es ? "Solo se comparte la invitación, sin datos de su solicitud." : "Only the invitation is shared. Your request stays private."}</p>
    <button type="button" onClick={async () => {
      try { await navigator.clipboard.writeText(invite); setCopy("done"); }
      catch { setCopy("manual"); }
    }}><Copy size={16} aria-hidden="true"/>{es ? "Copiar invitación" : "Copy invitation"}</button>
    <a target="_blank" rel="noopener noreferrer" href={"https://wa.me/?text="+encodeURIComponent(invite)}>WhatsApp ↗</a>
    <div role="status">{copy === "done" ? (es ? "Invitación copiada" : "Invitation copied") : copy === "manual" ? invite : ""}</div>
  </div>;
}

export function PrivateMatchForm({lang, intent}: {lang:Lang; intent:Exclude<MatchKind,"portfolio">}) {
  const t = (en:string,es:string) => lang === "es" ? es : en;
  const [reference,chooseReference] = useState("");
  const [portfolio,setPortfolio] = useState(false);
  const kind = intent === "property" && portfolio ? "portfolio" : intent;
  const buyer = kind === "buyer", campaign = kind === "campaign", exclusive = kind === "exclusive";
  const multiple = campaign || kind === "portfolio";
  const [role,setRole] = useState(exclusive ? "owner" : "");
  const [transaction,setTransaction] = useState("sale");
  const [status,setStatus] = useState<"idle"|"sending"|"error"|"success">("idle");
  const sending = status === "sending";
  const [contact,setContact] = useState({name:"",email:"",company:""});
  const rendered = useRef(Date.now());
  const started = useRef(false);
  const section = useRef<HTMLDivElement>(null);
  const formName = matchFormName(kind,lang);
  const event = (step:string) => pushEvent("global_desk_match_step",{step, language:lang, intent:kind});
  useEffect(() => {
    if (status === "success") {
      section.current?.focus({preventScroll:true});
      section.current?.scrollIntoView({block:"start"});
    }
  },[status]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    event("attempt");
    try {
      await requestMatch(data,kind,lang,rendered.current);
    } catch {
      setStatus("error");
      event("unconfirmed");
      return;
    }
    setStatus("success");
    event("received");
    trackLead(buyer ? "agent" : "seller",{form:formName,language:lang,intent:kind});
  }

  const title = buyer ? t("Tell us what your buyer needs","Indíquenos qué busca su comprador") :
    campaign ? t("90-day campaign review","Revisión de campaña de 90 días") :
    exclusive ? t("Discuss an exclusive mandate","Consultar una exclusiva") :
    t("Free private review","Revisión privada gratuita");
  const intro = buyer ? t("For Florida agents. Send your criteria privately and we will review them for a match. Do not include your buyer’s identity.","Para agentes de Florida. Envíe sus criterios de forma privada y valoraremos si hay un inmueble que encaje. No incluya la identidad del comprador.") :
    campaign ? t("For 3+ authorized international properties for sale. We review eligibility for a paid campaign with bilingual pages, Florida agent outreach and inquiry routing. Miami MLS placement requires approval. No payment at this step.","Para 3 o más inmuebles internacionales en venta con autorización. Evaluamos una campaña de pago con fichas bilingües, contacto con agentes y gestión de consultas. El alta en el MLS de Miami requiere aprobación. Sin pago en este paso.") :
    exclusive ? t("For owners considering a separate sales mandate. This request creates no agreement.","Para propietarios que estudian un encargo de venta por separado. Esta consulta no crea un contrato.") :
    t("Carlos reviews your property against Florida agents’ searches. No call, fee offer, public page or promotion.","Carlos compara su inmueble con las búsquedas de agentes de Florida. Sin llamada, oferta de honorarios, página pública ni promoción.");
  const again = () => {
    rendered.current = Date.now();
    started.current = false;
    setStatus("idle");
    setTransaction("sale");
    setPortfolio(false);
    chooseReference("");
    requestAnimationFrame(() => {section.current?.scrollIntoView(); section.current?.querySelector<HTMLInputElement>("input[name=location]")?.focus({preventScroll:true});});
  };

  return <div className="match-box" ref={section} tabIndex={-1} lang={lang}>
    {status === "success" ? <div className="match-done">
      <CheckCircle2 size={32} aria-hidden="true"/>
      <h2 role="status">{reference ? t("Terms request received","Solicitud de condiciones recibida") : campaign ? t("Campaign review requested","Revisión de campaña solicitada") : buyer ? t("Buyer brief received","Búsqueda recibida") : t("Review request received","Solicitud de revisión recibida")}</h2>
      <p>{buyer ? t("Carlos will check your brokerage and email you about possible matches. You retain the buyer relationship.","Carlos verificará su agencia y le escribirá sobre posibles coincidencias. Usted mantiene la relación con su comprador.") :
        t("Carlos will review your authority and email you about next steps. Your local representative handles visits. No registration, publication or mandate has been approved.","Carlos revisará su autorización y le escribirá con los próximos pasos. Su representante local gestiona las visitas. Aún no se ha aprobado ningún registro, publicación ni encargo.")}</p>
      {intent === "property" || buyer ? <button className="match-send" type="button" onClick={again}>{buyer ? t("Start another brief","Iniciar otra búsqueda") : t("Add another property","Añadir otro inmueble")}</button> :
        <a className="match-send" href="#register">{t("Add another property","Añadir otro inmueble")}</a>}
      {intent==="property" && <a className="mt-4 inline-block underline" href="#campaign-review" onClick={()=>event("campaign_interest")}>{t("Have 3+ authorized properties? Request a separate campaign review","¿Tiene 3 o más inmuebles autorizados? Solicite una revisión de campaña aparte")}</a>}
      <Invitation lang={lang}/>
    </div> : <>
      <div className="match-head"><small><LockKeyhole size={15} aria-hidden="true"/> Miami Global Desk</small>
        <h2>{title}</h2><p>{intro}</p>
      </div>
      <form aria-label={title} onSubmit={submit} method="post" action="/" autoComplete="on"
        onFocus={() => { if (!started.current) { started.current = true; event("start"); } }}>
        <input type="hidden" name="form-name" value={formName}/>
        <div hidden><input name="bot-field" tabIndex={-1} autoComplete="off"/></div>
        <fieldset disabled={sending}>
          <legend className="sr-only">{title}</legend>
          {intent === "property" && <div className="match-toggle" role="group" aria-label={t("Review scope","Alcance de la revisión")}>
            {[false,true].map(many => <button key={String(many)} type="button" aria-pressed={portfolio===many}
              onClick={() => {setPortfolio(many); event(many ? "portfolio" : "single");}}>
              {many ? t("Portfolio · 2+","Cartera · 2+") : t("One property","Un inmueble")}
            </button>)}
          </div>}
          <div className="match-grid">
            {!buyer && !exclusive && <label>{t("Your role","Su función")}
              <select name="role" required value={role} onChange={e=>setRole(e.target.value)}>
                <option value="">{t("Select","Seleccione")}</option>
                <option value="agency">{t("Agency","Agencia")}</option>
                <option value="developer">{t("Developer","Promotor")}</option>
                <option value="agent">{t("Agent","Agente")}</option>
                <option value="owner">{t("Owner or landlord","Propietario o arrendador")}</option>
                <option value="professional">{t("Other authorized professional","Otro profesional autorizado")}</option>
              </select>
            </label>}
            {exclusive && <input type="hidden" name="role" value="owner"/>}
            {intent === "property" ? <label>{t("Transaction","Operación")}
              <select name="transaction" value={transaction} onChange={e=>setTransaction(e.target.value)}>
                <option value="sale">{t("Sale","Venta")}</option><option value="rent">{t("Rental","Alquiler")}</option>
              </select></label> : !buyer && <input type="hidden" name="transaction" value="sale"/>}
            {transaction === "rent" && <p className="match-wide">{t("Rental requests are reviewed individually. No promotion or placement is included.","Revisamos cada alquiler por separado. No incluye promoción ni publicación.")}</p>}
            {multiple && <label>{t("Property count","Número de inmuebles")}<input type="number" inputMode="numeric" name="count" required min={campaign?3:2} max={100000}/></label>}
            <label>{buyer ? t("Destination · city and country","Destino · ciudad y país") : t("City and country","Ciudad y país")}
              <input name="location" required maxLength={110} pattern=".*\S.*" placeholder={t("Marbella, Spain","Marbella, España")}/></label>
            <label>{t("Property type","Tipo de inmueble")}
              <select name="type" required defaultValue=""><option value="">{t("Select","Seleccione")}</option>
                {["villa","apartment","new_build","plot","penthouse","other"].map((item,i)=><option value={item} key={item}>{[t("House or villa","Casa o villa"),t("Apartment","Piso"),t("New development","Obra nueva"),t("Land","Terreno"),t("Penthouse","Ático"),t("Other / mixed","Otro / varios")][i]}</option>)}
              </select></label>
            {!multiple && <div className="match-price">
              <label>{buyer?t("Max. budget","Presupuesto máx."):transaction==="rent"?t("Monthly rent","Alquiler mensual"):t("Asking price","Precio de venta")}<input type="number" name="amount" min="1" step="any" inputMode="decimal" required/></label>
              <label>{t("Currency","Moneda")}<select name="currency" defaultValue={buyer && lang==="en"?"USD":"EUR"}>{["EUR","USD","GBP","MXN","COP","DOP","BRL","ARS","PEN","CLP","CAD","CHF","AED"].map(c=><option key={c}>{c}</option>)}</select></label>
            </div>}
            {buyer && <label>{t("Minimum bedrooms","Dormitorios mínimos")}<select name="beds"><option value="">{t("Any","Cualquiera")}</option>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n}+</option>)}</select></label>}
            {buyer ? <label>{t("Purchase timeline","Plazo de compra")}
              <select required name="timeline" defaultValue=""><option value="">{t("Select","Seleccione")}</option>
                <option value="0-3 months">{t("Within 3 months","Hasta 3 meses")}</option><option value="3-6 months">{t("3–6 months","3–6 meses")}</option>
                <option value="6+ months">{t("Over 6 months","Más de 6 meses")}</option><option value="flexible">{t("Flexible","Flexible")}</option>
              </select></label> :
              <label>{multiple?t("Portfolio reference (optional)","Referencia de cartera (opcional)"):t("Property reference (optional)","Referencia del inmueble (opcional)")}
                <input name="reference" maxLength={70} placeholder={t("Internal code only","Solo código interno")}/></label>}
          </div>
          {buyer && <AgentSearch lang={lang} reference={reference} choose={chooseReference}/>}
          <h3>{buyer?t("Your professional details","Sus datos profesionales"):t("Where should Carlos reply?","¿Dónde le responde Carlos?")}</h3>
          <div className="match-grid">
            <label>{t("Your name","Su nombre")}<input name="name" autoComplete="name" required maxLength={90} pattern=".*\S.*" value={contact.name} onChange={e=>setContact({...contact,name:e.target.value})}/></label>
            <label>{t("Your email","Su correo")}<input name="email" type="email" autoComplete="email" required maxLength={150} value={contact.email} onChange={e=>setContact({...contact,email:e.target.value})}/></label>
            {(buyer || (role && role!=="owner")) && <label className="match-wide">{buyer?t("Florida brokerage","Agencia de Florida"):t("Company","Empresa")}<input name="company" required autoComplete="organization" maxLength={110} pattern=".*\S.*" value={contact.company} onChange={e=>setContact({...contact,company:e.target.value})}/></label>}
          </div>
          <label className="match-check"><input type="checkbox" required name="authority"/>{buyer?t("I am a Florida agent authorized to make this search. I have omitted client identity.","Soy agente de Florida con autorización para esta búsqueda. He omitido la identidad del cliente."):t("I own the property or have written authority to submit this inventory for review.","Soy titular o tengo autorización escrita para presentar estos inmuebles a revisión.")}</label>
          {!buyer && <label className="match-check"><input type="checkbox" name="discuss"/>{t("I’m open to discussing cooperation, subject to written brokerage review (optional).","Acepto conversar sobre colaboración, sujeta a revisión escrita entre agencias (opcional).")}</label>}
          <label className="match-check"><input type="checkbox" name="consent" required/><span>{t("I agree to private review and email follow-up on this request. ","Acepto la revisión privada y el contacto por correo sobre esta solicitud. ")}<a href="/privacy" target="_blank" rel="noopener noreferrer">{t("Privacy policy","Privacidad")}</a></span></label>
          {status==="error" && <p role="alert">{t("Receipt unconfirmed. Check the fields and retry. Your answers are still here.","No se confirmó la recepción. Revise los campos y vuelva a intentarlo. Conservamos sus respuestas en pantalla.")}</p>}
          <button type="submit" className="match-send">{sending?t("Sending…","Enviando…"):buyer?(reference?t("Send private terms request","Enviar solicitud privada de condiciones"):t("Send buyer brief","Enviar búsqueda")):campaign?t("Request campaign review","Solicitar revisión de campaña"):exclusive?t("Request an exclusive strategy review","Solicitar estrategia en exclusiva"):multiple?t("Request portfolio review","Solicitar revisión de cartera"):t("Request free private review","Solicitar revisión privada gratis")} <ArrowRight size={18} aria-hidden="true"/></button>
        </fieldset>
      </form>
    </>}
  </div>;
}
