import { motion } from "motion/react";
import { GLOBAL_REACH } from "../data/partnerAssociations";
import { LazyVideo } from "./LazyVideo";
import { AuroraBackground } from "./AuroraBackground";

type Lang = "en" | "es";

const COPY = {
  en: {
    eyebrow: "Global Partner Network · MIAMI REALTORS®",
    headlineA: "Your buyer may not live in Florida.",
    headlineB: "Their agent may be in the association's network.",
    intro: "Some buyers of South Florida property work with an agent in another country. Listing through a Miami and South Florida REALTORS® member places your property inside a network backed by 437+ international agreements across 75+ countries, so agents outside Florida can find eligible listings and share them with their clients.",
    stats: [
      { value: GLOBAL_REACH.internationalAgreements, label: "International Agreements" },
      { value: GLOBAL_REACH.languages,               label: "Languages" },
      { value: GLOBAL_REACH.countries,               label: "Countries" },
      { value: GLOBAL_REACH.globalWebsites,          label: "Global Portals" },
    ],
    source: "Source: MIAMI REALTORS® Global Partner Associations · MiamiRealtors.com/GlobalPartners",
    imgAlt: "MIAMI REALTORS® + RWorld — the global REALTOR® platform",
    imgCaption: "MIAMI REALTORS® + RWorld",
  },
  es: {
    eyebrow: "Red Global de Asociaciones · MIAMI REALTORS®",
    headlineA: "Su comprador quizá no viva en Florida.",
    headlineB: "Su agente puede estar en la red de la asociación.",
    intro: "Algunos compradores de propiedades del sur de Florida trabajan con un agente en otro país. Poner su propiedad en venta a través de un miembro de MIAMI & South Florida REALTORS® la sitúa dentro de una red respaldada por 437+ acuerdos internacionales en 75+ países, para que, si la propiedad es elegible, agentes de fuera de Florida puedan encontrarla y compartirla con sus clientes.",
    stats: [
      { value: GLOBAL_REACH.internationalAgreements, label: "Acuerdos Internacionales" },
      { value: GLOBAL_REACH.languages,               label: "Idiomas" },
      { value: GLOBAL_REACH.countries,               label: "Países" },
      { value: GLOBAL_REACH.globalWebsites,          label: "Portales Globales" },
    ],
    source: "Fuente: MIAMI REALTORS® Global Partner Associations · MiamiRealtors.com/GlobalPartners",
    imgAlt: "MIAMI REALTORS® + RWorld — la plataforma global de REALTORS®",
    imgCaption: "MIAMI REALTORS® + RWorld",
  },
} as const;

export function GlobalPartnerNetwork({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang];

  return (
    <section id="global-network" className="relative overflow-hidden bg-navy-deep text-white border-t border-gold/10">
      {/* Miami ↔ Spain split backdrop */}
      <AuroraBackground variant="subtle" />
      <LazyVideo
        src="/videos/split_foto_miami_spain_mls.mp4"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.11]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/75 to-navy-deep/90" />

      <div className="relative mx-auto max-w-5xl px-6 py-16 md:py-24">

        {/* ── Two-column: copy left, credential right ── */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">

          {/* Left: headline + intro */}
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs uppercase tracking-[0.12em] text-gold"
            >
              {t.eyebrow}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-5 font-serif leading-[1.1] text-white"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.8rem)" }}
            >
              {t.headlineA}<br />
              <em className="italic text-gold">{t.headlineB}</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-5 font-sans text-sm leading-relaxed text-white/55 max-w-xl"
            >
              {t.intro}
            </motion.p>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-10 grid grid-cols-2 gap-px border border-gold/15 bg-gold/10 sm:grid-cols-4"
            >
              {t.stats.map((s) => (
                <div key={s.label} className="min-w-0 bg-navy-deep px-3 py-5 text-center sm:px-5">
                  <div className="font-serif text-2xl text-gold md:text-3xl">{s.value}</div>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-white/70 [overflow-wrap:anywhere] sm:tracking-[0.12em]">{s.label}</p>
                </div>
              ))}
            </motion.div>

            <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              {t.source}
            </p>
          </div>

          {/* Right: subtle credential image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex-shrink-0 lg:w-[260px]"
          >
            <div className="overflow-hidden rounded-lg border border-gold/15 bg-white/[0.03]">
              <img
                src="/images/miami-realtors-rworld.jpg"
                alt={t.imgAlt}
                width="520"
                height="292"
                loading="lazy"
                className="h-auto w-full opacity-80 mix-blend-luminosity transition-opacity duration-500 hover:opacity-95"
              />
              <div className="px-4 py-3 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">{t.imgCaption}</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
