import "./landing-entry.css";
import "./home-hero.css";
import "./service-pages.css";
import "./contact-form.css";
import type { ReactNode } from "react";
import { trackContact } from "../lib/analytics";
import { CONTACT } from "../constants";
import { HOME_COPY, type HomeLang } from "./homeHeroCopy";
import { NextSteps } from "./NextSteps";
import { useHeroFilm } from "./HeroFilm";

const COPY = {
  en: {
    title: "Talk with Carlos.", second: "He replies personally.",
    summary: "Selling, buying or referring a client in South Florida. Call, send a WhatsApp message or write here, in English or Spanish.",
    // Arrivals from the Global Desk (`?desk=`).
    desk: {
      "spain-developer": "Tell Carlos the city, the type of property and the number of units. He reviews whether the development fits the Miami Global Listings Desk and explains the next step in writing.",
      "spain-agency": "Tell Carlos which properties you represent. Your agency keeps the mandate and the client, and the two firms agree in writing how the property is presented to Miami agents.",
      global: "Tell Carlos where the property is and who represents it. He reviews whether it fits the Miami Global Listings Desk and explains the next step in writing.",
    } as Record<string, string>,
    channels: "Call, WhatsApp or email", call: "Call", email: "Email",
    photo: "Carlos Uzcategui on a Miami waterfront balcony",
    film: {
      alt: "Waterfront homes in South Florida with the skyline behind them",
      note: "Silent film. South Florida from the air, with scenes for illustration, some made with AI. It does not show listings or clients.",
      play: "Play the film", pause: "Pause the film",
    },
    closeTitle: "Would you rather talk first?", closeBody: "Call Carlos or send him a WhatsApp message, in English or Spanish.",
    licence: "Florida licensed real estate sales associate SL705771, United Realty Group",
    nextTitle: "What happens after you write",
    next: [
      { title: "Carlos reads your message", body: "He looks at the property, area or client you mention before he replies." },
      { title: "You talk", body: "By phone, WhatsApp or video, or at the Weston office, in English or Spanish." },
      { title: "You see your numbers", body: "Sellers see recent sales near them and what they could keep. Buyers see homes that fit the budget and the full monthly cost." },
      { title: "You decide", body: "Nothing is signed until you are ready." },
    ],
    officePhoto: "Reception of the United Realty Group office in Weston, Florida", office: "United Realty Group, Weston",
    hours: "Monday to Friday, 9:00 am to 6:00 pm", directions: "Get directions",
    credentials: "His training",
    goTitle: "Or go straight to what you need",
    go: [
      { title: "What is my home worth?", body: "Give the address and Carlos prepares your price range.", link: "Home value", href: "/home-value" },
      { title: "What is for sale?", body: "Homes for sale across Miami-Dade, Broward and Palm Beach.", link: "See homes for sale", href: "/buy" },
      { title: "I am an agent", body: "Refer a client or present a property from another country.", link: "Referrals and Global Desk", href: "/agents" },
    ],
  },
  es: {
    title: "Hable con Carlos.", second: "Le responde personalmente.",
    summary: "Vender, comprar o referir un cliente en el sur de Florida. Llame, escriba por WhatsApp o deje su mensaje aquí, en español o inglés.",
    desk: {
      "spain-developer": "Cuéntele a Carlos la ciudad, el tipo de propiedad y el número de unidades. Revisa si la promoción encaja en el Miami Global Listings Desk y le explica el siguiente paso por escrito.",
      "spain-agency": "Cuéntele a Carlos qué propiedades representa. Su agencia conserva el encargo y el cliente, y las dos firmas acuerdan por escrito cómo presentar la propiedad a los agentes de Miami.",
      global: "Cuéntele a Carlos dónde está la propiedad y quién la representa. Revisa si encaja en el Miami Global Listings Desk y le explica el siguiente paso por escrito.",
    } as Record<string, string>,
    channels: "Llamada, WhatsApp o correo", call: "Llamar", email: "Correo",
    photo: "Carlos Uzcategui en un balcón frente a la bahía de Miami",
    film: {
      alt: "Casas frente al agua en el sur de Florida, con los edificios al fondo",
      note: "Video sin sonido. El sur de Florida desde el aire y escenas ilustrativas, algunas hechas con IA. No muestra propiedades en venta ni clientes.",
      play: "Reproducir el video", pause: "Pausar el video",
    },
    closeTitle: "¿Prefiere hablar primero?", closeBody: "Llame a Carlos o escríbale por WhatsApp, en español o inglés.",
    licence: "Agente asociado con licencia de Florida SL705771, United Realty Group",
    nextTitle: "Qué pasa después de escribir",
    next: [
      { title: "Carlos lee su mensaje", body: "Revisa la propiedad, la zona o el cliente que menciona antes de responder." },
      { title: "Conversan", body: "Por teléfono, WhatsApp o video, o en la oficina de Weston, en español o inglés." },
      { title: "Usted ve sus números", body: "Quien vende ve las ventas recientes cercanas y cuánto podría quedarle. Quien compra ve viviendas acordes a su presupuesto y el costo mensual completo." },
      { title: "Usted decide", body: "No se firma nada hasta que esté listo." },
    ],
    officePhoto: "Recepción de la oficina de United Realty Group en Weston, Florida", office: "United Realty Group, Weston",
    hours: "Lunes a viernes, de 9:00 a 18:00", directions: "Cómo llegar",
    credentials: "Su formación",
    goTitle: "O vaya directo a lo que necesita",
    go: [
      { title: "¿Cuánto vale mi casa?", body: "Indique la dirección y Carlos prepara su rango de precio.", link: "Valoración de su casa", href: "/es/vender#informe" },
      { title: "¿Qué hay en venta?", body: "Viviendas en venta en Miami-Dade, Broward y Palm Beach.", link: "Ver viviendas en venta", href: "/es/comprar" },
      { title: "Soy agente", body: "Refiera un cliente o presente una propiedad de otro país.", link: "Referidos y Global Desk", href: "/es/agentes" },
    ],
  },
};

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`United Realty Group, ${CONTACT.address}`)}`;

/** First screen: a home tour behind the headline and direct lines, with the form (children) beside them. */
export function ContactHero({ lang = "en", desk = "", children }: { lang?: HomeLang; desk?: string; children: ReactNode }) {
  const t = COPY[lang];
  const whatsapp = lang === "es" ? CONTACT.whatsappHelloEs : CONTACT.whatsappHello;
  const { film, controls } = useHeroFilm({ name: "home-tour", ...t.film });
  return (
    <section data-hp-entry="ContactHero" className="hh-hero ct-hero" aria-labelledby="contact-title">
      {film}
      <div className="ct-words">
        <h1 id="contact-title">{t.title} <em>{t.second}</em></h1>
        <p className="hh-summary">{t.desk[desk] ?? t.summary}</p>
        <ul className="ct-channels" aria-label={t.channels} data-sticky-cta-guard>
          <li><a className="hh-button" href={CONTACT.phoneUSLink} onClick={() => trackContact("phone", "contact_hero")}>{t.call} {CONTACT.phoneUSDisplay}</a></li>
          <li><a className="ct-line" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "contact_hero")}>WhatsApp</a></li>
          <li><a className="ct-line" href={`mailto:${CONTACT.email}`}>{t.email}</a></li>
        </ul>
        <p className="ct-licence">{t.licence}</p>
        {controls}
      </div>
      <div className="ct-form">{children}</div>
    </section>
  );
}

/** What happens next, beside the real Weston office. */
export function ContactNext({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang];
  return (
    <section className="sv-method sv-method--navy" aria-labelledby="contact-next-title">
      <div className="sv-cols ct-next">
        <figure className="sv-photo sv-photo--tall">
          <img src="/images/urg-weston-office-960.webp" srcSet="/images/urg-weston-office-960.webp 960w, /images/urg-weston-office.webp 1400w" sizes="(max-width: 900px) 100vw, 44vw" alt={t.officePhoto} width="1400" height="1867" loading="lazy" decoding="async" />
          <figcaption className="ct-office">
            <strong>{t.office}</strong>
            <span>{CONTACT.address}</span>
            <span>{t.hours}</span>
            <a className="sv-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{t.directions}</a>
          </figcaption>
        </figure>
        <div>
          <h2 id="contact-next-title" className="sv-title">{t.nextTitle}</h2>
          <NextSteps steps={t.next} />
          <h3 className="ct-creds-title">{t.credentials}</h3>
          <ul className="hh-creds">
            {HOME_COPY[lang].why.credentials.map((item) => <li key={item.short}><strong>{item.short}</strong><span>{item.name}. {item.about}.</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ContactShortcuts({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang];
  return (
    <section className="sv-paths" aria-labelledby="contact-go-title">
      <h2 id="contact-go-title" className="sv-title">{t.goTitle}</h2>
      <ul>
        {t.go.map((item) => (
          <li key={item.href}><h3>{item.title}</h3><p>{item.body}</p><a className="sv-link" href={item.href}>{item.link}</a></li>
        ))}
      </ul>
    </section>
  );
}

/** Last band: Carlos himself, with the two direct lines. */
export function ContactClose({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang];
  return (
    <section className="ct-close" aria-labelledby="contact-close-title">
      <img src="/images/carlos-miami-river.webp" alt={t.photo} width="1600" height="901" loading="lazy" decoding="async" />
      <div>
        <h2 id="contact-close-title">{t.closeTitle}</h2>
        <p>{t.closeBody}</p>
        <div className="ct-close-lines" data-sticky-cta-guard>
          <a className="hh-button" href={CONTACT.phoneUSLink} onClick={() => trackContact("phone", "contact_close")}>{t.call} {CONTACT.phoneUSDisplay}</a>
          <a className="ct-line" href={lang === "es" ? CONTACT.whatsappHelloEs : CONTACT.whatsappHello} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "contact_close")}>WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
