import { createElement, lazy, type ComponentType } from "react";
import { loadChunk } from "./chunkReload";

/**
 * `React.lazy` plus a `preload()` that main.tsx runs for the landing route
 * before `createRoot().render()`.
 *
 * Why: the app client-renders over react-snap's prerendered HTML (createRoot,
 * not hydrateRoot — see main.tsx). With a plain lazy page, the first render
 * suspends, React commits the `<Suspense fallback={null}>`, and the
 * prerendered page disappears until the chunk arrives — measured at ~360–430 ms
 * of blank screen on a mid-range phone on every non-home landing page. Loading
 * the chunk first keeps the prerendered DOM on screen and lets React swap in
 * the identical page in a single commit.
 *
 * Once preloaded, the module is rendered directly (never through `lazy`), so
 * the component identity never switches mid-session and state is never reset.
 */
export type PreloadablePage<P extends object> = ComponentType<P> & {
  preload: () => Promise<void>;
};

export function lazyPage<P extends object>(
  load: () => Promise<{ default: ComponentType<P> }>,
): PreloadablePage<P> {
  let preloaded: ComponentType<P> | null = null;
  const guarded = () => loadChunk(load);
  const Lazy = lazy(guarded);
  const Page = ((props: P) =>
    createElement((preloaded ?? Lazy) as ComponentType<P>, props)) as PreloadablePage<P>;
  Page.preload = () =>
    guarded().then((m) => {
      preloaded = m.default;
    });
  return Page;
}
