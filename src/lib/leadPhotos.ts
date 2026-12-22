// ──────────────────────────────────────────────────────────────────────────
// Optional property photos on the lead forms (up to MAX_PHOTOS).
//
// Each chosen photo is resized in the browser and uploaded at once to the
// lead-photos function, which holds it until the HubSpot sync attaches it to
// the contact. The form itself sends only `photoBatch` and `photoCount`, so a
// slow or failed photo never blocks or loses the lead. See
// netlify/functions/_shared/leadPhotos.mjs for the server side.
// ──────────────────────────────────────────────────────────────────────────

import { useCallback, useEffect, useRef, useState } from "react";

export const MAX_PHOTOS = 5;
/** Upload slots per batch (server MAX_PHOTO_SLOTS); a removed photo's slot is never reused. */
const MAX_SLOTS = 9;
/** Longest side after resizing: plenty for a listing review, small enough to send from a phone. */
const MAX_EDGE = 2048;
const JPEG_QUALITY = 0.82;
/** The server's per-photo cap (keep in step with MAX_LEAD_PHOTO_BYTES). */
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
/** Refuse absurd originals before trying to decode them. */
const MAX_SOURCE_BYTES = 40 * 1024 * 1024;
const UPLOAD_TIMEOUT_MS = 45_000;

export type PhotoStatus = "uploading" | "done" | "error";
export interface LeadPhoto {
  index: number;
  name: string;
  preview: string;
  status: PhotoStatus;
}

export function newPhotoBatch(): string {
  const uuid =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
        });
  return `${Date.now()}-${uuid}`;
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode")); };
    img.src = url;
  });
}

/** Resize to a JPEG. Falls back to the original when the browser cannot decode it (e.g. HEIC outside Safari). */
export async function preparePhoto(file: File): Promise<Blob> {
  if (file.size > MAX_SOURCE_BYTES) throw new Error("too_large");
  try {
    const img = await loadImage(file);
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) throw new Error("decode");
    const scale = Math.min(1, MAX_EDGE / Math.max(w, h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.fillStyle = "#ffffff"; // transparent PNGs become white, not black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", JPEG_QUALITY));
    if (blob && blob.size <= MAX_UPLOAD_BYTES) return blob;
  } catch {
    // fall through to the original file
  }
  if (file.size <= MAX_UPLOAD_BYTES) return file;
  throw new Error("too_large");
}

async function uploadPhoto(batch: string, index: number, body: Blob): Promise<boolean> {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), UPLOAD_TIMEOUT_MS);
  try {
    const res = await fetch(`/.netlify/functions/lead-photos?batch=${encodeURIComponent(batch)}&index=${index}`, {
      method: "POST",
      headers: { "Content-Type": body.type || "application/octet-stream" },
      body,
      signal: ctrl.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

function deletePhoto(batch: string, index: number) {
  fetch(`/.netlify/functions/lead-photos?batch=${encodeURIComponent(batch)}&index=${index}`, {
    method: "DELETE",
    keepalive: true,
  }).catch(() => {});
}

/** The fields every form adds to BOTH lead paths (Netlify Forms body and crmFields). */
export interface PhotoFields {
  photoBatch: string;
  photoCount: string;
  /** Only on forms that offer the portal option: "yes" when the owner agreed to show the photos to registered visitors. */
  portalOptIn?: string;
}

/**
 * `portalOption`: the form offers "show these photos on the Miami Global Desk
 * portal" (properties outside Florida, reviewed before anything is shown).
 */
export function usePropertyPhotos({ portalOption = false }: { portalOption?: boolean } = {}) {
  const [portal, setPortal] = useState(false);
  const [batch, setBatch] = useState(newPhotoBatch);
  const [photos, setPhotos] = useState<LeadPhoto[]>([]);
  const pending = useRef(new Map<number, Promise<boolean>>());
  const nextSlot = useRef(1);
  const photosRef = useRef(photos);
  photosRef.current = photos;

  useEffect(() => () => { photosRef.current.forEach((p) => URL.revokeObjectURL(p.preview)); }, []);

  const add = useCallback((files: File[]) => {
    const room = Math.min(MAX_PHOTOS - photosRef.current.length, MAX_SLOTS + 1 - nextSlot.current);
    const images = files.filter((f) => !f.type || f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    const picked = images.slice(0, Math.max(0, room)).map((file) => ({ file, index: nextSlot.current++ }));
    if (picked.length === 0) return { added: 0, skipped: files.length };
    const fresh: LeadPhoto[] = picked.map(({ file, index }) => ({
      index, name: file.name, preview: URL.createObjectURL(file), status: "uploading",
    }));
    photosRef.current = [...photosRef.current, ...fresh];
    setPhotos((prev) => [...prev, ...fresh].sort((a, b) => a.index - b.index));
    picked.forEach(({ file, index }, n) => {
      const preview = fresh[n].preview;
      const job = preparePhoto(file)
        .then((blob) => uploadPhoto(batch, index, blob))
        .catch(() => false)
        .then((ok) => {
          setPhotos((prev) => prev.map((p) => (p.preview === preview ? { ...p, status: ok ? "done" : "error" } : p)));
          return ok;
        });
      pending.current.set(index, job);
    });
    return { added: picked.length, skipped: files.length - picked.length };
  }, [batch]);

  const remove = useCallback((index: number) => {
    const photo = photosRef.current.find((p) => p.index === index);
    if (!photo) return;
    URL.revokeObjectURL(photo.preview);
    setPhotos((prev) => prev.filter((p) => p.index !== index));
    const job = pending.current.get(index) ?? Promise.resolve(false);
    pending.current.delete(index);
    // Delete only after its upload settles, so a late upload cannot reappear.
    job.then((ok) => { if (ok) deletePhoto(batch, index); });
  }, [batch]);

  /** Wait (bounded) for uploads still in flight, then return the fields to submit. */
  const finalize = useCallback(async (maxWaitMs = 25_000): Promise<PhotoFields> => {
    const jobs = [...pending.current.values()];
    const portalField = portalOption ? { portalOptIn: portal && jobs.length > 0 ? "yes" : "no" } : {};
    if (jobs.length === 0) return { photoBatch: "", photoCount: "", ...portalField };
    // A photo still uploading after the wait is left out of the count; the lead goes anyway.
    const late = Symbol("late");
    const settled = await Promise.race([
      Promise.all(jobs),
      new Promise<typeof late>((r) => window.setTimeout(() => r(late), maxWaitMs)),
    ]);
    let count: number;
    if (settled === late) {
      const flags = await Promise.all(jobs.map((j) => Promise.race([j, Promise.resolve(false)])));
      count = flags.filter(Boolean).length;
    } else {
      count = settled.filter(Boolean).length;
    }
    // Send the batch even at count 0 when uploads were still running: late arrivals still attach.
    return count > 0 || settled === late
      ? { photoBatch: batch, photoCount: String(count), ...portalField }
      : { photoBatch: "", photoCount: "", ...(portalOption ? { portalOptIn: "no" } : {}) };
  }, [batch, portal, portalOption]);

  const reset = useCallback(() => {
    photosRef.current.forEach((p) => URL.revokeObjectURL(p.preview));
    pending.current.clear();
    nextSlot.current = 1;
    setPhotos([]);
    setPortal(false);
    setBatch(newPhotoBatch());
  }, []);

  const uploading = photos.some((p) => p.status === "uploading");
  return { batch, photos, add, remove, finalize, reset, uploading, portalOption, portal, setPortal };
}

export type PropertyPhotos = ReturnType<typeof usePropertyPhotos>;
