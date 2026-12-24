import { Component, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { CONTACT, isSpanishLangRoute, pageWhatsapp } from "../constants";

type Props = { pathname: string; children: ReactNode };
type State = { failed: boolean; pathname: string };

/** Shows a way forward when a page file cannot be loaded, instead of a blank screen. */
class Boundary extends Component<Props, State> {
  declare readonly props: Props;
  state: State = { failed: false, pathname: "" };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  /** Another page gets a fresh try. */
  static getDerivedStateFromProps(props: Props, state: State) {
    return state.pathname === props.pathname ? null : { failed: false, pathname: props.pathname };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const es = isSpanishLangRoute(this.props.pathname);
    const link = "inline-flex min-h-12 items-center justify-center border border-navy/30 px-6 font-sans text-base font-semibold text-navy hover:border-gold-ink";
    return (
      <main id="main-content" role="alert" className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-navy">{es ? "Esta página no se cargó" : "This page did not load"}</h1>
        <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-navy/75">
          {es ? "Compruebe su conexión y vuelva a cargar la página, o contacte con Carlos directamente." : "Check your connection and reload the page, or contact Carlos directly."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-12 items-center justify-center bg-navy px-6 font-sans text-base font-semibold text-white hover:bg-navy-deep">
            {es ? "Volver a cargar" : "Reload"}
          </button>
          <a href={CONTACT.phoneUSLink} className={link}>{CONTACT.phoneUS}</a>
          <a href={pageWhatsapp(this.props.pathname, es)} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a>
        </div>
      </main>
    );
  }
}

export function ChunkErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <Boundary pathname={pathname}>{children}</Boundary>;
}
