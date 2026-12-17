import {useEffect,useState} from "react";
import {Helmet} from "react-helmet-async";
import {Navbar} from "../components/Navbar";
import {Footer} from "../components/Footer";
import {MobileStickyCTA} from "../components/MobileStickyCTA";
import {ReferralIntakeForm} from "../components/forms/ReferralIntakeForm";
import {BuyerMandateForm} from "../components/forms/BuyerMandateForm";
import {pushEvent} from "../lib/analytics";
import {openMiamiDeskChat} from "../lib/miamiDeskChat";
import "./gilmar-collection.css";

const homes = [
  [1,"Alcalá 109","Recoletos",4600000,"Duplex penthouse opposite El Retiro · 222 m² · Two suites and parking","Ático dúplex frente al Retiro · 222 m² · Dos suites y garaje"],
  [5,"Castellana","Salamanca",4950000,"383 m² · Four bedrooms · 12 m² terrace · Parking optional","383 m² · Cuatro dormitorios · Terraza de 12 m² · Garaje opcional"],
  [0,"Garza 7","Ciudalcampo",3500000,"Detached villa · Six bedrooms · Eight bathrooms · Garden","Chalet independiente · Seis dormitorios · Ocho baños · Jardín"],
  [2,"León 394","Ciudalcampo",4100000,"Four bedrooms and an office · 3,020 m² plot","Cuatro dormitorios y despacho · Parcela de 3.020 m²"],
  [3,"León 395","Ciudalcampo",4500000,"Dossier reference · Four bedrooms and an office · 2,945 m² plot","Referencia de dosier · Cuatro dormitorios y despacho · Parcela de 2.945 m²"],
  [4,"León 396","Ciudalcampo",3900000,"Four bedrooms and an office · 2,628 m² plot","Cuatro dormitorios y despacho · Parcela de 2.628 m²"],
  [6,"Bonita Beach · 84 m²","Cap Cana",370000,"One principal bedroom plus service room · 67 m² inside and 17 m² terrace","Un dormitorio principal y cuarto de servicio · 67 m² interiores y 17 m² de terraza"],
  [7,"Bonita Golf · Type A","Las Iguanas",625000,"Two principal bedrooms · 134 m² total","Dos dormitorios principales · 134 m² totales"],
  [8,"Bonita Beach · Signature","Cap Cana",2600000,"Three bedrooms, family room and service room · 376–438 m²","Tres dormitorios, sala familiar y cuarto de servicio · 376–438 m²"]
] as const;
const base="/gilmar-spain", island=base+"/dominican-republic";
const photo=(id:number)=>"/images/gilmar/collection-"+id+(id>8?".webp":".jpg");
const madrid="/images/madrid-gran-via-editorial.webp";
const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");

