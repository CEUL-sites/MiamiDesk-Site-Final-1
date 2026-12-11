import React, { useCallback, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  PauseCircle,
  RefreshCw,
  Trash2,
  XCircle,
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

type Status = "pending_review" | "approved" | "hold" | "rejected";

interface AdminRecord {
  id: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  title: string;
  country: string;
  region: string;
  publicArea: string;
  propertyType: string;
  condition: string;
  askingPriceNum: number | null;
  askingPriceDisplay: string;
  currency: "EUR" | "USD" | "GBP";
  bedrooms: number | null;
  bathrooms: number | null;
  builtAreaSqm: number | null;
  plotAreaSqm: number | null;
  features: string;
  publicSummary: string;
  photoCount: number;
  showExactAddress: boolean;
  exactAddress: string;
  submitterType: string;
  listPath: string;
  submitterName: string;
  submitterCompany: string;
  submitterEmail: string;
  submitterPhone: string;
  submitterLicense: string;
  existingMandate: string;
  exclusiveAvailable: string;
  cooperationCommission: string;
  projectName: string;
  units: string;
  propertyCount: string;
  timeline: string;
  portalConsent: boolean;
  internalNotes: string;
  sourcePage: string;
  language: string;
}

const TOKEN_STORAGE_KEY = "gd_admin_session_token";

function AdminPhoto({ id, idx, token }: { id: string; idx: number; token: string }) {
  const [src, setSrc] = useState<string>("");

  useEffect(() => {
    let active = true;
    let objectUrl = "";
    fetch(`/.netlify/functions/global-inventory-media?id=${encodeURIComponent(id)}&idx=${idx}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.blob() : null))
      .then((blob) => {
        if (!active || !blob) return;
        objectUrl = URL.createObjectURL(blob);
        setSrc(objectUrl);
      })
      .catch(() => {});

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id, idx, token]);

  if (!src) {
    return <div className="aspect-[16/10] w-full animate-pulse bg-white/5" />;
  }
  return <img src={src} alt={`${id} photo ${idx + 1}`} className="aspect-[16/10] w-full object-cover" />;
}

export default function GlobalDeskAdminPage() {
  const [token, setToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(TOKEN_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  });
  const [tokenInput, setTokenInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string>("");
  const [edits, setEdits] = useState<Record<string, Partial<AdminRecord>>>({});

  const loadRecords = useCallback(
    async (activeToken: string, filter: string) => {
      if (!activeToken) return;
      setLoading(true);
      setError("");
      try {
        const qs = filter && filter !== "all" ? `?status=${encodeURIComponent(filter)}` : "";
        const res = await fetch(`/.netlify/functions/global-inventory-admin${qs}`, {
          headers: { Authorization: `Bearer ${activeToken}` },
        });
        const json = (await res.json().catch(() => ({}))) as {
          records?: AdminRecord[];
          error?: string;
        };
        if (!res.ok) {
          if (res.status === 401) {
            try {
              sessionStorage.removeItem(TOKEN_STORAGE_KEY);
            } catch {}
            setToken("");
          }
          setError(json.error || `Request failed (${res.status}).`);
          return;
        }
        setRecords(json.records || []);
      } catch {
        setError("Could not reach the admin API.");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (token) loadRecords(token, statusFilter);
  }, [token, statusFilter, loadRecords]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) return;
    try {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, trimmed);
    } catch {}
    setToken(trimmed);
    setTokenInput("");
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {}
    setToken("");
    setRecords([]);
  };

  const patchRecord = async (id: string, patch: Partial<AdminRecord>) => {
    setBusyId(id);
    setError("");
    try {
      const res = await fetch("/.netlify/functions/global-inventory-admin", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, ...patch }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        record?: AdminRecord;
        error?: string;
      };
      if (!res.ok) {
        setError(json.error || "Update failed.");
        return;
      }
      if (json.record) {
        setRecords((prev) => prev.map((r) => (r.id === id ? json.record! : r)));
        setEdits((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    } finally {
      setBusyId("");
    }
  };

  const deleteRecord = async (id: string) => {
    if (!window.confirm(`Permanently delete ${id} and its uploaded photos?`)) return;
    setBusyId(id);
    try {
      const res = await fetch(
        `/.netlify/functions/global-inventory-admin?id=${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (res.ok) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
      }
    } finally {
      setBusyId("");
    }
  };

  const buildProposalWhatsApp = (rec: AdminRecord) => {
    const cleanPhone = rec.submitterPhone.replace(/[^\d]/g, "");
    const text =
      rec.language === "es"
        ? `Hola ${rec.submitterName}, soy Carlos Uzcategui (Miami Global Desk · United Realty Group). Recibí el registro de ${rec.title} (${rec.id}). Revisé los datos y me gustaría comentarte cómo activar la propiedad para agentes compradores de Miami y revisar nuestra propuesta privada de activación MLS y cooperación escrita.`
        : `Hello ${rec.submitterName}, this is Carlos Uzcategui (Miami Global Desk · United Realty Group). I received your submission for ${rec.title} (${rec.id}). I would like to review portal approval, written buyer-agent cooperation terms, and our private Miami MLS activation proposal.`;
    return cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}` : "";
  };

  return (
    <>
      <Helmet>
        <title>Miami Global Desk — Approval Gate</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <main id="main-content" className="min-h-screen bg-navy-deep text-white">
        <Navbar />
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-28">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold">
                Private Principal Workspace · Approval Gate
              </p>
              <h1 className="mt-2 font-serif text-3xl text-white md:text-4xl">
                Miami Global Desk Inventory Review
              </h1>
            </div>
            {token && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => loadRecords(token, statusFilter)}
                  className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:border-gold hover:text-gold"
                >
                  <RefreshCw size={13} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/60 hover:text-white"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>

          {!token ? (
            <form
              onSubmit={handleLogin}
              className="mx-auto mt-14 max-w-md border border-gold/30 bg-white/[0.03] p-8"
            >
              <div className="flex items-center gap-2 text-gold">
                <Lock size={18} />
                <h2 className="font-serif text-2xl text-white">Principal Authorization</h2>
              </div>
              <p className="mt-2 font-sans text-sm text-white/70">
                Enter your <code className="text-gold">GLOBAL_DESK_ADMIN_TOKEN</code> configured in
                Netlify environment variables to review, edit, and approve submitted properties.
              </p>
              <label className="mt-6 block">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                  Admin Token
                </span>
                <input
                  type="password"
                  required
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  className="form-input-dark mt-2 w-full"
                  placeholder="Enter token"
                />
              </label>
              {error && <p className="mt-3 font-sans text-sm text-red-400">{error}</p>}
              <button
                type="submit"
                className="mt-6 w-full bg-gold py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep hover:bg-white"
              >
                Unlock Review Queue
              </button>
            </form>
          ) : (
            <>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  ["all", "All"],
                  ["pending_review", "Pending Review"],
                  ["approved", "Approved (Live)"],
                  ["hold", "On Hold"],
                  ["rejected", "Rejected"],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setStatusFilter(val)}
                    className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] ${
                      statusFilter === val
                        ? "border-gold bg-gold font-bold text-navy-deep"
                        : "border-white/15 text-white/75 hover:border-gold/50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {error && <p className="mt-4 font-sans text-sm text-red-400">{error}</p>}

              {loading ? (
                <div className="mt-12 flex justify-center">
                  <Loader2 size={28} className="animate-spin text-gold" />
                </div>
              ) : records.length === 0 ? (
                <div className="mt-10 border border-white/15 bg-white/[0.02] p-12 text-center">
                  <p className="font-serif text-2xl text-white">No submissions in this view yet.</p>
                  <p className="mt-2 font-sans text-sm text-white/65">
                    New international properties submitted via /global-desk appear here for your
                    approval before going live in the public search box.
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-8">
                  {records.map((rec) => {
                    const draft = { ...rec, ...(edits[rec.id] || {}) };
                    const waLink = buildProposalWhatsApp(rec);
                    const isBusy = busyId === rec.id;

                    return (
                      <article
                        key={rec.id}
                        className="border border-white/15 bg-white/[0.03] p-6 sm:p-8"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold">
                                {rec.id}
                              </span>
                              <span className="border border-white/20 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                                {rec.status}
                              </span>
                              <span className="font-mono text-xs text-white/55">
                                {new Date(rec.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <h2 className="mt-2 font-serif text-2xl text-white">{draft.title}</h2>
                            <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                              {rec.country} · {rec.region || rec.publicArea} · {rec.askingPriceDisplay}
                            </p>
                          </div>

                          {/* Approval Actions */}
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                patchRecord(rec.id, {
                                  ...(edits[rec.id] || {}),
                                  status: "approved",
                                })
                              }
                              className="inline-flex items-center gap-1.5 bg-gold px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep hover:bg-white disabled:opacity-50"
                            >
                              <CheckCircle2 size={14} />
                              Approve &amp; Publish
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                patchRecord(rec.id, {
                                  ...(edits[rec.id] || {}),
                                  status: "hold",
                                })
                              }
                              className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:border-gold hover:text-gold"
                            >
                              <PauseCircle size={14} />
                              Hold
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => patchRecord(rec.id, { status: "rejected" })}
                              className="inline-flex items-center gap-1.5 border border-red-400/40 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-red-300 hover:bg-red-500/10"
                            >
                              <XCircle size={14} />
                              Reject
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => deleteRecord(rec.id)}
                              aria-label="Delete"
                              className="inline-flex items-center gap-1 border border-white/15 px-3 py-2 font-mono text-xs text-white/55 hover:border-red-400 hover:text-red-300"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Uploaded Photos */}
                        {rec.photoCount > 0 && (
                          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                            {Array.from({ length: rec.photoCount }).map((_, idx) => (
                              <div key={idx}>
                                <AdminPhoto id={rec.id} idx={idx} token={token} />
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="mt-6 grid gap-6 lg:grid-cols-2">
                          {/* Private Submitter & Cooperation Economics (NEVER public) */}
                          <div className="border border-gold/25 bg-navy/50 p-5">
                            <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold">
                              Private Submitter &amp; Cooperation Terms (Never Public)
                            </p>
                            <dl className="mt-3 space-y-2 text-sm">
                              <div>
                                <dt className="inline font-mono text-xs uppercase text-white/55">Contact: </dt>
                                <dd className="inline text-white">
                                  {rec.submitterName} ({rec.submitterType}) — {rec.submitterCompany || "Independent"}
                                </dd>
                              </div>
                              <div>
                                <dt className="inline font-mono text-xs uppercase text-white/55">Email / Phone: </dt>
                                <dd className="inline text-white">
                                  {rec.submitterEmail} · {rec.submitterPhone}
                                </dd>
                              </div>
                              <div>
                                <dt className="inline font-mono text-xs uppercase text-white/55">Commission Offered to Miami Agents: </dt>
                                <dd className="inline font-semibold text-gold">
                                  {rec.cooperationCommission || "Not specified — confirm in writing"}
                                </dd>
                              </div>
                              <div>
                                <dt className="inline font-mono text-xs uppercase text-white/55">Exact Address: </dt>
                                <dd className="inline text-white">{rec.exactAddress || "Not provided"}</dd>
                              </div>
                              <div>
                                <dt className="inline font-mono text-xs uppercase text-white/55">Mandate / License: </dt>
                                <dd className="inline text-white/85">
                                  Mandate: {rec.existingMandate || "—"} · Exclusive: {rec.exclusiveAvailable || "—"} · License: {rec.submitterLicense || "—"}
                                </dd>
                              </div>
                              <div>
                                <dt className="inline font-mono text-xs uppercase text-white/55">Portal Display Consent: </dt>
                                <dd className="inline text-white/85">{rec.portalConsent ? "Yes" : "Review before publishing"}</dd>
                              </div>
                            </dl>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {waLink && (
                                <a
                                  href={waLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 border border-gold/50 bg-gold/10 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] text-gold hover:bg-gold hover:text-navy-deep"
                                >
                                  <MessageCircle size={13} />
                                  Draft WhatsApp MLS Proposal
                                </a>
                              )}
                              <a
                                href={`mailto:${encodeURIComponent(rec.submitterEmail)}?subject=${encodeURIComponent(`Miami Global Desk · ${rec.title} (${rec.id})`)}`}
                                className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] text-white/80 hover:border-gold hover:text-gold"
                              >
                                <Mail size={13} />
                                Draft Email
                              </a>
                            </div>
                          </div>

                          {/* Public Card Controls */}
                          <div className="space-y-3 border border-white/10 bg-white/[0.02] p-5">
                            <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-white/75">
                              Public Listing Card Preview Fields
                            </p>
                            <label className="block">
                              <span className="font-mono text-[11px] uppercase text-white/60">Public Title</span>
                              <input
                                type="text"
                                value={draft.title}
                                onChange={(e) =>
                                  setEdits((p) => ({ ...p, [rec.id]: { ...p[rec.id], title: e.target.value } }))
                                }
                                className="form-input-dark mt-1 w-full"
                              />
                            </label>
                            <div className="grid gap-3 sm:grid-cols-2">
                              <label className="block">
                                <span className="font-mono text-[11px] uppercase text-white/60">Public Area / Zone</span>
                                <input
                                  type="text"
                                  value={draft.publicArea}
                                  onChange={(e) =>
                                    setEdits((p) => ({
                                      ...p,
                                      [rec.id]: { ...p[rec.id], publicArea: e.target.value },
                                    }))
                                  }
                                  className="form-input-dark mt-1 w-full"
                                />
                              </label>
                              <label className="block">
                                <span className="font-mono text-[11px] uppercase text-white/60">Display Price</span>
                                <input
                                  type="text"
                                  value={draft.askingPriceDisplay}
                                  onChange={(e) =>
                                    setEdits((p) => ({
                                      ...p,
                                      [rec.id]: { ...p[rec.id], askingPriceDisplay: e.target.value },
                                    }))
                                  }
                                  className="form-input-dark mt-1 w-full"
                                />
                              </label>
                            </div>
                            <label className="block">
                              <span className="font-mono text-[11px] uppercase text-white/60">Public Description</span>
                              <textarea
                                rows={3}
                                value={draft.publicSummary}
                                onChange={(e) =>
                                  setEdits((p) => ({
                                    ...p,
                                    [rec.id]: { ...p[rec.id], publicSummary: e.target.value },
                                  }))
                                }
                                className="form-input-dark mt-1 w-full"
                              />
                            </label>
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                              <button
                                type="button"
                                onClick={() =>
                                  setEdits((p) => ({
                                    ...p,
                                    [rec.id]: {
                                      ...p[rec.id],
                                      showExactAddress: !draft.showExactAddress,
                                    },
                                  }))
                                }
                                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-white/80 hover:text-gold"
                              >
                                {draft.showExactAddress ? <Eye size={14} className="text-gold" /> : <EyeOff size={14} />}
                                {draft.showExactAddress ? "Exact address visible publicly" : "Exact address masked (recommended)"}
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => patchRecord(rec.id, edits[rec.id] || {})}
                                className="border border-gold/50 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gold hover:bg-gold hover:text-navy-deep"
                              >
                                Save Edits
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
        <Footer />
      </main>
    </>
  );
}
