import type { KeyboardEvent, ReactNode } from "react";

export interface FormTab<T extends string> {
  id: T;
  label: string;
  /** Address anchor that opens this tab, kept from earlier versions of the page. */
  anchor: string;
  panel: ReactNode;
}

/** Two forms behind two plain buttons, so a visitor sees one form at a time. Both stay in the page. */
export function FormTabs<T extends string>({ label, tabs, active, onChange, name }: {
  label: string; tabs: FormTab<T>[]; active: T; onChange: (id: NoInfer<T>) => void; name: string;
}) {
  const choose = (tab: FormTab<T>) => {
    onChange(tab.id);
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#${tab.anchor}`);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : tabs.length - 1;
    const next = tabs[(tabs.findIndex((tab) => tab.id === active) + step) % tabs.length];
    choose(next);
    document.getElementById(`${name}-tab-${next.id}`)?.focus();
  };
  return (
    <div>
      <div className="sv-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((tab) => (
          <button
            key={tab.id} type="button" role="tab" id={`${name}-tab-${tab.id}`} aria-controls={`${name}-panel-${tab.id}`}
            aria-selected={active === tab.id} tabIndex={active === tab.id ? 0 : -1} onClick={() => choose(tab)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} role="tabpanel" id={`${name}-panel-${tab.id}`} aria-labelledby={`${name}-tab-${tab.id}`} hidden={active !== tab.id}>
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
