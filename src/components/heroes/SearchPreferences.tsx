import { useEffect, useRef, useState } from "react";
import { restoreManualAddressEntry } from "../heroSellerFormModel";
import { loadGooglePlaces } from "../../lib/googlePlaces";

export const objectives=[
 ["Primary residence","Residencia principal","hero/home-mobile",0],
 ["Luxury estate","Residencia de lujo","hero/sellers",0],
 ["Waterfront","Frente al agua","homepage-hero-waterfront-v2",0],
 ["Condominium","Condominio","buyers-architecture-mobile",1],
 ["Second home","Segunda vivienda","hero/buyers-mobile",0],
 ["Investment","Inversión","hero/markets-mobile",0],
 ["Multifamily","Multifamiliar","buyers-architecture",2],
 ["Equestrian","Ecuestre","ranch/ranch-hero-poster",3],
 ["Land & development","Terreno y desarrollo","ranch/ranch-hero-poster",4],
 ["New construction","Obra nueva","hero/buyers",1],
 ["Distressed sales","Venta especial","hero/markets",0],
 ["International","Internacional","global-desk-hero-madrid-v2",0]
] as const;
export type Criteria=Record<string,string>;
export function searchFields(asset:number,invest:boolean,world:boolean){
 return [
  ["otherMarkets","Additional cities or neighborhoods","Otras ciudades o barrios"],
  ["financing","Cash or financing","Fondos propios o financiación"],
  ...(asset<2?[
   ["beds","Minimum bedrooms","Dormitorios mínimos"],["baths","Minimum bathrooms","Baños mínimos"],
   ["features","Features and lifestyle priorities","Características y preferencias"]]:[]),
  ...(invest||asset===2?[
   ["units","Number of units","Número de unidades"],["target","Income or return objective","Objetivo de renta o rentabilidad"],
   ["renovation","Renovation plans","Reformas previstas"],["hold","Holding period","Plazo de tenencia"]]:[]),
  ...(asset>=3?[
   ["acreage","Acreage","Superficie"],["use","Intended use and development","Uso y desarrollo previstos"],
   ["infrastructure","Utilities and access","Servicios y accesos"],["zoning","Zoning requirements","Requisitos urbanísticos"],
   ["rural","Agriculture or equestrian needs","Necesidades agrícolas o ecuestres"]]:[]),
  ...(world?[["country","Country","País"],["language","Preferred language","Idioma preferido"]]:[])
 ];
}

export function MarketInput({world,es,value,change}:{world:boolean;es:boolean;value:string;change:(v:string)=>void}){
 const ref=useRef<HTMLInputElement>(null);
 const [map,setMap]=useState("");
 const [ready,setReady]=useState(false);
 const placeholder=world?"Madrid, Spain":"Weston, Miami Beach…";
 const [focus,setFocus]=useState(false);
 useEffect(()=>{
  if(!focus) return;
  let active=true,listener:google.maps.MapsEventListener|undefined;
  const fallback=()=> {
   if(!active)return;
   setReady(false);
   requestAnimationFrame(()=>{if(active)restoreManualAddressEntry(ref.current,placeholder)});
  };
  loadGooglePlaces(()=>{
   if(!active || !ref.current)return;
   try {
    const places=new google.maps.places.Autocomplete(ref.current,{types:["(regions)"],fields:["formatted_address","name"],...(!world?{componentRestrictions:{country:"us"}}:{})});
    listener=places.addListener("place_changed",()=>{
     const place=places.getPlace();
     change((place.formatted_address||place.name||ref.current?.value||"").slice(0,70));
     setMap("");
    });
    setReady(true);
   }catch{fallback()}
  },fallback);
  return ()=>{active=false;listener?.remove()};
 },[focus,world,change]);
 return <>
  <label>{world?(es?"Ciudad o región y país":"City or region and country"):(es?"Ciudad o barrio":"City or neighborhood")}
   <input ref={ref} required maxLength={70} value={value} onFocus={()=>setFocus(true)} onChange={e=>{change(e.target.value);setMap("")}} list={ready?undefined:"hp-areas"} placeholder={placeholder} />
  </label>
  {value.trim() && <button type="button" className="hero-panel-secondary" aria-expanded={!!map} onClick={()=>setMap(map?"":value.trim())}>{map?(es?"Ocultar mapa":"Hide map"):(es?"Ver zona en Google Maps":"Preview area on Google Maps")}</button>}
  {map && <iframe className="mt-2 h-52 w-full border-0" title={es?"Zona de búsqueda":"Search area"} src={"https://www.google.com/maps?q="+encodeURIComponent(map+(world?"":", Florida"))+"&output=embed"} referrerPolicy="no-referrer"/>}
 </>;
}
