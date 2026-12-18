import { useState } from "react";
import { CONTACT } from "../constants";
import { pushEvent } from "../lib/analytics";
import { SellerBooking, sellerMeetingUrl } from "./SellerBooking";

export const services = {
  seller: ["Seller strategy", "Estrategia de venta"],
  valuation: ["Property valuation review", "Revisión de valoración"],
  buyer: ["Buyer consultation", "Consulta de compra"],
  investment: ["Investment opportunities", "Oportunidades de inversión"],
  international: ["International property", "Propiedad internacional"],
};
export type Service = keyof typeof services;
export function Consultation({initial,es=false}:{initial:Service; es?:boolean}) {
 const [service,setService]=useState(initial);
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
 const seller=service==="seller" || service==="valuation";
 const label=services[service][es?1:0];
 const message=(es?"Hola Carlos, quisiera coordinar una consulta sobre ":"Hello Carlos, I would like to schedule a consultation about ")+label+" ("+zone+").";
 return <section className="mx-auto my-6 max-w-lg rounded-lg border border-gold/40 bg-navy-deep p-5 text-left text-white">
  <label className="block text-sm">{es?"Elija su consulta":"Choose your consultation"}
   <select className="mt-2 block min-h-12 w-full rounded bg-white px-3 text-navy" value={service} onChange={e=>setService(e.target.value as Service)}>
    {(Object.keys(services) as Service[]).map(k=><option key={k} value={k}>{services[k][es?1:0]}</option>)}
   </select>
  </label>
  <p className="my-3 text-sm text-white/85">{es?"Zona local":"Local time zone"} · {zone}. {es?"La cita quedará reservada cuando reciba confirmación.":"Your appointment is reserved once you receive confirmation."}</p>
  {seller && sellerMeetingUrl ? <SellerBooking url={sellerMeetingUrl} service={service} es={es}/> :
  <a className="inline-block rounded bg-gold-soft px-4 py-3 font-semibold text-navy" href={"mailto:"+CONTACT.email+"?subject="+encodeURIComponent(label)+"&body="+encodeURIComponent(message)} onClick={()=>pushEvent("consultation_time_requested_click",{service,method:"email"})}>{es?"Solicitar horario por correo":"Request a time by email"}</a>}
  <a className="mt-3 block py-2 text-sm text-white underline" href={"https://wa.me/19548656622?text="+encodeURIComponent(message)} target="_blank" rel="noreferrer" onClick={()=>pushEvent("consultation_time_requested_click",{service,method:"whatsapp"})}>{es?"Solicitar horario por WhatsApp":"Request a time on WhatsApp"}</a>
 </section>;
}

export function meetingPreference(service: Service, requested: boolean) {
 return {requestedService:service, appointmentStatus:requested?"time_requested":"no_time_requested",
  visitorTimezone:Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"};
}
export function TimeRequest({es,checked,onChange}:{es:boolean;checked:boolean;onChange:(v:boolean)=>void}) {
 return <label className="my-4 flex items-start gap-3 text-sm">
  <input type="checkbox" className="mt-1 h-4 w-4" checked={checked} onChange={e=>onChange(e.target.checked)} />
  <span>{es?"Quiero recibir horarios disponibles por correo electrónico.":"Please email me available consultation times."}</span>
 </label>;
}
