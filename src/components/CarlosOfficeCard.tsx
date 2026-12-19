import { MapPin, Phone } from "lucide-react";
import urgOffices from "../data/urgOffices.json";
import { CONTACT } from "../constants";

// Name, address and phone block for the city pages and the service-areas hub.
//
// Carlos's licence is held at the URG Weston office, which is also the address
// on his Google Business Profile, so the "Carlos's office" line must stay
// identical to the profile (same street form, suite and phone). The local URG
// branch is shown as part of the brokerage network, never as Carlos's office.

export const CARLOS_OFFICE = {
  street: "15951 SW 41st St, Suite 700",
  locality: "Weston",
  region: "FL",
  postalCode: "33331",
  display: "15951 SW 41st St, Suite 700, Weston, FL 33331",
} as const;

type Branch = { id: string; name: string; city: string; address: string; status: string };

export function getUrgBranch(id: string): Branch | undefined {
  return (urgOffices.officialBranches as Branch[]).find((b) => b.id === id);
}

export function CarlosOfficeCard({ city, officeId, officeOnly = false }: { city: string; officeId?: string; officeOnly?: boolean }) {
  const branch = officeId ? getUrgBranch(officeId) : undefined;
  const showBranch = branch && branch.id !== "weston";

  return (
    <div className={`grid gap-px border border-hairline bg-hairline ${officeOnly ? "" : "sm:grid-cols-2"}`}>
      <div className="bg-white p-7">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Carlos's office</p>
        <p className="mt-3 font-serif text-xl text-navy-deep">United Realty Group · Weston</p>
        <p className="mt-3 flex items-start gap-2 font-sans text-sm text-ink-primary/75">
          <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold" />
          {CARLOS_OFFICE.display}
        </p>
        <p className="mt-2 flex items-center gap-2 font-sans text-sm text-ink-primary/75">
          <Phone size={15} className="flex-shrink-0 text-gold" />
          <a href={CONTACT.phoneUSLink} className="underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
            {CONTACT.phoneUSDisplay}
          </a>
        </p>
        <p className="mt-3 font-sans text-xs leading-relaxed text-ink-primary/65">
          Carlos's Florida license (SL705771) is held at this office. By appointment, in English or Spanish.
        </p>
      </div>
      {!officeOnly && <div className="bg-white p-7">
        {showBranch ? (
          <>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">United Realty Group in {city}</p>
            <p className="mt-3 font-serif text-xl text-navy-deep">{branch.name} branch</p>
            <p className="mt-3 flex items-start gap-2 font-sans text-sm text-ink-primary/75">
              <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold" />
              {branch.address}
            </p>
            <p className="mt-3 font-sans text-xs leading-relaxed text-ink-primary/65">
              Part of the same brokerage's Florida office network. Carlos leads pricing, marketing and negotiation for every client he represents in {city}.
            </p>
          </>
        ) : (
          <>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Coverage area</p>
            <p className="mt-3 font-serif text-xl text-navy-deep">The United Realty Group office cities</p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-ink-primary/75">
              From Weston, Carlos represents sellers and buyers across Miami-Dade, Broward and Palm Beach counties, including every South Florida city with a United Realty Group office.
            </p>
            <a href="/service-areas" className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.12em] text-gold-ink underline underline-offset-4 hover:text-navy-deep">
              See all service areas →
            </a>
          </>
        )}
      </div>}
    </div>
  );
}
