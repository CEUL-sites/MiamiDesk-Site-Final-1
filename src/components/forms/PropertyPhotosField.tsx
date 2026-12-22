import { useId, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { AlertCircle, ImagePlus, Loader2, X } from "lucide-react";
import { MAX_PHOTOS, type PropertyPhotos } from "../../lib/leadPhotos";

type Lang = "en" | "es";

const COPY = {
  en: {
    label: "Property photos",
    optional: "optional",
    hint: `Up to ${MAX_PHOTOS} photos (JPG, PNG, WebP or HEIC). They are stored privately with your request.`,
    hintRequired: `Add 1 to ${MAX_PHOTOS} photos (JPG, PNG, WebP or HEIC). They are stored privately with your request.`,
    add: "Add photos",
    addMore: "Add more",
    remove: "Remove photo",
    uploading: "Uploading",
    failed: "This photo did not upload. Remove it and try again, or send it later by WhatsApp.",
    full: `You can add up to ${MAX_PHOTOS} photos.`,
    notImage: "Only image files can be added.",
    status: (n: number) => `${n} of ${MAX_PHOTOS} photos added`,
    portal:
      "Show these photos to registered buyers and agents on the Miami Global Desk portal, after review. Only for properties outside Florida. My name, contact details and any fee are never shown.",
  },
  es: {
    label: "Fotos de la propiedad",
    optional: "opcional",
    hint: `Hasta ${MAX_PHOTOS} fotos (JPG, PNG, WebP o HEIC). Se guardan de forma privada junto con su solicitud.`,
    hintRequired: `Agregue de 1 a ${MAX_PHOTOS} fotos (JPG, PNG, WebP o HEIC). Se guardan de forma privada junto con su solicitud.`,
    add: "Agregar fotos",
    addMore: "Agregar más",
    remove: "Quitar foto",
    uploading: "Subiendo",
    failed: "Esta foto no se subió. Quítela e intente de nuevo, o envíela luego por WhatsApp.",
    full: `Puede agregar hasta ${MAX_PHOTOS} fotos.`,
    notImage: "Solo se pueden agregar imágenes.",
    status: (n: number) => `${n} de ${MAX_PHOTOS} fotos agregadas`,
    portal:
      "Mostrar estas fotos a compradores y agentes registrados en el portal del Miami Global Desk, tras su revisión. Solo para inmuebles fuera de Florida. Mi nombre, mis datos de contacto y los honorarios nunca se muestran.",
  },
} as const;

/**
 * Optional photo picker shared by the lead forms. Holds no form data itself:
 * the parent owns `photos` (usePropertyPhotos) and sends `finalize()`'s fields.
 */
export function PropertyPhotosField({
  photos,
  lang = "en",
  tone = "light",
  required = false,
  error = "",
  className = "",
}: {
  photos: PropertyPhotos;
  lang?: Lang;
  tone?: "light" | "dark";
  /** Shows the hint without "optional"; the parent still decides and reports the error. */
  required?: boolean;
  error?: string;
  className?: string;
}) {
  const t = COPY[lang];
  const inputId = useId();
  const hintId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState("");
  const [dragging, setDragging] = useState(false);
  const dark = tone === "dark";
  const count = photos.photos.length;
  const full = count >= MAX_PHOTOS;

  const take = (files: File[]) => {
    if (files.length === 0) return;
    const { added, skipped } = photos.add(files);
    setNotice(skipped > 0 ? (added === 0 && !full ? t.notImage : t.full) : "");
  };
  const onPick = (e: ChangeEvent<HTMLInputElement>) => {
    take(Array.from(e.target.files ?? []));
    e.target.value = ""; // let the same file be picked again after removing it
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    take(Array.from(e.dataTransfer.files ?? []));
  };

  const labelCls = dark ? "font-sans text-sm text-white/85" : "input-label";
  const hintCls = dark ? "text-white/60" : "text-navy/60";
  const zoneCls = dark
    ? `border-white/15 bg-white/[0.04] ${dragging ? "border-gold/70 bg-white/[0.08]" : ""}`
    : `border-navy/15 bg-bone/40 ${dragging ? "border-gold bg-bone/70" : ""}`;
  const buttonCls = dark
    ? "border-gold/50 text-gold hover:bg-gold/10"
    : "border-navy/25 text-navy hover:border-gold hover:bg-white";
  const failed = photos.photos.some((p) => p.status === "error");

  return (
    <div className={className}>
      <label htmlFor={inputId} className={`${labelCls} block`}>
        {t.label}
        {!required && <span className={`ml-1.5 normal-case tracking-normal ${hintCls}`}>({t.optional})</span>}
      </label>
      <div
        className={`mt-1.5 rounded-lg border border-dashed p-3 transition-colors ${zoneCls}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {count > 0 && (
          <ul className="mb-2.5 grid grid-cols-5 gap-2" aria-label={t.status(count)}>
            {photos.photos.map((p, n) => (
              <li key={p.preview} className="relative aspect-square overflow-hidden rounded-md bg-black/10">
                <img src={p.preview} alt={`${t.label} ${n + 1}`} className="h-full w-full object-cover" />
                {p.status === "uploading" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white" title={t.uploading}>
                    <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    <span className="sr-only">{t.uploading}</span>
                  </span>
                )}
                {p.status === "error" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-red-900/60 text-white" title={t.failed}>
                    <AlertCircle size={18} aria-hidden="true" />
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => { photos.remove(p.index); setNotice(""); }}
                  className="absolute right-0.5 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/85"
                  aria-label={`${t.remove} ${n + 1}`}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap items-center gap-3">
          {!full && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 font-sans text-sm transition-colors ${buttonCls}`}
              aria-describedby={hintId}
            >
              <ImagePlus size={16} aria-hidden="true" />
              {count > 0 ? t.addMore : t.add}
            </button>
          )}
          <p id={hintId} className={`flex-1 min-w-[12rem] font-sans text-xs leading-relaxed ${hintCls}`}>
            {count > 0 ? t.status(count) : required ? t.hintRequired : t.hint}
          </p>
        </div>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
          multiple
          className="sr-only"
          tabIndex={-1}
          onChange={onPick}
        />
      </div>
      <div aria-live="polite" className="font-sans text-xs">
        {failed && <p className={`mt-1.5 ${dark ? "text-red-300" : "text-red-700"}`}>{t.failed}</p>}
        {notice && <p className={`mt-1.5 ${hintCls}`}>{notice}</p>}
        {error && <p className={`mt-1.5 ${dark ? "text-red-300" : "text-red-700"}`}>{error}</p>}
      </div>
      {photos.portalOption && count > 0 && (
        <label className={`mt-2.5 flex items-start gap-2.5 font-sans text-xs leading-relaxed ${hintCls}`}>
          <input
            type="checkbox"
            checked={photos.portal}
            onChange={(e) => photos.setPortal(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#C9A84C]"
          />
          <span>{t.portal}</span>
        </label>
      )}
    </div>
  );
}
