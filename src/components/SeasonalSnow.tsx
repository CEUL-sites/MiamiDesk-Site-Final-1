import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  SEASONAL_SNOW_ENABLED,
  flakeCountForWidth,
  isSeasonalSnowRoute,
  isSeasonalWindowActive,
  shouldAnimateSnow,
} from "./seasonalSnowModel";

type FlakeKind = "dust" | "glow" | "crystal";

interface SnowFlake {
  kind: FlakeKind;
  x: number;
  y: number;
  radius: number;
  vy: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  alpha: number;
  rotation: number;
  rotSpeed: number;
  isGold: boolean;
}

function createFlake(width: number, height: number, randomY: boolean): SnowFlake {
  const roll = Math.random();
  const kind: FlakeKind = roll < 0.4 ? "dust" : roll < 0.85 ? "glow" : "crystal";

  const radius =
    kind === "dust"
      ? 0.9 + Math.random() * 0.6
      : kind === "glow"
        ? 1.6 + Math.random() * 1.1
        : 3.4 + Math.random() * 2.0;

  const vy =
    kind === "dust"
      ? 14 + Math.random() * 14
      : kind === "glow"
        ? 22 + Math.random() * 22
        : 26 + Math.random() * 22;

  const alpha =
    kind === "dust"
      ? 0.26 + Math.random() * 0.22
      : kind === "glow"
        ? 0.42 + Math.random() * 0.4
        : 0.48 + Math.random() * 0.34;

  return {
    kind,
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10 - Math.random() * 28,
    radius,
    vy,
    driftAmp: 10 + Math.random() * 18,
    driftFreq: 0.45 + Math.random() * 0.85,
    phase: Math.random() * Math.PI * 2,
    alpha,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.9,
    isGold: Math.random() < 0.22,
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  flake: SnowFlake,
  rgb: string,
  alpha: number,
) {
  const r = flake.radius;
  ctx.save();
  ctx.translate(flake.x, flake.y);
  ctx.rotate(flake.rotation);

  // Subtle soft center halo
  const haloRadius = r * 1.45;
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, haloRadius);
  grad.addColorStop(0, `rgba(${rgb}, ${(alpha * 0.55).toFixed(3)})`);
  grad.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
  ctx.fill();

  // 6 symmetric frost arms with delicate crystalline twigs at 62% arm length
  ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
  ctx.lineWidth = 0.75;
  ctx.lineCap = "round";

  const twigBase = r * 0.62;
  const twigLen = r * 0.28;
  const twigAngle = Math.PI / 5;

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const cos = Math.cos(a);
    const sin = Math.sin(a);

    ctx.moveTo(0, 0);
    ctx.lineTo(cos * r, sin * r);

    const bx = cos * twigBase;
    const by = sin * twigBase;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a + twigAngle) * twigLen, by + Math.sin(a + twigAngle) * twigLen);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - twigAngle) * twigLen, by + Math.sin(a - twigAngle) * twigLen);
  }
  ctx.stroke();

  ctx.restore();
}

/**
 * Ambient seasonal snowfall canopy rendered at the top of eligible pages.
 * Respects `prefers-reduced-motion` and `navigator.webdriver` (prerender).
 */
export function SeasonalSnow() {
  const { pathname } = useLocation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [scrolled, setScrolled] = useState(false);

  const routeActive = isSeasonalSnowRoute(pathname);
  const inWindow = isSeasonalWindowActive();
  const automated = typeof navigator !== "undefined" && Boolean(navigator.webdriver);
  const animate = shouldAnimateSnow({
    enabled: SEASONAL_SNOW_ENABLED,
    inWindow,
    routeActive,
    reducedMotion,
    automated,
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!animate) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = Math.min(Math.round(window.innerHeight * 0.68), 580);
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let flakes: SnowFlake[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = Math.min(Math.round(window.innerHeight * 0.68), 580);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = flakeCountForWidth(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(width, height, true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    resize();

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const draw = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        return;
      }

      // 30 frames a second is enough for snow and halves the work on phones.
      if (now - lastTime < 32) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.vy * dt;
        flake.x += Math.sin(elapsed * flake.driftFreq + flake.phase) * flake.driftAmp * dt;
        if (flake.kind === "crystal") {
          flake.rotation += flake.rotSpeed * dt;
        }

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x < -10) flake.x = width + 10;
        if (flake.x > width + 10) flake.x = -10;

        const rgb = flake.isGold ? "212, 174, 120" : "255, 255, 255";

        if (flake.kind === "dust") {
          ctx.fillStyle = `rgba(${rgb}, ${flake.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (flake.kind === "glow") {
          const twinkle = 0.84 + 0.16 * Math.sin(elapsed * 1.6 + flake.phase);
          const a = flake.alpha * twinkle;
          const glowRadius = flake.radius * 2.1;
          const grad = ctx.createRadialGradient(flake.x, flake.y, 0, flake.x, flake.y, glowRadius);
          grad.addColorStop(0, `rgba(${rgb}, ${a.toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(${rgb}, ${(a * 0.45).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawCrystal(ctx, flake, rgb, flake.alpha);
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [animate]);

  if (!animate) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`seasonal-snow-canvas pointer-events-none fixed inset-x-0 top-0 z-[51] w-full transition-opacity duration-500 ${
        scrolled ? "opacity-35" : "opacity-100"
      }`}
    />
  );
}
