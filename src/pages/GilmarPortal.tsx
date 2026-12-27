import {useEffect,useState} from "react";
import {Heart,Play,Search,SlidersHorizontal,ArrowUpRight,ChevronLeft,ChevronRight,X} from "lucide-react";
import {Helmet} from "react-helmet-async";
import {ReferralIntakeForm} from "../components/forms/ReferralIntakeForm";
import {BuyerMandateForm} from "../components/forms/BuyerMandateForm";
import {pushEvent} from "../lib/analytics";
import {openMiamiDeskChat} from "../lib/miamiDeskChat";
import "./gilmar-collection.css";

const galleries:Record<number,number[]>={0:[5,9,13,20],1:[2,20,21,3],2:[4,6,13],3:[0,4,5,11],4:[10,4,5],5:[3,4,5],6:[1,2,3],8:[1,2,3]};
const beds=[6,2,4,4,4,4,1,2,3];
const references:Record<number,string>={5:"199940",6:"244",8:"244"};
const homes = [
  [1,"Alcalá 109","Recoletos",4600000,"Duplex penthouse opposite El Retiro · 222 m² · Two suites · 14 m² terrace · Parking","Ático dúplex frente al Retiro · 222 m² · Dos suites · Terraza de 14 m² · Garaje"],
  [5,"Castellana","Salamanca",4950000,"High floor · 383 m² · Four bedrooms · Five bathrooms · 12 m² terrace · Parking optional","Planta alta · 383 m² · Cuatro dormitorios · Cinco baños · Terraza de 12 m² · Garaje opcional"],
  [0,"Garza 7","Ciudalcampo",3500000,"1,200 m² villa · Three parking spaces · Six bedrooms · Eight bathrooms · Garden","Chalet de 1.200 m² · Tres plazas de garaje · Seis dormitorios · Ocho baños · Jardín"],
  [2,"León 394","Ciudalcampo",4100000,"638 m² built · Four bedrooms and an office · 3,020 m² plot","638 m² construidos · Cuatro dormitorios y despacho · Parcela de 3.020 m²"],
  [3,"León 395","Ciudalcampo",4500000,"750 m² built · Four bedrooms and an office · 2,945 m² plot","750 m² construidos · Cuatro dormitorios y despacho · Parcela de 2.945 m²"],
  [4,"León 396","Ciudalcampo",3900000,"650 m² built · Four bedrooms and an office · 2,628 m² plot","650 m² construidos · Cuatro dormitorios y despacho · Parcela de 2.628 m²"],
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
  const storageKey="gilmar-saved-"+(dr?"dr":"es");
  const [saved,setSaved]=useState<number[]>(()=>{
    try{const data=JSON.parse(localStorage.getItem(storageKey)||"[]");return homes.map(h=>h[0]).filter(id=>(id>=6)===dr&&Array.isArray(data)&&data.includes(id))}catch{return []}
  });
  useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}},[saved,storageKey]);
  const [only,setOnly]=useState(false);
  const [purpose,setPurpose]=useState<"agent_registration"|"client_referral">(location.hash==="#client-referral"?"client_referral":"agent_registration");
  const [context,setContext]=useState("");
  const [buyer,setBuyer]=useState(false);
  const [edition,setEdition]=useState("");
  const [focus,setFocus]=useState<number|null>(null);
  const title=dr?t("Dominican Republic real estate","Viviendas en República Dominicana"):t("Spain real estate for Florida agents","Inmuebles en España para agentes de Florida");
  const desc=dr?t("Compare Bonita Beach and Bonita Golf in Cap Cana. Review floor plans with your client before requesting a specific unit.","Compare Bonita Beach y Bonita Golf en Cap Cana. Revise los planos con su cliente antes de consultar por una unidad."):t("Bring your client’s search to GILMAR. Our teams in Spain and Florida coordinate property details and visits through you.","Traslade la búsqueda de su cliente a GILMAR. Los equipos de España y Florida coordinan con usted la información y las visitas.");
  const href="https://homesprofessional.com"+(dr?island:base);
  const market=dr?t("Dominican Republic","República Dominicana"):t("Spain","España");
  const selected=homes.filter(([i])=>saved.includes(i)).map(h=>h[1]).join(", ");
  const hero=dr?photo(8):madrid;

  const [type,setType]=useState(""), [max,setMax]=useState(""), [min,setMin]=useState(""), [rooms,setRooms]=useState("");
  const [more,setMore]=useState(false), [sort,setSort]=useState(""), [slide,setSlide]=useState(0);
  const currency=dr?"US$":"€";
  const kinds=[t("Villa","Chalet"),t("Penthouse","Ático"),t("Apartment","Piso")];
  const kind=(id:number)=>id===1?1:id===0||[2,3,4].includes(id)?0:2;
  const money=(price:number)=>currency+price.toLocaleString(es?"es-ES":"en-US");
  const list=homes.filter(([id,name,area,price,en,spanish])=>{
    const terms=normalize([name,area,en,spanish,references[id],dr?"Cap Cana":"Madrid",id===1?"Salamanca Retiro":""].join(" "));
    return (id>=6)===dr&&(!only||saved.includes(id))&&(!type||String(kind(id))===type)&&price>=Number(min)&&(!max||price<=Number(max))&&beds[id]>=Number(rooms)&&normalize(query.trim()).split(/\s+/).every(word=>terms.includes(word));
  }).sort((a,b)=>Number(sort)*(a[3]-b[3]));
  const filtered=!!(only||query||type||max||min||rooms);
  function reset(){setOnly(false);setQuery("");setType("");setMin("");setMax("");setRooms("")}
  function results(){document.getElementById("featured-residences")?.scrollIntoView()}
  const current=homes.find(h=>h[0]===focus);
  const cover=(id:number)=>id===3?"/images/gilmar/dossier/3-0.jpg":photo(id);
  const gallery=current?[cover(current[0]),...(galleries[current[0]]||[]).filter(n=>n!==0).map(n=>"/images/gilmar/dossier/"+(current[0]===8?6:current[0])+"-"+n+".jpg"),...(dr?[photo(current[0]+3)]:[])]:[];
  const render=(i:number)=>dr||[2,3,4].includes(i);
  const plan=!!current&&(dr||current[0]===1)&&slide===gallery.length-1;
  function show(id:number){setSlide(0);setFocus(id);track(id===-1?"collection_video":"property_gallery")}
  const brief=[query,type&&kinds[Number(type)],min&&money(+min)+"+",max&&"≤ "+money(+max),rooms&&rooms+t("+ beds","+ dormitorios")].filter(Boolean).join(" · ");
  function track(action:string){pushEvent("gilmar_cta_click",{cta_type:action,cta_location:dr?"dominican_republic":"spain",language:lang})}
  function register(client:boolean,note=""){
    setBuyer(false);setPurpose(client?"client_referral":"agent_registration");setContext(note);
    track(client?"client_referral":"agent_registration");
    document.getElementById("register-desk")?.scrollIntoView();
  }
  useEffect(()=>{const hash=location.hash.slice(1);if(hash)document.getElementById(hash)?.scrollIntoView()},[]);
  return <>
    <Helmet><title>{title+" | GILMAR × United Realty Group"}</title><meta name="description" content={desc}/><link rel="canonical" href={href}/><meta property="og:title" content={title}/><meta property="og:description" content={desc}/><meta property="og:url" content={href}/><meta property="og:image" content={"https://homesprofessional.com"+hero}/></Helmet>

    <main id="main-content" className="gcp" lang={lang}>
      <nav aria-label="GILMAR" className="gc-nav">
        <a href={base+suffix}><img src="/images/gilmar/gilmar-logo-trimmed.png" alt="GILMAR"/></a>
        <span>{t("Miami Global Desk","Miami Global Desk")}</span>
        <div><a href={base+suffix} aria-current={!dr?"page":undefined}>{t("Spain","España")}</a>
        <a href={island+suffix} aria-current={dr?"page":undefined}>{t("Dominican Republic","Rep. Dominicana")}</a>
        <button aria-pressed={only} onClick={()=>{reset();setOnly(!only);requestAnimationFrame(results)}}><Heart size={17}/>{t("Saved","Guardadas")} ({saved.length})</button></div>
        <button onClick={()=>{setEs(!es);const url=new URL(location.href);url.searchParams.set("lang",es?"en":"es");history.replaceState(history.state,"",url);try{localStorage.setItem("gd-lang",es?"en":"es")}catch{}}}>{es?"English":"Español"}</button>

        <a href={"/"+suffix}>HomesProfessional <ArrowUpRight size={15}/></a>
      </nav>
      <section className="gc-poster" style={{backgroundImage:"linear-gradient(90deg,rgba(5,22,51,.93),rgba(8,26,52,.56) 37%,transparent 84%),url("+hero+")"}}>
        <h1>{t("Find a home","Encuentre casa")}<br/>{dr?t("in Cap Cana","en Cap Cana"):t("in Spain","en España")}</h1>
        <p>{dr?t("Compare Bonita Beach and Bonita Golf floor plans before requesting a unit for your client.","Compare los planos de Bonita Beach y Bonita Golf antes de consultar por una unidad."):t("Build a shortlist for your client. We’ll coordinate availability and visits with GILMAR through you.","Prepare una selección para su cliente. Coordinaremos con usted la disponibilidad y las visitas con GILMAR.")}</p>
        <button onClick={()=>show(-1)}><Play size={16} fill="currentColor"/>{t("Watch collection","Ver vídeo")}</button>
        <a href="#client-referral" onClick={()=>setPurpose("client_referral")}>{t("Refer a client","Presentar cliente")} →</a>
        {dr&&<small>Bonita Beach · {t("Rendering","Recreación")}</small>}
      </section>
      <form className="gc-find" id="spain-idx" role="search" onSubmit={e=>{e.preventDefault();track("search_collection");results()}}>
        <label><Search size={20}/><input aria-label={t("Location or reference","Zona o referencia")} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("Location or reference","Zona o referencia")}/></label>
        <select aria-label={t("Home type","Tipo de vivienda")} value={type} onChange={e=>setType(e.target.value)}><option value="">{t("Home type","Tipo de vivienda")}</option>{kinds.map((k,i)=>(!dr||i===2)&&<option key={i} value={i}>{k}</option>)}</select>
        <select aria-label={t("Max price","Precio máximo")} value={max} onChange={e=>setMax(e.target.value)}><option value="">{t("Max price","Precio máximo")} ({currency})</option>{(dr?[400000,650000,1000000,3000000]:[3500000,4000000,4500000,5000000]).map(n=><option key={n} value={n}>{money(n)}</option>)}</select>
        <button type="button" aria-expanded={more} onClick={()=>setMore(!more)}><SlidersHorizontal size={18}/>{t("Filters","Filtros")}{(rooms||min)?" •":""}</button>
        <button className="gc-btn">{t("Search","Buscar")}</button>
        {more&&<div><label>{t("Minimum price","Precio mínimo")} {currency}<input type="number" min="0" value={min} onChange={e=>setMin(e.target.value)}/></label>
        <label>{t("Bedrooms","Dormitorios")}<select value={rooms} onChange={e=>setRooms(e.target.value)}><option value="">{t("Any","Todos")}</option>{[1,2,3,4,5,6].map(n=><option value={n} key={n}>{n}+</option>)}</select></label>
        <button type="button" onClick={reset}>{t("Reset","Restablecer")}</button></div>}
      </form>
      <section id="featured-residences">
        <header><h2>{only?t("Saved homes","Viviendas guardadas"):dr?"Cap Cana":t("Madrid collection","Colección Madrid")}</h2>
        <span role="status">{list.length} / {dr?3:6} {t("dossiers","dosieres")}</span>
        <select aria-label={t("Sort","Ordenar")} value={sort} onChange={e=>setSort(e.target.value)}><option value="">{t("Featured","Destacadas")}</option><option value="1">{t("Price ↑","Precio ↑")}</option><option value="-1">{t("Price ↓","Precio ↓")}</option></select></header>
        <p>{t("Selected properties only. Confirm prices and availability before sharing.","Selección de inmuebles. Confirme los precios y la disponibilidad antes de compartirlos.")} {filtered&&<button className="gc-text" onClick={reset}>{t("Clear filters","Borrar filtros")}</button>}</p>
        {!list.length&&<p>{only?t("Save a home with the heart icon or clear filters.","Guarde una vivienda con el corazón o borre los filtros."):t("No match in these dossiers. Request a tailored search below.","Sin coincidencias en estos dosieres. Solicite una búsqueda personalizada.")}</p>}
        <div className="gc-grid">{list.map(([id,name,area,price,en,spanish])=>
          <article key={id}>
          <button className="gc-photo" onClick={()=>show(id)} aria-label={name}><img loading="lazy" src={cover(id)} alt={name}/><span>{dr?t("Gallery & plan","Galería y plano"):t("View gallery","Ver galería")} ↗</span></button>
          <button className="gc-heart" aria-label={t("Save ","Guardar ")+name} aria-pressed={saved.includes(id)} onClick={()=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}><Heart size={19} fill={saved.includes(id)?"currentColor":"none"}/></button>
          <strong>{dr?t("From ","Desde "):""}{money(price)}</strong>
          <h3><button onClick={()=>show(id)}>{name}</button></h3>
          <small>{area}{render(id)?t(" · Rendering"," · Recreación"):""}</small>
          <p>{es?spanish:en}</p>
          <button className="gc-text" onClick={()=>register(true,name)}>{t("Refer a client","Presentar cliente")} →</button>
          </article>)}</div>

        {focus!==null&&<dialog className="gc-plan" ref={el=>{if(el&&!el.open)el.showModal()}} onCancel={()=>setFocus(null)} aria-label={current?.[1]||market} onKeyDown={e=>{if(current&&(e.key==="ArrowRight"||e.key==="ArrowLeft"))setSlide((slide+gallery.length+(e.key==="ArrowRight"?1:-1))%gallery.length)}}>
        <header><h3>{current?.[1]||market}</h3><button aria-label={t("Close","Cerrar")} onClick={()=>setFocus(null)}><X/></button></header>
        {current?<><div><img src={gallery[slide]} alt={current[1]+" · "+(slide+1)}/>
        <button aria-label={t("Previous","Anterior")} onClick={()=>setSlide((slide+gallery.length-1)%gallery.length)}><ChevronLeft/></button>
        <button aria-label={t("Next","Siguiente")} onClick={()=>setSlide((slide+1)%gallery.length)}><ChevronRight/></button></div>
        <p aria-live="polite">{slide+1} / {gallery.length} · {plan?t("Floor plan","Plano"):render(current[0])?t("Project rendering","Recreación del proyecto"):t("Property photograph","Fotografía")} {references[current[0]]&&" · Ref. "+references[current[0]]}</p>
        <p>{es?current[5]:current[4]}</p>
        {(current[0]===6||current[0]===8)&&<p>{t("GVA’s design near Playa Juanillo includes a planned 15,000 m² artificial lagoon beach. Views vary by unit.","El proyecto de GVA cerca de Playa Juanillo prevé una playa artificial de 15.000 m². Las vistas dependen de la unidad.")}</p>}
        <button className="gc-btn" onClick={()=>{setFocus(null);register(true,current[1])}}>{t("Refer a client","Presentar cliente")}</button></>:<video autoPlay muted controls playsInline aria-label={t("Silent property slideshow","Presentación sin audio")} src={"/images/gilmar/"+(dr?"dr":"spain")+".mp4"}/>}
        </dialog>}
        <div className="gc-request"><button className="gc-btn" onClick={()=>register(false,[t("Tailored search","Búsqueda personalizada"),brief].filter(Boolean).join(" · "))}>{dr?t("Check unit availability","Consultar disponibilidad"):t("Request a wider Spain search","Ampliar búsqueda en España")} →</button>
        <button className="gc-text" onClick={()=>{track("ask_desk");openMiamiDeskChat()}}>{t("Ask the desk","Consultar al equipo")} ↗</button></div>
      </section>
      <section className="gc-network">
        <div><h2>{dr?t("From Florida to Cap Cana","De Florida a Cap Cana"):t("Your local team in Spain","Su equipo local en España")}</h2>
        <p>{dr?t("Bonita Beach emphasizes terrace living near Playa Juanillo. Bonita Golf sits at Las Iguanas. Ask for the unit number, floor, orientation and current terms before presenting either project.","Bonita Beach destaca por sus terrazas cerca de Playa Juanillo. Bonita Golf está en Las Iguanas. Solicite unidad, planta, orientación y condiciones antes de presentar el proyecto."):t("From Salamanca to the Costa del Sol, GILMAR’s local offices handle property searches and visits. Its specialist teams cover new developments, rentals and investment property.","Desde Salamanca hasta la Costa del Sol, las oficinas de GILMAR gestionan búsquedas y visitas. Sus equipos especializados cubren obra nueva, alquileres e inversión.")}</p>
        {!dr&&<><dl>{[["1983",t("Founded","Fundación")],["40+",t("Sales teams in Spain","Equipos en España")],["29",t("Teams in Madrid","Equipos en Madrid")]].map(([v,k])=><div key={v}><dt>{v}</dt><dd>{k}</dd></div>)}</dl>
        <a href="#register-desk" onClick={e=>{e.preventDefault();register(false,t("Local office introduction","Presentación a una oficina local"))}}>{t("Register for a local office introduction","Regístrese para conocer su oficina local")} →</a></>}
        <p>{t("Carlos Uzcategui, licensed in Florida since 2001, coordinates your introduction in English or Spanish through the Miami Global Desk at United Realty Group, which introduces selected international properties to South Florida licensed real estate agents. We confirm the local contact and written cooperation terms with your brokerage before a handoff.","Carlos Uzcategui, con licencia en Florida desde 2001, coordina su presentación en inglés o español a través del Miami Global Desk de United Realty Group, que presenta inmuebles internacionales seleccionados a agentes inmobiliarios con licencia en el sur de Florida. Confirmamos con su agencia el contacto local y las condiciones de colaboración por escrito antes de la derivación.")}</p>
        <a href="https://wa.me/19548656622">WhatsApp · Carlos ↗</a></div>
      <section id="client-referral" className="gc-intro"><h2>{t("Present properties to your client","Presente viviendas a su cliente")}</h2><div>
        <p>{t("Save the homes you want to present and register your client with permission. We review the introduction and confirm your brokerage before preparing materials. Agent branding requires separate approval.","Guarde las viviendas y registre al cliente con su autorización. Revisamos la presentación y verificamos su agencia antes de preparar el material. La marca de su agencia requiere aprobación adicional.")}</p>
        {selected&&<p>{selected}</p>}
        <select aria-label={t("Presentation","Presentación")} value={edition} onChange={e=>setEdition(e.target.value)}><option value="">{t("Presentation preference","Preferencia de presentación")}</option><option value="Neutral">{t("Unbranded","Sin marca")}</option><option value="Agent branding requested">{t("With my brokerage branding","Con la marca de mi agencia")}</option></select>
        <button className="gc-btn" onClick={()=>register(true,selected)}>{t("Register your client","Registrar cliente")}</button></div></section>

      </section>
      <section id="register-desk"><h2>{t("Work with the local team","Trabaje con el equipo local")}</h2>
        <button className="gc-text" onClick={()=>register(false)}>{t("Register as an agent","Registro de agente")}</button>
        <button className="gc-text" onClick={()=>register(true,selected)}>{t("Client referral","Registro de cliente")}</button>
        {!dr&&<button className="gc-text" onClick={()=>setBuyer(true)}>{t("I’m a buyer","Soy comprador")}</button>}
        {!dr&&<div hidden={!buyer}><BuyerMandateForm variant="gilmar-spain" language={lang}/></div>}<div hidden={buyer}>
        <p>{[market,context,purpose==="client_referral"&&edition?t(edition,edition==="Neutral"?"Sin marca":"Marca de agencia solicitada"):""].filter(Boolean).join(" · ")}</p>
        <ReferralIntakeForm language={lang} initialPurpose={purpose} sourcePage={dr?"gilmar-dominican-republic-referral":"gilmar-spain-referral"} propertyContext={[market,context,purpose==="client_referral"?edition:""].filter(Boolean).join(" · ")}/>
        </div>
      </section>

      <p className="gc-legal"><a href="/privacy">{t("Privacy","Privacidad")}</a> · {t("Carlos Uzcategui, REALTOR® · Florida Licensed Real Estate Sales Associate SL705771 · Listing promoted by United Realty Group · Equal Housing Opportunity","Carlos Uzcategui, REALTOR® · Asociado de ventas inmobiliarias con licencia en Florida SL705771 · Propiedad promocionada por United Realty Group · Equal Housing Opportunity")} · {t("REALTORS® are members of the National Association of REALTORS®.","Los REALTORS® son miembros de la National Association of REALTORS®.")}</p>
    </main></>
}


