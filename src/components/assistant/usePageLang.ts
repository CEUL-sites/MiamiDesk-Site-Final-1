import { useSyncExternalStore } from "react";
import type { AssistantLang } from "./registrationModel";

// The assistant follows the page's own <html lang>. That covers /es/*, the
// Spanish /vender-* pages and the EN/ES switch inside the Global Desk page,
// which a check on the address alone gets wrong.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
};
const read = (): AssistantLang => (document.documentElement.lang.toLowerCase().startsWith("es") ? "es" : "en");

export const usePageLang = (): AssistantLang => useSyncExternalStore(subscribe, read, () => "en");
