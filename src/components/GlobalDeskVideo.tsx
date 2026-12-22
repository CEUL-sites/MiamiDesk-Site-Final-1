import { ArrowRight } from "lucide-react";
import { pushEvent } from "../lib/analytics";

/** The 78-second introduction agencies receive by email, with its guide image, sources and rules. */
export function GlobalDeskVideo({ lang, onSubmitProperty }: { lang: "en" | "es"; onSubmitProperty: () => void }) {
  return (
    <section id="global-desk-video" aria-labelledby="global-desk-video-title" lang={lang} data-sticky-cta-guard className="scroll-mt-24 border-b border-bone bg-white px-5 py-10 sm:px-6 md:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
        <video
          className="aspect-video w-full min-w-0 overflow-hidden rounded-xl bg-navy-deep"
          controls
          playsInline
          key={lang}
          preload="none"
          poster="/images/global-desk-explainer-poster.webp"
          onLoadedMetadata={({ currentTarget }: { currentTarget: HTMLVideoElement }) => {
            const tracks = currentTarget.textTracks;
            for (let index = 0; index < tracks.length; index += 1) {
              const track = tracks[index];
              track.mode = track.language === lang ? "showing" : "disabled";
            }
          }}
          width={1280}
          height={720}
          lang="es"
          aria-label={lang === "es" ? "Vídeo explicativo: de España a los agentes de Miami" : "Video explainer: from Spain to Miami agents (Spanish audio)"}
          onPlay={() => pushEvent("global_desk_video_play", { video_id: "international_distribution_explainer", language: lang })}
        >
          <source src="/videos/global-desk-branded-explainer-es.mp4" type="video/mp4" />
          <track kind="captions" src="/videos/global-desk-cooperation-es.vtt" srcLang="es" label="Español" default={lang === "es"} />
          <track kind="subtitles" src="/videos/global-desk-cooperation-en.vtt" srcLang="en" label="English" default={lang !== "es"} />
          <a href="/videos/global-desk-branded-explainer-es.mp4">{lang === "es" ? "Abrir el vídeo" : "Open the video"}</a>
        </video>

        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold-ink">
            {lang === "es" ? "Vídeo de 78 segundos" : "78-second explainer · Spanish with English subtitles"}
          </p>
          <h2 id="global-desk-video-title" className="mt-3 text-balance font-serif text-3xl leading-tight text-navy-deep md:text-4xl">
            {lang === "es" ? "De vuestra promoción a los agentes de Miami" : "From your development to Miami agents"}
          </h2>
          <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-navy/85">
            {lang === "es"
              ? "Matrix es el sistema de trabajo que los agentes del Miami MLS usan para buscar y compartir inventario con sus clientes. United Realty Group ayuda a presentar allí inmuebles internacionales elegibles; vuestro equipo conserva la gestión local."
              : "Matrix is where Miami MLS participants search for inventory and share it with clients. United Realty Group helps present eligible international properties there while your team stays in charge of the local sale."}
          </p>
          <a
            href="#listing-request"
            onClick={() => {
              onSubmitProperty();
              pushEvent("global_desk_cta_click", { cta_type: "submit_property", cta_location: "video_explainer", language: lang });
            }}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-deep px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-gold hover:text-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
          >
            {lang === "es" ? "Presentar una promoción" : "Submit a development"}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <details className="mt-4 text-xs leading-relaxed text-navy/75">
            <summary className="min-h-8 cursor-pointer py-2">{lang === "es" ? "Créditos y resumen" : "Credits and summary"}</summary>
            <p>{lang === "es" ? "Narración generada con IA." : "AI-generated narration."}{" "}
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:Madrid_(Spain).jpg">Madrid: Jose A.</a>{" "}
              (<a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>; {lang === "es" ? "recorte" : "cropped"}).{" "}
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:View_of_the_Miami_River_from_the_South_Miami_Avenue_bridge_2026-04-06.jpg">Miami River (CC0)</a>.
            </p>
            <p className="mt-2">
              {lang === "es"
                ? "El mapa muestra los cinco condados de la asociación: Miami-Dade, Broward, Palm Beach, Martin y St. Lucie. El total de miembros de la asociación no representa el alcance de una ficha."
                : "The map shows the association's five counties: Miami-Dade, Broward, Palm Beach, Martin and St. Lucie. The association's total membership does not represent the reach of a listing."}{" "}
              <a className="underline" href="https://www.miamirealtors.com/2026/07/23/worlds-largest-local-realtor-association-solidifies-southeast-florida-marketplace-with-martin-county-realtors-merger/">{lang === "es" ? "Fuente oficial" : "Official source"}</a>.
            </p>
            <p className="mt-2">
              {lang === "es"
                ? "En Florida, intermediar para terceros a cambio de una comisión requiere licencia inmobiliaria. Los agentes con acceso a Matrix buscan y comparten inmuebles y notifican los cierres cuando lo exigen las reglas del MLS. El MLS no formaliza la compraventa."
                : "In Florida, brokering real estate for others for a commission requires a real estate license. Agents with Matrix access search for and share listings, and report closings as required by MLS rules. The MLS does not conduct the closing."}{" "}
              <a className="underline" href="https://www.leg.state.fl.us/STATUTES/index.cfm?App_mode=Display_Statute&amp;StatuteYear=2026&amp;URL=0400-0499%2F0475%2F0475PartIContentsIndex.html">{lang === "es" ? "Normativa de Florida" : "Florida statutes"}</a>{" · "}
              <a className="underline" href="https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2025/09/MLS-Status-Options.pdf">{lang === "es" ? "Reglas de estado del MLS" : "MLS status rules"}</a>.
            </p>
            <p className="mt-2">
              {lang === "es"
                ? "Para los listados sujetos a la regla Clear Cooperation, el plazo es de un día hábil desde el inicio de la promoción pública. Miami MLS exige registrar ciertos listados, como activos y Coming Soon, dentro de dos días hábiles desde la entrada en vigor del encargo. Se cumple el plazo aplicable más corto. Son reglas para participantes del MLS, no una obligación general de la ley de Florida ni una garantía de difusión pública."
                : "For listings covered by Clear Cooperation, the filing deadline is one business day from the start of public marketing. Miami MLS requires certain listings, including active and Coming Soon listings, to be filed within two business days from the listing agreement’s effective date. The earlier applicable deadline controls. These are MLS participation rules, not a blanket Florida law or a guarantee of public distribution."}{" "}
              <a className="underline" href="https://www.nar.realtor/about-nar/policies/mls-clear-cooperation-policy">Clear Cooperation</a>{" · "}
              <a className="underline" href="https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2025/09/MLS-Status-Options.pdf">{lang === "es" ? "Reglas de Miami MLS" : "Miami MLS rules"}</a>.
            </p>
            <p className="mt-2">
              {lang === "es"
                ? "United Realty Group coordina la cooperación en Florida y, cuando corresponda, presta servicios de intermediación con representación limitada (transaction brokerage). Si el propietario autoriza los honorarios por escrito, las firmas acuerdan fuera del MLS los términos de la colaboración. Si la venta se cierra y se cumplen las condiciones, United Realty Group puede canalizar el pago a la firma del agente que presentó al comprador. Los honorarios son negociables y no se garantizan."
                : "United Realty Group coordinates cooperation in Florida and provides limited representation through transaction brokerage where applicable. If the owner authorizes compensation in writing, the brokerages agree on cooperation terms off the MLS. If the sale closes and the agreed conditions are met, United Realty Group can route payment to the brokerage of the agent who introduced the buyer. Compensation is negotiable and not guaranteed."}{" "}
              <a className="underline" href="https://www.nar.realtor/the-facts/broker-to-broker-agreements-101">{lang === "es" ? "Guía de NAR" : "NAR guidance"}</a>.
            </p>
            <p className="mt-2">Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.</p>
            <p>REALTORS® are members of the National Association of REALTORS®.</p>
            <p className="mt-2">{lang === "es"
              ? "Revisamos tres fichas para un piloto de noventa días. Los agentes pueden encontrar las fichas aprobadas en Matrix y compartirlas desde OneHome. Desde un enlace autorizado o mediante prospección directa, llegan a una página bilingüe. Un asistente de IA responde con información aprobada y, con permiso, deriva la consulta a ambos equipos. El equipo local confirma precios, disponibilidad y visitas."
              : "We review three listings for a 90-day pilot. Agents can find approved listings in Matrix and share them through OneHome. An approved link or direct outreach leads to a bilingual project page. An AI assistant uses approved information for initial answers and, with permission, routes the inquiry to both teams. The local team confirms price, availability and visits."}</p>
          </details>
        </div>
      </div>
      <figure id="global-desk-infografia" className="mx-auto mt-8 max-w-3xl scroll-mt-24">
        <img src="/images/global-desk-distribucion-miami.png" width={1200} height={680} loading="lazy" decoding="async" lang="es"
          alt={lang === "es" ? "Cuatro pasos: preparar fichas elegibles, presentarlas en Matrix, atender consultas y coordinar la operación fuera del MLS." : "Four steps: prepare eligible listings, present them in Matrix, handle inquiries, and coordinate the transaction off the MLS."}
          className="h-auto w-full rounded-xl border border-bone" />
        <figcaption className="mt-2 text-sm text-navy/75">
          {lang === "es"
            ? "Podéis compartir esta guía con vuestro equipo. El mandato y la gestión comercial siguen con vosotros."
            : "Share this Spanish overview with your team. The local mandate and sales process stay with you."}{" "}
          <a href="/images/global-desk-distribucion-miami.png" className="underline underline-offset-2">{lang === "es" ? "Abrir imagen" : "Open image"}</a>.
        </figcaption>
      </figure>
    </section>
  );
}
