import { ArrowRight, Camera, Globe2, MessagesSquare, Radar } from "lucide-react";

// Homepage services section — makes the listing offer concrete. The network
// stats sections say WHO Carlos is connected to; this says WHAT a seller
// actually receives, step by step, which is the deciding question for a
// homeowner comparing listing agents.

const PILLARS = [
  {
    icon: Camera,
    step: "01",
    title: "Media that earns the click",
    body:
      "Pro photography, cinematic video, and staging direction — approved before launch. Buyers screen online first; your home wins on the first frame.",
  },
  {
    icon: Globe2,
    step: "02",
    title: "Distribution beyond the MLS",
    body:
      "Into the MLS ecosystem of Miami and South Florida REALTORS® (93,000 members) — then syndicated to major U.S. portals and 200+ international channels in 19 languages.",
  },
  {
    icon: Radar,
    step: "03",
    title: "Buyer-agent activation",
    body:
      "Direct outreach to the agents working buyers in your price band — local, relocation, and international — so your home is shown, not just listed.",
  },
  {
    icon: MessagesSquare,
    step: "04",
    title: "Weekly reporting, real strategy",
    body:
      "Showings, feedback, and analytics every week by WhatsApp or email — with pricing moves recommended from the data, not guesswork.",
  },
];

export function ListingSystem() {
  return (
    <section className="bg-navy-deep py-10 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">The Listing System</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4 md:mt-5 md:gap-6">
          <h2 className="max-w-2xl font-serif text-2xl leading-tight text-white md:text-4xl">
            What actually happens when your home lists with Carlos.
          </h2>
          <p className="max-w-md font-sans text-sm leading-relaxed text-white/55">
            Not a sign in the yard and a prayer. A documented marketing sequence, run the same
            disciplined way for a Kendall townhome or a Weston estate.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-4 md:mt-12">
          {PILLARS.map(({ icon: Icon, step, title, body }) => (
            <div key={step} className="group relative bg-navy-deep p-4 transition-colors duration-300 hover:bg-white/[0.03] md:p-7">
              <div className="flex items-center justify-between">
                <span className="font-serif text-[2rem] leading-none text-gold/90 md:text-[2.6rem]">{step}</span>
                <Icon size={20} className="text-gold/45 transition-colors duration-300 group-hover:text-gold" />
              </div>
              <div className="mt-3 h-px w-10 bg-gold/40 transition-all duration-300 group-hover:w-16 md:mt-5" />
              <h3 className="mt-3 font-serif text-lg leading-snug text-white md:mt-5">{title}</h3>
              <p className="mt-2 font-sans text-[13px] leading-relaxed text-white/55 md:mt-3">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-10 md:gap-5">
          <a
            href="/sell#contact"
            className="group inline-flex items-center gap-2.5 bg-gold px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90 md:py-4"
          >
            Request a Listing Consultation
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="/home-value"
            className="font-mono text-xs uppercase tracking-[0.12em] text-gold underline underline-offset-4 transition-colors hover:text-gold-soft"
          >
            Or start with your home's value →
          </a>
        </div>
      </div>
    </section>
  );
}
