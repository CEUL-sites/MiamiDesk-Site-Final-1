// One message from the assistant.
//
// Carlos's photograph never appears beside a message without the words that say
// an AI assistant wrote it. The photograph and the name are drawn together here
// so that one cannot be shown without the other (tests/assistant-identity.test.ts).

import type { ReactNode, Ref } from "react";
import { ASSISTANT_PHOTO, IDENTITY } from "./assistantIdentity";
import type { AssistantLang } from "./registrationModel";

interface Props {
  lang: AssistantLang;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
  /** The build server has no React types, so a keyed component names its key. */
  key?: number;
}

export function AssistantTurn({ lang, children, ref }: Props) {
  return (
    <div ref={ref} className="ca-message">
      <img className="ca-avatar" src={ASSISTANT_PHOTO} alt="" width="32" height="32" />
      <div>
        <p className="ca-by">{IDENTITY[lang].title}</p>
        {children}
      </div>
    </div>
  );
}
