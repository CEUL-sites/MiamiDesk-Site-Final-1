import { useEffect, useRef, useState } from "react";
import { pushEvent } from "../lib/analytics";

function meetingUrl(value?: string) {
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const origins = ["https://meetings.hubspot.com", "https://meetings-eu1.hubspot.com"];
  if (!origins.includes(url.origin) || url.pathname === "/") return null;
  return url;
}

export const sellerMeetingUrl = meetingUrl(import.meta.env?.VITE_SELLER_MEETING_URL);

export function SellerBooking({ url, service="seller", es=false }: { url: URL; service?:string; es?:boolean }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const booked = useRef(false);
  const embed = new URL(url.href);
  embed.searchParams.set("embed", "true");

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    function handleBooking(event: MessageEvent) {
      if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== url.origin) return;
      if (booked.current || event.data?.meetingBookSucceeded !== true) return;
      booked.current = true;
      pushEvent("consultation_booked", { form_name: "seller-hero", service, business_division: "sfl_seller" });
    }
    window.addEventListener("message", handleBooking);
    return () => window.removeEventListener("message", handleBooking);
  }, [open, url, service]);

  return (
    <div className="mt-4">
      <p className="text-sm leading-relaxed text-white/90">
        {es ? "Reserve 20 minutos con Carlos para revisar el precio, los gastos y su próxima mudanza." : <>Reserve 20 minutes with Carlos to discuss your likely sale price, what you could keep after closing and when to move.
        If you prefer, we’ll contact you to arrange a time.</>}
      </p>
      <button
        type="button"
        className="mt-4 w-full rounded-lg bg-gold-soft px-3 py-4 font-semibold text-navy-deep"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          pushEvent("consultation_calendar_open", { form_name: "seller-hero", service });
        }}
      >
        {es?"Reservar consulta de 20 minutos":"Book My 20-Minute Seller Consultation"}
      </button>
      <dialog
        ref={dialog}
        aria-label="Book a seller consultation"
        className="fixed inset-0 m-auto h-dvh max-h-dvh w-full max-w-3xl bg-white text-navy-deep backdrop:bg-black/60 sm:h-[90dvh] sm:rounded-xl"
        onClose={() => setOpen(false)}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-2 text-sm">
            <a className="underline" href={url.href} target="_blank" rel="noopener noreferrer">
              {es?"Abrir en otra pestaña":"Open calendar in a new tab"}
            </a>
            <button type="button" className="p-3 font-semibold" onClick={() => dialog.current?.close()}>
              {es?"Cerrar":"Close"}
            </button>
          </div>
          {open && (
            <iframe
              ref={frame}
              title="Schedule your 20-minute seller consultation"
              src={embed.href}
              className="min-h-0 w-full flex-1"
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