export default function GilmarPortal({dr=false}:{dr?:boolean}){
  const [es,setEs]=useState(()=>{
    const lang=new URLSearchParams(location.search).get("lang");
    try{return lang?lang==="es":localStorage.getItem("gd-lang")==="es"}catch{return lang==="es"}
  });
  const t=(en:string,spanish:string)=>es?spanish:en;
  const lang=es?"es":"en", suffix="?lang="+lang;
  const [query,setQuery]=useState("");
  const [saved,setSaved]=useState<number[]>([]);
  const [only,setOnly]=useState(false);
  const [purpose,setPurpose]=useState<"agent_registration"|"client_referral">(location.hash==="#client-referral"?"client_referral":"agent_registration");
  const [context,setContext]=useState("");
  const [buyer,setBuyer]=useState(false);
  const [edition,setEdition]=useState("");
  const [focus,setFocus]=useState<number|null>(null);
  const title=dr?t("Dominican Republic real estate","Viviendas en República Dominicana"):t("Spain real estate for Florida agents","Inmuebles en España para agentes de Florida");
  const desc=dr?t("Compare Bonita Beach and Bonita Golf in Cap Cana. Review floor plans with your client before requesting a specific unit.","Compara Bonita Beach y Bonita Golf en Cap Cana. Revisa los planos con tu cliente antes de consultar por una unidad."):t("Bring your client’s search to GILMAR. Our teams in Spain and Florida coordinate property details and visits through you.","Traslada la búsqueda de tu cliente a GILMAR. Los equipos de España y Florida coordinan contigo la información y las visitas.");
  const href="https://homesprofessional.com"+(dr?island:base);
  const market=dr?t("Dominican Republic","República Dominicana"):t("Spain","España");
  const selected=homes.filter(([i])=>saved.includes(i)).map(h=>h[1]).join(", ");
  const hero=dr?photo(8):madrid;
  const list=homes.filter(([i,name,area,,en,spanish])=>(i>=6)===dr&&(!only||saved.includes(i))&&normalize([name,area,en,spanish,i<6&&area!=="Ciudalcampo"?"Madrid":""].join(" ")).includes(normalize(query.trim())));
  function track(action:string){pushEvent("gilmar_cta_click",{cta_type:action,cta_location:dr?"dominican_republic":"spain",language:lang})}
  function register(client:boolean,note=""){
    setBuyer(false);setPurpose(client?"client_referral":"agent_registration");setContext(note);
    track(client?"client_referral":"agent_registration");
    document.getElementById("register-desk")?.scrollIntoView();
  }
  useEffect(()=>{const hash=location.hash.slice(1);if(hash)document.getElementById(hash)?.scrollIntoView()},[]);
  return <>
    <Helmet><title>{title+" | GILMAR × United Realty Group"}</title><meta name="description" content={desc}/><link rel="canonical" href={href}/><meta property="og:title" content={title}/><meta property="og:description" content={desc}/><meta property="og:url" content={href}/><meta property="og:image" content={"https://homesprofessional.com"+hero}/></Helmet>
    <Navbar/><div className="gc-mast" aria-hidden="true"/>
    <main id="main-content" className={"gcp "+(dr?"gcp-dr":"")} lang={lang}>
      <div className="gc-top"><a href={"/global-desk"+suffix}>← HomesProfessional / Global Desk</a><span>United Realty Group</span></div>
      <nav aria-label="GILMAR" className="gc-nav"><a href={base+suffix}><img src="/images/gilmar/gilmar-logo-trimmed.png" alt="GILMAR Consulting Inmobiliario"/></a>
        <a href={base+suffix} aria-current={!dr?"page":undefined}>{t("Spain","España")}</a>
        <a href={island+suffix} aria-current={dr?"page":undefined}>{t("Dominican Republic","Rep. Dominicana")}</a>
        <a href="#spain-idx">{t("Agent workspace","Agentes")}</a>
        <button onClick={()=>{setEs(!es);const url=new URL(location.href);url.searchParams.set("lang",es?"en":"es");history.replaceState(history.state,"",url);try{localStorage.setItem("gd-lang",es?"en":"es")}catch{}}}>{es?"English":"Español"}</button>
      </nav>
      <section className="gc-poster" style={{backgroundImage:"url("+hero+")"}}>
        <small>{dr?t("GILMAR International · Caribbean","GILMAR Internacional · Caribe"):t("GILMAR · Established in Spain in 1983","GILMAR · En España desde 1983")}</small>
        <h1>{title}</h1><p>{desc}</p>
        <a className="gc-btn light" href="#featured-residences" onClick={()=>track("explore_new_developments")}>{dr?t("Compare residences ↓","Comparar viviendas ↓"):t("Explore Spain ↓","Explorar España ↓")}</a>
        <button className="gc-btn outline" onClick={()=>register(true)}>{t("Register your client","Registrar cliente")}</button>
        {dr&&<small className="gc-caption">{t("Project rendering","Recreación del proyecto")}</small>}
      </section>
      <section className="gc-intro"><h2>{dr?t("Three models, two developments","Tres tipologías, dos promociones"):t("Local expertise across Spain","Experiencia local en toda España")}</h2>
        <div><p>{dr?t("Compare the terrace layouts at Bonita Beach with the two-bedroom floor plan at Bonita Golf. Renderings illustrate the developments. Starting prices do not identify a specific unit, floor or view.","Compara las terrazas de Bonita Beach con la distribución de dos dormitorios de Bonita Golf. Las recreaciones ilustran las promociones. Los precios iniciales no corresponden a una unidad, planta o vista concreta."):t("GILMAR has advised buyers and sellers since 1983 through its network of offices in Spain. United Realty Group coordinates introductions from Florida. Start with Madrid or request a selection for another region.","Desde 1983, GILMAR asesora a compradores y vendedores a través de su red de oficinas en España. United Realty Group coordina las presentaciones desde Florida. Empieza por Madrid o solicita una selección en otra región.")}</p>
        <button className="gc-text" onClick={()=>register(false,dr?"Cap Cana · Unit availability":"Spain · Tailored property search")}>{dr?t("Request current availability","Consultar disponibilidad"):t("Request a Spain shortlist","Solicitar selección en España")}</button></div>
      </section>
      <section id="spain-idx"><small>GILMAR / {market}</small><h2 id="featured-residences">{dr?t("Beach & golf residences","Residencias de playa y golf"):t("Featured homes in Madrid","Viviendas destacadas en Madrid")}</h2>
        <div className="gc-tools"><input type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label={t("Search this collection","Buscar en esta selección")} placeholder={t("Search this collection","Buscar en esta selección")}/>
        <button className="gc-btn" aria-pressed={only} onClick={()=>setOnly(!only)}>{only?t("Show all","Ver todas"):t("Saved","Guardadas")+" ("+saved.length+")"}</button>
        <button className="gc-text" onClick={()=>{track("ask_desk");openMiamiDeskChat()}}>{t("Ask the Global Desk","Consultar al Global Desk")} ↗</button></div>
        {!list.length&&<p role="status">{t("No matches. Clear your search or show all homes.","Sin resultados. Borra la búsqueda o muestra todas las viviendas.")}</p>}
        {(dr?["Cap Cana"]:["Madrid","Ciudalcampo"]).map(group=>{
          const items=list.filter(h=>dr||(h[2]==="Ciudalcampo")===(group==="Ciudalcampo"));
          return items.length?<div key={group}><h3>{group}</h3><div className="gc-grid">{items.map(([id,name,area,price,en,spanish])=>
          <article key={id}>
            {id===3 ? (
              <header style={{aspectRatio:"1.6",display:"grid",alignContent:"center",justifyItems:"center",gap:10,background:"#172e37",color:"#fff"}}>
                <span style={{fontSize:12,letterSpacing:"0.18em",color:"#e3c9a1"}}>CIUDALCAMPO</span>
                <span style={{font:"normal 42px Georgia, serif"}}>750 m²</span>
                <span>{t("Built area · Villa 395","Superficie construida · Vivienda 395")}</span>
              </header>
            ) : <img width="1000" height="625" loading="lazy" src={photo(id)} alt={name}/>}
            <div>
            <small>{area}{(dr||id===2||id===4)?t(" · Rendering"," · Recreación"):""}</small>
            <h3>{name}</h3><strong>{dr?t("From US$","Desde US$"):"€"}{price.toLocaleString(es?"es-ES":"en-US")}</strong>
            <p>{es?spanish:en}</p>
            {dr&&<button className="gc-text" onClick={()=>setFocus(id)}>{t("View floor plan","Ver plano")} ↗</button>}
            <div><button className="gc-btn" onClick={()=>register(true,name)}>{t("Refer a client","Presentar cliente")}</button>
            <button className="gc-text" aria-pressed={saved.includes(id)} onClick={()=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}>{saved.includes(id)?t("✓ Saved","✓ Guardada"):t("Save","Guardar")}</button></div>
          </div></article>)}</div></div>:null
        })}
        {focus!==null&&<dialog className="gc-plan" ref={el=>{if(el&&!el.open)el.showModal()}} onCancel={()=>setFocus(null)} aria-label={t("Floor plan","Plano")}><button className="gc-btn" onClick={()=>setFocus(null)}>{t("Close","Cerrar")} ×</button><h3>{homes.find(h=>h[0]===focus)?.[1]}</h3><img src={photo(focus+3)} alt={t("Developer floor plan","Plano del promotor")}/></dialog>}
        <p>{t("Confirm price, specifications and availability with the local team before presenting a property.","Confirma el precio, las características y la disponibilidad con el equipo local antes de presentar una vivienda.")}</p>
      </section>
      <section className="gc-poster gc-cross" style={{backgroundImage:"url("+(dr?madrid:photo(7))+")"}}>
        <small>GILMAR International</small><h2>{dr?t("Explore Spain","Descubre España"):t("Dominican Republic","República Dominicana")}</h2>
        <p>{dr?"Madrid · Ciudalcampo":t("Bonita Beach and Bonita Golf · Rendering","Bonita Beach y Bonita Golf · Recreación")}</p>
        <a className="gc-btn light" href={(dr?base:island)+suffix}>{t("Explore properties →","Ver viviendas →")}</a>
      </section>
      <section id="client-referral" className="gc-intro"><h2>{t("Present properties to your client","Presenta viviendas a tu cliente")}</h2><div>
        <p>{t("Save the homes you want to present and register your client with permission. We review the introduction and confirm your brokerage before preparing materials. Agent branding requires separate approval.","Guarda las viviendas y registra al cliente con su permiso. Revisamos la presentación y verificamos tu agencia antes de preparar el material. Tu marca requiere aprobación adicional.")}</p>
        {selected&&<p>{selected}</p>}
        <select aria-label={t("Presentation","Presentación")} value={edition} onChange={e=>setEdition(e.target.value)}><option value="">{t("Presentation preference","Preferencia de presentación")}</option><option value="Neutral">{t("Unbranded","Sin marca")}</option><option value="Agent branding requested">{t("With my brokerage branding","Con la marca de mi agencia")}</option></select>
        <button className="gc-btn" onClick={()=>register(true,selected)}>{t("Register your client","Registrar cliente")}</button></div></section>
      <section id="register-desk"><h2>{t("Work with the local team","Trabaja con el equipo local")}</h2>
        <button className="gc-text" onClick={()=>register(false)}>{t("Register as an agent","Registro de agente")}</button>
        <button className="gc-text" onClick={()=>register(true,selected)}>{t("Client referral","Registro de cliente")}</button>
        {!dr&&<button className="gc-text" onClick={()=>setBuyer(true)}>{t("I’m a buyer","Soy comprador")}</button>}
        {!dr&&<div hidden={!buyer}><BuyerMandateForm variant="gilmar-spain" language={lang}/></div>}<div hidden={buyer}>
        <p>{[market,context,purpose==="client_referral"&&edition?t(edition,edition==="Neutral"?"Sin marca":"Marca de agencia solicitada"):""].filter(Boolean).join(" · ")}</p>
        <ReferralIntakeForm language={lang} initialPurpose={purpose} sourcePage={dr?"gilmar-dominican-republic-referral":"gilmar-spain-referral"} propertyContext={[market,context,purpose==="client_referral"?edition:""].filter(Boolean).join(" · ")}/>
        </div>
      </section>

      <p className="gc-legal">Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity</p>
    </main><Footer/><MobileStickyCTA lang={lang}/></>
}
