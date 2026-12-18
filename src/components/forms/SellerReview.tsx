import { useState } from "react";
import { pushEvent } from "../../lib/analytics";

type Answers = Record<string,string>;
const fields = [
 ["bedrooms","Bedrooms","Dormitorios"],["bathrooms","Bathrooms","Baños"],
 ["livingArea","Living area (sq ft)","Superficie interior (pies²)"],
 ["condition","Condition","Estado"],["improvements","Recent improvements","Reformas recientes"],
 ["land","Lot size or acreage","Superficie del terreno"],["features","Other features","Otros detalles"],
 ["move","Next move or post-closing stay","Mudanza o permanencia tras la venta"],
];
const types=[["House","Casa"],["Condo","Condominio"],["Townhome","Casa adosada"],["Land","Terreno"],["Other","Otro"]];
const channels=[
 ["South Florida","Sur de Florida","We identify agents representing buyers for similar homes and review eligibility for local MLS distribution with United Realty Group.","Con United Realty Group, identificamos agentes de compradores de inmuebles similares y revisamos la distribución local por MLS."],
 ["National","Estados Unidos","For an eligible listing, we check participating portals and coordinate referrals with agents serving relocating buyers.","Para inmuebles elegibles, revisamos portales participantes y coordinamos referencias con agentes de compradores que se trasladan."],
 ["International","Internacional","When the property fits, we prepare bilingual materials and contact partners in Spain and Latin America. Placement varies by agreement.","Según el inmueble, preparamos material bilingüe y contactamos a colaboradores en España y Latinoamérica. La difusión depende de cada acuerdo."]
];

export function SellerReview({es,answers,update,confirmed,confirm}:{es:boolean;answers:Answers;update:(a:Answers)=>void;confirmed:boolean;confirm:()=>void}) {
 const [channel,setChannel]=useState(0);
 const [figures,setFigures]=useState(["","",""]);
 const lang=es?1:0;
 const set=(key:string,value:string)=>update({...answers,[key]:value});
 const land=answers.propertyType==="Land";
 const type=types.find(t=>t[0]===answers.propertyType);
 const valid=figures.every(v=>v.trim()!=="" && Number.isFinite(+v) && +v>=0) && +figures[0]>0;
 const net=+figures[0]-+figures[1]-+figures[2];
 return <div className="space-y-5 text-sm leading-relaxed text-navy">
  {!confirmed ? <button type="button" className="w-full bg-navy px-4 py-4 font-semibold text-white" onClick={()=>{confirm();pushEvent("property_location_confirmed",{form_name:"seller-intake"});pushEvent("seller_report_started",{form_name:"seller-intake"});}}>
   {es?"Confirmar dirección y preparar mi informe":"Confirm address and build my report"}
  </button> : <>
   <h4 className="font-serif text-2xl">{es?"Su propiedad":"Your property"}</h4>
   <div className="flex flex-wrap gap-2">{types.map(t=><button type="button" key={t[0]} aria-pressed={type===t} className="min-h-11 rounded border border-navy/30 px-3 aria-pressed:bg-navy aria-pressed:text-white" onClick={()=>{
    const next={...answers,propertyType:t[0]};
    if(t[0]==="Land") for(const k of ["bedrooms","bathrooms","livingArea"]) delete (next as Answers)[k];
    update(next);
   }}>{t[lang]}</button>)}</div>
   <details className="rounded border border-bone p-4">
    <summary className="cursor-pointer font-semibold">{es?"Detalles y objetivos opcionales":"Add features and moving plans (optional)"}</summary>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">{fields.slice(land?3:0).map(([key,en,spanish])=><label key={key}>{es?spanish:en}
     <input className="form-input w-full" maxLength={120} value={answers[key]||""} onChange={e=>set(key,e.target.value)} />
    </label>)}</div>
    <div className="mt-4 flex flex-wrap gap-4">{[["pool","Pool","Piscina"],["waterfront","Waterfront","Frente al agua"]].map(([key,en,spanish])=><label key={key}><input type="checkbox" checked={answers[key]==="yes"} onChange={e=>set(key,e.target.checked?"yes":"")} /> {es?spanish:en}</label>)}</div>
   </details>
   <div className="rounded bg-navy-deep p-5 text-white">
    <p className="font-mono text-xs uppercase tracking-widest text-gold">{es?"Vista previa · sus datos":"Report preview · your inputs"}</p>
    <p className="my-3 break-words font-serif text-xl">{[type?.[lang],...fields.filter(([k])=>answers[k]).map(f=>f[1+lang]+" "+answers[f[0]]),answers.pool&&(es?"Piscina":"Pool"),answers.waterfront&&(es?"Frente al agua":"Waterfront")].filter(Boolean).join(" · ") || (es?"Revisión de la ubicación":"Location review")}</p>
    <p>{land?(es?"Revisaremos acceso, uso permitido y ventas de terrenos comparables.":"We’ll review access, permitted use and comparable land sales."):answers.propertyType==="Condo"?(es?"Compararemos ventas del edificio, cuotas y derramas conocidas.":"We’ll compare building sales, association fees and known assessments."):answers.waterfront?(es?"Comprobaremos el tipo de acceso al agua antes de comparar ventas.":"We’ll check water access before comparing nearby sales."):es?"Contrastaremos estado, tamaño y competencia con ventas cercanas.":"We’ll compare size and condition against nearby sales and competing listings."}</p>
   </div>
   <details className="border-y border-bone py-4">
    <summary className="cursor-pointer font-semibold">{es?"Calcular el importe neto estimado":"Estimate what you could keep"}</summary>
    <p className="my-3">{es?"Escenario en USD. Los importes se quedan aquí. Incluya todos los gastos previstos.":"Your scenario in USD. Amounts stay on this page. Include all expected selling costs."}</p>
    {(es?["Precio hipotético","Saldo hipotecario","Gastos totales de venta"]:["Hypothetical sale price","Mortgage payoff","Total selling costs"]).map((label,i)=><label key={label} className="mb-2 block">{label}
     <input type="number" step="any" min="0" inputMode="decimal" className="form-input w-full" value={figures[i]} onChange={e=>setFigures(figures.map((v,j)=>i===j?e.target.value:v))}/>
    </label>)}
    <output className="font-serif text-xl">{valid?(es?"Neto estimado ":"Estimated net ")+net.toLocaleString(es?"es-US":"en-US",{style:"currency",currency:"USD"}):(es?"Precio menos hipoteca y gastos. Indique 0 si procede.":"Price less payoff and costs. Enter 0 where applicable.")}</output>
   </details>
   <h4 className="font-serif text-xl">{es?"Cómo llegaríamos a compradores":"How we would reach buyers"}</h4>
   <div className="flex flex-wrap gap-2">{channels.map((c,i)=><button type="button" key={i} aria-pressed={channel===i} className="min-h-11 border-b-2 border-bone px-2 aria-pressed:border-gold aria-pressed:font-bold" onClick={()=>setChannel(i)}>{c[lang]}</button>)}</div>
   <p aria-live="polite">{channels[channel][2+lang]}</p>
   <p>{es?"Carlos, con licencia en Florida desde 2001, revisará los datos y propondrá un calendario de venta y mudanza. Recibirá por correo un análisis con ventas comparables y un rango de precio si hay datos suficientes. No es una tasación.":"Licensed in Florida since 2001, Carlos will review the details and recommend a sale and move timeline. We’ll email a positioning review with comparable sales and a price range when supported by data. This is not an appraisal."}</p>
  </>}
 </div>;
}
