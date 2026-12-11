import {
  formatCurrencyAmount,
  inventoryStore,
  isValidId,
  MAX_PHOTOS,
  MEDIA_PREFIX,
  normalizeCountry,
  normalizeCurrency,
  parseNullableNumber,
  RECORD_PREFIX,
  sanitizeText,
  verifyAdminRequest,
  type GlobalInventoryRecord,
  type GlobalInventoryStatus,
} from "./_shared/globalInventory";

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "private, no-store",
};

const VALID_STATUSES = new Set<GlobalInventoryStatus>([
  "pending_review",
  "approved",
  "hold",
  "rejected",
]);

export default async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
  }

  const auth = verifyAdminRequest(request);
  if ("error" in auth) {
    return new Response(JSON.stringify({ error: auth.error }), {
      status: auth.status,
      headers: JSON_HEADERS,
    });
  }

  const store = inventoryStore();

  try {
    // ── GET: List all records (including private submitter & commission data) ──
    if (request.method === "GET") {
      const url = new URL(request.url);
      const statusFilter = (url.searchParams.get("status") || "").trim();
      const { blobs } = await store.list({ prefix: RECORD_PREFIX });

      const records: GlobalInventoryRecord[] = [];
      for (const blob of blobs) {
        const rec = (await store.get(blob.key, { type: "json" })) as GlobalInventoryRecord | null;
        if (!rec) continue;
        if (statusFilter && statusFilter !== "all" && rec.status !== statusFilter) continue;
        records.push(rec);
      }

      records.sort((a, b) => Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0"));
      return new Response(JSON.stringify({ records, total: records.length }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    // ── PATCH: Approve / hold / reject or edit public-facing display fields ──
    if (request.method === "PATCH") {
      const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
      const id = sanitizeText(body?.id, 30);
      if (!isValidId(id)) {
        return new Response(JSON.stringify({ error: "Invalid property ID." }), {
          status: 400,
          headers: JSON_HEADERS,
        });
      }

      const existing = (await store.get(`${RECORD_PREFIX}${id}`, {
        type: "json",
      })) as GlobalInventoryRecord | null;
      if (!existing) {
        return new Response(JSON.stringify({ error: "Property record not found." }), {
          status: 404,
          headers: JSON_HEADERS,
        });
      }

      const now = new Date().toISOString();
      const updated: GlobalInventoryRecord = {
        ...existing,
        updatedAt: now,
      };

      if (typeof body?.status === "string" && VALID_STATUSES.has(body.status as GlobalInventoryStatus)) {
        updated.status = body.status as GlobalInventoryStatus;
        if (updated.status === "approved" && !updated.approvedAt) {
          updated.approvedAt = now;
        }
      }
      if (typeof body?.title === "string") updated.title = sanitizeText(body.title, 140);
      if (typeof body?.country === "string") updated.country = normalizeCountry(body.country);
      if (typeof body?.region === "string") updated.region = sanitizeText(body.region, 100);
      if (typeof body?.publicArea === "string") updated.publicArea = sanitizeText(body.publicArea, 140);
      if (typeof body?.propertyType === "string") updated.propertyType = sanitizeText(body.propertyType, 60);
      if (typeof body?.currency === "string") updated.currency = normalizeCurrency(body.currency);
      if (body?.askingPriceNum !== undefined) {
        updated.askingPriceNum = parseNullableNumber(body.askingPriceNum);
      }
      if (typeof body?.askingPriceDisplay === "string") {
        updated.askingPriceDisplay =
          sanitizeText(body.askingPriceDisplay, 60) ||
          formatCurrencyAmount(updated.askingPriceNum, updated.currency);
      }
      if (typeof body?.publicSummary === "string") updated.publicSummary = sanitizeText(body.publicSummary, 1600);
      if (typeof body?.features === "string") updated.features = sanitizeText(body.features, 600);
      if (typeof body?.showExactAddress === "boolean") updated.showExactAddress = body.showExactAddress;
      if (typeof body?.internalNotes === "string") updated.internalNotes = sanitizeText(body.internalNotes, 1500);
      if (typeof body?.cooperationCommission === "string") {
        updated.cooperationCommission = sanitizeText(body.cooperationCommission, 240);
      }

      await store.setJSON(`${RECORD_PREFIX}${id}`, updated);
      return new Response(JSON.stringify({ ok: true, record: updated }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    // ── DELETE: Remove record and all associated photo blobs ──
    if (request.method === "DELETE") {
      const url = new URL(request.url);
      const id = sanitizeText(url.searchParams.get("id"), 30);
      if (!isValidId(id)) {
        return new Response(JSON.stringify({ error: "Invalid property ID." }), {
          status: 400,
          headers: JSON_HEADERS,
        });
      }

      await store.delete(`${RECORD_PREFIX}${id}`);
      for (let i = 0; i < MAX_PHOTOS; i++) {
        await store.delete(`${MEDIA_PREFIX}${id}/${i}`).catch(() => {});
      }
      return new Response(JSON.stringify({ ok: true, deletedId: id }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: JSON_HEADERS,
    });
  } catch (err) {
    console.error("global-inventory-admin error:", err instanceof Error ? err.message : "unknown");
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
};
