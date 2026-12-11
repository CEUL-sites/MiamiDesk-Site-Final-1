import { assessLeadSpam, storeQuarantine } from "./_shared/leadSpam";
import {
  decodeValidatedImage,
  formatCurrencyAmount,
  generateListingId,
  inventoryStore,
  MAX_PHOTOS,
  MEDIA_PREFIX,
  normalizeCountry,
  normalizeCurrency,
  parseNullableNumber,
  RECORD_PREFIX,
  sanitizeText,
  type GlobalInventoryRecord,
} from "./_shared/globalInventory";

const ALLOWED_ORIGINS = [
  /^https:\/\/(www\.)?homesprofessional\.com$/,
  /^https:\/\/(deploy-preview-\d+--)?miamidesk\.netlify\.app$/,
  /^http:\/\/localhost:\d+$/,
];

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

export default async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
  }
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: JSON_HEADERS,
    });
  }

  const origin = request.headers.get("origin") || "";
  if (origin && !ALLOWED_ORIGINS.some((re) => re.test(origin))) {
    return new Response(JSON.stringify({ error: "Forbidden origin" }), {
      status: 403,
      headers: JSON_HEADERS,
    });
  }

  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") {
      return new Response(JSON.stringify({ error: "Invalid request payload" }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    const submitterName = sanitizeText(body.name, 120);
    const submitterEmail = sanitizeText(body.email, 160);
    const submitterPhone = sanitizeText(body.phone, 60);
    const exactAddress = sanitizeText(body.exactAddress, 240);
    const publicArea = sanitizeText(body.location || body.publicArea || body.region, 160);

    const spam = assessLeadSpam({
      name: submitterName,
      email: submitterEmail,
      phone: submitterPhone,
      propertyAddress: exactAddress || publicArea,
      botField: sanitizeText(body.botField, 40),
      formRenderedAt: typeof body.formRenderedAt === "string" || typeof body.formRenderedAt === "number"
        ? body.formRenderedAt
        : "",
      userAgent: request.headers.get("user-agent") || "",
      timestampExpected: true,
    });

    if (spam.verdict === "drop") {
      console.log("global-inventory-submit: dropped as spam", { reasons: spam.reasons });
      return new Response(JSON.stringify({ ok: true, status: "received" }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    if (spam.verdict === "quarantine") {
      console.log("global-inventory-submit: quarantined", { reasons: spam.reasons });
      await storeQuarantine(
        "global-inventory-submit",
        {
          formName: "global-desk-listing",
          name: submitterName,
          email: submitterEmail,
          phone: submitterPhone,
          location: publicArea,
        },
        spam,
      );
      return new Response(JSON.stringify({ ok: true, status: "received" }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    if (!submitterName || !submitterEmail || !submitterPhone) {
      return new Response(JSON.stringify({ error: "Missing required contact fields." }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    const rawPhotos = Array.isArray(body.photos) ? body.photos.slice(0, MAX_PHOTOS) : [];
    const validatedPhotos: { bytes: Uint8Array; contentType: string }[] = [];
    for (const item of rawPhotos) {
      const decoded = decodeValidatedImage(item);
      if (decoded) validatedPhotos.push(decoded);
    }

    const country = normalizeCountry(body.country || body.jurisdiction || publicArea);
    const region = sanitizeText(body.region || body.jurisdiction, 120);
    const askingPriceRaw = sanitizeText(body.askingPrice, 80);
    const currency = normalizeCurrency(body.currency, askingPriceRaw);
    const askingPriceNum = parseNullableNumber(askingPriceRaw);
    const askingPriceDisplay = formatCurrencyAmount(askingPriceNum, currency, askingPriceRaw);

    const propertyType = sanitizeText(body.type, 60) || "Residential";
    const title =
      sanitizeText(body.propertyTitle, 140) ||
      `${propertyType} — ${region || publicArea || country}`;

    const id = generateListingId();
    const now = new Date().toISOString();

    const record: GlobalInventoryRecord = {
      id,
      status: "pending_review",
      createdAt: now,
      updatedAt: now,
      title,
      country,
      region,
      publicArea: publicArea || region || country,
      propertyType,
      condition: sanitizeText(body.condition, 40),
      askingPriceNum,
      askingPriceDisplay,
      currency,
      bedrooms: parseNullableNumber(body.bedrooms),
      bathrooms: parseNullableNumber(body.bathrooms),
      builtAreaSqm: parseNullableNumber(body.builtArea),
      plotAreaSqm: parseNullableNumber(body.plotArea),
      features: sanitizeText(body.features, 600),
      publicSummary: sanitizeText(body.description, 1600),
      photoCount: validatedPhotos.length,
      showExactAddress: false,
      exactAddress,

      // Private fields — retained for Carlos's cooperation & MLS proposal workflow
      submitterType: sanitizeText(body.submitterType, 40),
      listPath: sanitizeText(body.listPath, 40),
      submitterName,
      submitterCompany: sanitizeText(body.company, 140),
      submitterEmail,
      submitterPhone,
      submitterLicense: sanitizeText(body.license, 120),
      existingMandate: sanitizeText(body.existingMandate, 20),
      exclusiveAvailable: sanitizeText(body.exclusiveAvailable, 20),
      cooperationCommission: sanitizeText(body.cooperationCommission, 240),
      projectName: sanitizeText(body.projectName, 140),
      units: sanitizeText(body.units, 40),
      propertyCount: sanitizeText(body.propertyCount, 40),
      timeline: sanitizeText(body.timeline, 120),
      portalConsent: Boolean(body.portalConsent),
      internalNotes: "",
      sourcePage: sanitizeText(body.sourcePage, 120),
      language: sanitizeText(body.language, 10) || "en",
    };

    const store = inventoryStore();
    for (let i = 0; i < validatedPhotos.length; i++) {
      const photo = validatedPhotos[i];
      const arrayBuf = photo.bytes.buffer.slice(
        photo.bytes.byteOffset,
        photo.bytes.byteOffset + photo.bytes.byteLength,
      ) as ArrayBuffer;
      await store.set(`${MEDIA_PREFIX}${id}/${i}`, arrayBuf, {
        metadata: { contentType: photo.contentType, listingId: id },
      });
    }
    await store.setJSON(`${RECORD_PREFIX}${id}`, record);

    return new Response(
      JSON.stringify({
        ok: true,
        id,
        status: record.status,
        photosStored: validatedPhotos.length,
      }),
      { status: 200, headers: JSON_HEADERS },
    );
  } catch (err) {
    console.error("global-inventory-submit error:", err instanceof Error ? err.message : "unknown");
    return new Response(JSON.stringify({ error: "Could not save inventory submission" }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
};
