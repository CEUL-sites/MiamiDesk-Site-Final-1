// House Bot: the 3D figure that remains only in src/pages/GilmarSpainPage.tsx,
// an older page no route uses today. Every live page uses Carlos's AI assistant
// (src/components/assistant).
//
// Pure model: copy, route → variant mapping, rendering decisions and the
// look-direction throttle. No DOM, no three.js, so scripts/verify-housebot.ts
// can import it directly.
//
// COPY RULES: every string below is public-facing and was reviewed by the
// compliance-reviewer agent. Any change goes back through that review.
// No statistics in bubble lines (rule 9 would require a displayed source);
// the disclosure footer must keep the compliance line verbatim.

/** "contact" draws Carlos's AI assistant card instead of the figure (HouseBotHero.tsx). */
export type HouseBotVariant = "globalDesk" | "contact";

export type HouseBotLang = "en" | "es";

export const HOUSEBOT_ASSETS = {
  glb: "/3d/housebot-wood-v1.glb",
  poster: "/3d/housebot-wood-poster-v1.webp",
  /** Idle loop rendered from the GLB — phones / no-WebGL. */
  idle2D: "/3d/housebot-wood-idle-v1.webp",
  /** Greet wave rendered from the GLB (plays once). */
  greet2D: "/3d/housebot-wood-greet-v1.webp",
  /** Self-hosted Draco decoder (copied from three/examples/jsm/libs/draco/gltf). */
  draco: "/draco/gltf/",
} as const;

/** Exact animation clip names baked into housebot.glb. */
export const CLIPS = {
  idle: "Idle",
  greet: "Greet",
  lookRight: "Look_Right",
  lookLeft: "Look_Left",
  present: "Present",
  nod: "Nod",
} as const;

export const CROSSFADE_SECONDS = 0.4;
/** Delay between the end of Greet and the Present gesture toward the CTA. */
export const PRESENT_DELAY_MS = 3000;
/** Minimum gap between Look_Left / Look_Right gestures. */
export const LOOK_THROTTLE_MS = 4000;
/** Cursor must be this far (px) beyond the bot's edge to count as "far". */
export const LOOK_DISTANCE_PX = 240;
export const DPR_CAP = 1.5;
export const DESKTOP_MIN_WIDTH = 768;

export const BUBBLE_COPY: Record<HouseBotLang, string> = {
  en: "Madrid to Miami, in both directions. Ask how the bilateral desk works.",
  es: "De Madrid a Miami, en ambas direcciones. Pregunte cómo funciona el desk bilateral.",
};

/** Must match CLAUDE.md compliance rule 7 exactly. */
export const COMPLIANCE_FOOTER =
  "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.";

export const UI_COPY = {
  en: {
    aiDisclosure: "AI assistant, not a licensed agent.",
    openLabel: "Open the Miami Desk AI assistant",
  },
  es: {
    aiDisclosure: "Asistente de IA, no es un agente inmobiliario con licencia.",
    openLabel: "Abrir el asistente de IA Miami Desk",
  },
} as const;

export interface RenderEnv {
  /** viewport width >= DESKTOP_MIN_WIDTH */
  desktop: boolean;
  reducedMotion: boolean;
  /** navigator.webdriver — react-snap prerender or automation */
  automated: boolean;
  webgl: boolean;
}

/** Animated image (no WebGL) whenever 3D is off but motion is allowed. */
export function shouldAnimate2D(env: RenderEnv): boolean {
  return !shouldRender3D(env) && !env.reducedMotion && !env.automated;
}

/** WebGL only on desktop, with motion allowed, outside prerender. Otherwise the poster. */
export function shouldRender3D(env: RenderEnv): boolean {
  return env.desktop && !env.reducedMotion && !env.automated && env.webgl;
}

export type LookDirection = "left" | "right";

/**
 * Which way the bot should look given the cursor x and the bot's horizontal
 * bounds, or null when the cursor is not far enough to either side.
 */
export function lookDirectionFor(
  cursorX: number,
  botLeft: number,
  botRight: number,
  distance = LOOK_DISTANCE_PX,
): LookDirection | null {
  if (cursorX < botLeft - distance) return "left";
  if (cursorX > botRight + distance) return "right";
  return null;
}

export function canLookAgain(now: number, lastLookAt: number | null, throttle = LOOK_THROTTLE_MS): boolean {
  return lastLookAt === null || now - lastLookAt >= throttle;
}

/** Look_Left means the bot turns toward the viewer's left. */
export function clipForLook(dir: LookDirection): string {
  return dir === "left" ? CLIPS.lookLeft : CLIPS.lookRight;
}
