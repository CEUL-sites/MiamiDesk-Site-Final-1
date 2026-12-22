import { MessageCircle, PhoneCall } from "lucide-react";
import { CONTACT } from "../../constants";
import { trackMicroConversion } from "../../lib/analytics";
import { COPY } from "./assistantCopy";
import type { AssistantLang } from "./registrationModel";

/** One WhatsApp number on every page and in both languages: +1 954 865 6622. */
export const whatsappHref = (text = "") =>
  `https://wa.me/${CONTACT.phoneUS.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export function ContactLinks({ lang, location, text }: { lang: AssistantLang; location: string; text?: string }) {
  const t = COPY[lang];
  return (
    <div className="ca-contact">
      <a href={CONTACT.phoneUSLink} onClick={() => trackMicroConversion("assistant_call", { location, lang })}>
        <PhoneCall size={17} aria-hidden="true" /> {t.callCarlos}
      </a>
      <a href={whatsappHref(text)} target="_blank" rel="noopener noreferrer" onClick={() => trackMicroConversion("ai_desk_whatsapp", { location, lang })}>
        <MessageCircle size={17} aria-hidden="true" /> {t.whatsappCarlos}
      </a>
    </div>
  );
}
