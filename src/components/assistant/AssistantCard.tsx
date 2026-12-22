// The assistant's card inside a page: photograph, what it is, and two ways in.
// No router hooks: tests/hero-address-transfer.test.ts renders heroes without
// context support.

import { trackMicroConversion } from "../../lib/analytics";
import { openMiamiDeskChat, type AssistantStart } from "../../lib/miamiDeskChat";
import { ASSISTANT_PHOTO, CARD } from "./assistantIdentity";
import type { AssistantLang } from "./registrationModel";
import "./assistant.css";

export function AssistantCard({ lang = "en", location }: { lang?: AssistantLang; location: string }) {
  const t = CARD[lang];
  const open = (start?: AssistantStart) => {
    trackMicroConversion("assistant_open", { location: `card_${location}`, lang });
    openMiamiDeskChat(start);
  };
  return (
    <section className="ca-card" aria-label={t.title}>
      <img src={ASSISTANT_PHOTO} alt="" width="60" height="60" loading="lazy" />
      <div>
        <p className="ca-card-title">{t.title}</p>
        <p>{t.body}</p>
        <div className="ca-card-actions">
          <button type="button" onClick={() => open("sell")}>
            {t.register}
          </button>
          <button type="button" onClick={() => open("ask")}>
            {t.ask}
          </button>
        </div>
      </div>
    </section>
  );
}
