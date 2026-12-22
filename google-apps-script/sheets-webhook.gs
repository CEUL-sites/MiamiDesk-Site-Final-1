/**
 * HomesProfessional.com — Google Sheets Lead Webhook + Property Photos to Drive
 *
 * A backup log of every website inquiry. HubSpot is the system of record;
 * this sheet keeps a plain row per lead in case the CRM sync is ever down.
 *
 * Property photos (version 2, 2026-12): the website's HubSpot sync sends each
 * photo a lead attached (up to 5) as action "savePhoto". This script saves them
 * in Google Drive, one folder per lead inside "Website property photos", logs
 * the folder on the "Photos" tab, and returns the folder link, which the site
 * puts on the HubSpot contact as a note. The site first calls doGet and sends
 * photos only when it answers { photos: true }, so an older copy of this script
 * never receives them.
 *
 * Property database (version 3, 2026-12-15): every property offered through the
 * site's property forms (Cooperation Register, Global Desk listing, Spain seller,
 * ranch listing) also gets one row on the "Properties" tab: the searchable
 * inventory to match with buyers. The two copies of a submission that the site
 * sends (main path + backup) are merged into one row, and the Drive photos
 * folder is written onto the row when the photos arrive.
 *
 * Folders, flags and the property portal (version 4, 2026-12-21):
 * - Each photo folder is named "<Property ID> · <contact> · <address>" (a
 *   folder filed before its property row exists is renamed once the row is
 *   made), and the folder name is written on the property row, the Photos tab
 *   and the HubSpot note, so Drive, the sheet and HubSpot point to each other.
 * - "lookupProperty" and "linkHubspot" let the site file one HubSpot deal per
 *   property and write the deal link back on the row.
 * - Portal: a row whose "Portal" column reads "Show" (you set it, only for
 *   properties whose owner opted in) is offered on the website's International
 *   Property Portal: photos, location, type, price and size. Never the contact,
 *   the email, the phone or the buyer-agent fee. Visitors register to see it.
 *
 * UPDATING FROM VERSION 1, 2 OR 3 (keeps the same /exec URL, nothing to change in Netlify):
 * 1. Open the Google Sheet → Extensions → Apps Script.
 * 2. Replace the editor contents with this file and Save.
 * 3. In the function menu at the top choose "authorizeDrive" and press Run.
 *    Google asks for permission to use Drive: review and allow it.
 * 4. Deploy → Manage deployments → pencil (edit) on the existing Web app
 *    deployment → Version: "New version" → Deploy.
 *
 * SETUP (current deployment: sheet "HomesProfessional Website Leads", 2026-11-13):
 * 1. Open the Google Sheet → Extensions → Apps Script.
 * 2. Replace the editor contents with this file and Save.
 * 3. Deploy → New deployment → type "Web app".
 *    Execute as: Me · Who has access: Anyone → Deploy, authorize, copy the /exec URL.
 * 4. Netlify → Project configuration → Environment variables:
 *    GOOGLE_SHEETS_WEBHOOK_URL = <the /exec URL>, then redeploy.
 *
 * If you edit this script later, use Deploy → Manage deployments → edit the
 * existing deployment → "New version". That keeps the same /exec URL. A brand-new
 * deployment gets a new URL and Netlify must be updated (the 2026-11 outage was a
 * deleted deployment returning 404).
 */

var SHEET_NAME = "Leads";
var PHOTO_SHEET_NAME = "Photos";
var PHOTO_ROOT_NAME = "Website property photos";
var PHOTO_HEADERS = ["Timestamp", "Form", "Name", "Email", "Phone", "Property", "Photo folder", "Folder name", "Property ID"];
var MAX_PHOTO_BYTES = 6 * 1024 * 1024;
var BATCH_RE = /^\d{13}-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
var IMAGE_TYPES = { "image/jpeg": true, "image/png": true, "image/webp": true, "image/heic": true };

var PROPERTY_SHEET_NAME = "Properties";
var PROPERTY_HEADERS = [
  "Property ID", "Submitted", "Status", "Route", "Source form", "Submitter role",
  "Contact name", "Company / agency", "Email", "Phone", "Country", "Region / city",
  "Property type", "Asking price", "Currency", "Built area (m\u00b2)", "Plot area", "Plot unit",
  "Bedrooms", "Bathrooms", "Buyer-agent fee %", "Fee basis", "Fee paid by", "Offer valid until",
  "Listing status", "Mandate end", "Listing link", "Photos link (from owner)", "Drive photos folder",
  "Description", "Consent", "Marketing opt-in", "Language", "HubSpot record",
  "Buyer matches / notes", "Raw details",
  // Version 4 columns, added at the end so earlier columns never move.
  "Drive folder name", "Portal", "Portal headline",
];
// Portal column values. Only PORTAL_SHOW is ever offered on the website.
var PORTAL_SHOW = "Show";
var PORTAL_OPTED_IN = "Owner opted in - review";
var PORTAL_NOT_AUTHORIZED = "Not authorized";
// Fields a portal visitor may see. Contact details and fees are never listed here.
var PORTAL_FIELDS = {
  id: "Property ID", country: "Country", region: "Region / city", type: "Property type",
  price: "Asking price", currency: "Currency", builtArea: "Built area (m\u00b2)",
  plotArea: "Plot area", plotUnit: "Plot unit", bedrooms: "Bedrooms", bathrooms: "Bathrooms",
  headline: "Portal headline",
};
var PORTAL_MAX_PHOTOS = 5;
// Forms whose submissions offer a property. Any other form stays on Leads only.
var PROPERTY_FORMS = {
  "cooperation-register": "Cooperation Register",
  "global-desk-listing": "Global Desk listing",
  "spain-seller": "Spain seller",
  "ranch-listing": "Ranch listing",
};
// Main path and backup path send the same submission twice; rows from the
// same email and form within this window are merged into one.
var MERGE_WINDOW_MS = 6 * 60 * 60 * 1000;

var HEADERS = [
  "Timestamp", "Tier", "Score", "Form", "Name", "Email", "Phone",
  "Property / Area", "City / Country", "Timeline", "Message",
  "Lead Source", "Landing Page", "All Fields",
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (data.action === "savePhoto") return json(savePhoto(data));
    if (data.action === "lookupProperty") return json(lookupProperty(data));
    if (data.action === "linkHubspot") return json(linkHubspot(data));
    var sheet = getOrCreateSheet();
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.tier || "",
      data.score === undefined ? "" : data.score,
      data.formType || data.sourcePage || "",
      data.name || "",
      data.email || "",
      // Leading apostrophe keeps "+1 954…" from being parsed as a formula/number.
      data.phone ? "'" + data.phone : "",
      data.propertyAddress || "",
      data.city || "",
      data.timeline || "",
      data.message || "",
      data.leadSource || "",
      data.landingPage || "",
      data.details || "",
    ]);
    var propertyId = "";
    try {
      propertyId = recordProperty(data);
    } catch (propErr) {
      // The lead is already logged on Leads; a property-row problem never fails the webhook.
      console.error("Property row error:", propErr);
    }
    return json(propertyId ? { success: true, propertyId: propertyId } : { success: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return json({ error: String(err) });
  }
}

// The website checks this before sending photos (no parameters), and reads the
// portal through it: view=portal lists the rows marked "Show", view=photo
// returns one photo of such a row.
function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.view === "portal") return json(portalList());
    if (p.view === "photo") return json(portalPhoto(String(p.property || ""), String(p.file || "")));
  } catch (err) {
    console.error("Portal error:", err);
    return json({ error: "portal unavailable" });
  }
  return json({ ok: true, photos: true, properties: true, portal: true, version: 4 });
}

// Saves one photo into the lead's folder. Safe to repeat: the same batch
// always maps to the same folder, and a file already there is not saved twice.
function savePhoto(data) {
  var batch = String(data.batch || "");
  var index = Number(data.index);
  var mimeType = String(data.mimeType || "");
  if (!BATCH_RE.test(batch) || !(index >= 1 && index <= 9) || !IMAGE_TYPES[mimeType]) {
    return { error: "invalid photo request" };
  }
  var bytes = Utilities.base64Decode(String(data.data || ""));
  if (!bytes.length || bytes.length > MAX_PHOTO_BYTES) return { error: "invalid photo size" };
  var fileName = String(data.fileName || ("photo-" + index)).replace(/[^\w.-]/g, "-").slice(0, 100);

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var folder = getLeadFolder(batch, data.lead || {});
    var existing = folder.getFilesByName(fileName);
    var file = existing.hasNext() ? existing.next() : folder.createFile(Utilities.newBlob(bytes, mimeType, fileName));
    return { success: true, folderUrl: folder.getUrl(), folderName: folder.getName(), fileId: file.getId(),
      propertyId: propertyIdForFolder(folder) };
  } finally {
    lock.releaseLock();
  }
}

function getLeadFolder(batch, lead) {
  var props = PropertiesService.getScriptProperties();
  var known = props.getProperty("photos:" + batch);
  if (known) {
    try { return DriveApp.getFolderById(known); } catch (err) { /* deleted: make a new one */ }
  }
  var propertyId = "";
  try { propertyId = findPropertyId(lead.email, lead.form); } catch (findErr) { console.error("Property lookup error:", findErr); }
  var name = folderName(propertyId || lead.date || new Date().toISOString().slice(0, 10), lead.name, lead.address);
  var folder = getPhotoRoot().createFolder(name);
  folder.setDescription(joinParts([
    propertyId ? "Property " + propertyId : "", "Website form " + (lead.form || ""), lead.name, lead.email, lead.phone,
    lead.address, "batch " + batch,
  ]));
  props.setProperty("photos:" + batch, folder.getId());
  if (propertyId) props.setProperty("folderProperty:" + folder.getId(), propertyId);
  getOrCreatePhotoSheet().appendRow([
    new Date().toISOString(), lead.form || "", lead.name || "", lead.email || "",
    lead.phone ? "'" + lead.phone : "", lead.address || "", folder.getUrl(), name, propertyId,
  ]);
  try { linkPhotoFolder(lead.email, lead.form, folder.getUrl(), name); } catch (linkErr) { console.error("Photo link error:", linkErr); }
  return folder;
}

function getPhotoRoot() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("photoRootId");
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (err) { /* deleted: make a new one */ }
  }
  var found = DriveApp.getFoldersByName(PHOTO_ROOT_NAME);
  var root = found.hasNext() ? found.next() : DriveApp.createFolder(PHOTO_ROOT_NAME);
  props.setProperty("photoRootId", root.getId());
  return root;
}

function getOrCreatePhotoSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(PHOTO_SHEET_NAME) || ss.insertSheet(PHOTO_SHEET_NAME);
  ensureHeaders(sheet, PHOTO_HEADERS);
  return sheet;
}

// Writes the header row on an empty tab, or adds the headers a newer version
// introduced at the end of an existing one. Columns already there never move.
function ensureHeaders(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
    return;
  }
  var lastCol = sheet.getLastColumn();
  var have = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  var missing = headers.filter(function (h) { return have.indexOf(h) === -1; });
  if (!missing.length) return;
  sheet.getRange(1, lastCol + 1, 1, missing.length).setValues([missing]).setFontWeight("bold");
}

// "HP-20261221-AB12C · Ana García · Calle Mayor 5, Madrid"
function folderName(first, name, address) {
  return joinParts([first, name, address]).replace(/[\/\\]/g, "-").slice(0, 140) || "Property";
}

// Run once from the Apps Script editor after pasting: it asks Google for the
// Drive permission and creates the "Website property photos" folder.
function authorizeDrive() {
  var root = getPhotoRoot();
  getOrCreatePhotoSheet();
  getOrCreatePropertySheet();
  Logger.log("Photos will be saved in: " + root.getUrl());
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Run manually from the Apps Script editor to verify the sheet is writable.
function testWebhook() {
  var result = doPost({ postData: { contents: JSON.stringify({
    tier: "P3", score: 0, formType: "manual-test", name: "Apps Script Test",
    email: "test@example.invalid", message: "Manual test from the Apps Script editor",
  }) } });
  Logger.log(result.getContent());
}


// ── Property database (version 3) ─────────────────────────────────────────

// "key: value | key: value" from the site's full field dump. A value that
// itself holds " | " stays whole, because a split needs "key:" right after it.
function parseDetails(details) {
  var out = {};
  String(details || "").split(/ \| (?=[A-Za-z][A-Za-z0-9_]*: )/).forEach(function (part) {
    var i = part.indexOf(": ");
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 2).trim();
  });
  return out;
}

function joinParts(parts, sep) {
  return parts.filter(function (p) { return p !== undefined && p !== null && String(p).trim() !== ""; }).join(sep || " · ");
}

// Maps one submission onto the Properties columns. Empty string = unknown.
function propertyValues(data, f) {
  var form = data.formType || data.sourcePage || "";
  var v = {
    "Source form": PROPERTY_FORMS[form] || form,
    "Contact name": f.name || data.name || "",
    "Email": f.email || data.email || "",
    "Phone": f.phone || data.phone || "",
    "Company / agency": f.company || "",
    "Language": f.language || "",
    "Marketing opt-in": f.marketingOptIn || f.messagingConsent || "",
    "Raw details": data.details || data.message || "",
    "Portal": f.portalOptIn === "yes" ? PORTAL_OPTED_IN : PORTAL_NOT_AUTHORIZED,
  };
  if (form === "cooperation-register") {
    v["Submitter role"] = f.role || "";
    v["Country"] = f.country || "";
    v["Region / city"] = f.regionCity || "";
    v["Property type"] = f.propertyType || "";
    v["Asking price"] = f.askingPrice || "";
    v["Currency"] = f.currency || "";
    v["Built area (m²)"] = f.builtArea || "";
    v["Plot area"] = f.plotArea || "";
    v["Plot unit"] = f.plotArea ? (f.plotUnit || "") : "";
    v["Bedrooms"] = f.bedrooms || "";
    v["Bathrooms"] = f.bathrooms || "";
    v["Buyer-agent fee %"] = f.feePercent || "";
    v["Fee basis"] = f.feeBasis || "";
    v["Fee paid by"] = f.feePayer || "";
    v["Offer valid until"] = f.offerValidUntil || "";
    v["Listing status"] = f.listingStatus || "";
    v["Mandate end"] = f.mandateEnd || "";
    v["Listing link"] = f.listingLink || "";
    v["Photos link (from owner)"] = f.photosLink || "";
    v["Description"] = joinParts([f.description, f.agentNotes ? "Notes: " + f.agentNotes : ""], "\n");
    v["Consent"] = joinParts([
      f.authorization === "yes" ? "Authority confirmed" : "",
      f.termsVersion ? "Terms " + f.termsVersion + (f.termsAcceptedAt ? " accepted " + f.termsAcceptedAt : "") : "",
    ]);
  } else if (form === "global-desk-listing") {
    v["Submitter role"] = f.submitterType || "";
    v["Country"] = f.jurisdiction || "";
    v["Region / city"] = f.location || "";
    v["Property type"] = joinParts([f.type, f.projectName, f.units ? f.units + " units" : "", f.propertyCount ? f.propertyCount + " properties" : ""]);
    v["Asking price"] = f.askingPrice || "";
    v["Built area (m²)"] = f.builtArea || "";
    v["Plot area"] = f.plotArea || "";
    v["Bedrooms"] = f.bedrooms || "";
    v["Bathrooms"] = f.bathrooms || "";
    v["Listing status"] = joinParts([f.existingMandate ? "Mandate: " + f.existingMandate : "", f.exclusiveAvailable ? "Exclusive available: " + f.exclusiveAvailable : "", f.listPath ? "Path: " + f.listPath : ""]);
    v["Description"] = joinParts([f.description, f.features ? "Features: " + f.features : "", f.condition ? "Condition: " + f.condition : "", f.timeline ? "Timeline: " + f.timeline : "", f.planInterest ? "Plan: " + f.planInterest : "", f.license ? "License: " + f.license : ""], "\n");
    v["Consent"] = joinParts([f.authorization === "yes" ? "Authority confirmed" : f.authorization, f.consent ? "Consent: " + f.consent : ""]);
  } else if (form === "spain-seller") {
    v["Submitter role"] = f.role || "";
    v["Country"] = "Spain";
    v["Region / city"] = f.location || data.propertyAddress || "";
    v["Property type"] = f.propertyType || "";
    v["Asking price"] = f.valueBand || "";
    v["Description"] = joinParts([f.timeline ? "Timeline: " + f.timeline : ""], "\n");
    v["Consent"] = f.messagingConsent ? "Messaging consent: " + f.messagingConsent : "";
  } else if (form === "ranch-listing") {
    v["Submitter role"] = f.role || "";
    v["Country"] = f.country || "";
    v["Region / city"] = f.location || data.propertyAddress || "";
    v["Property type"] = "Ranch";
    v["Plot area"] = f.totalLand || "";
    v["Plot unit"] = f.totalLand ? (f.landUnit || "") : "";
    v["Listing status"] = f.ranchStatus || "";
    v["Description"] = joinParts([
      f.mainHouse ? "Main house: " + f.mainHouse : "", f.water ? "Water: " + f.water : "",
      f.headOfCattle ? "Head of cattle: " + f.headOfCattle : "", f.market ? "Market: " + f.market : "",
      f.timeline ? "Timeline: " + f.timeline : "",
    ], "\n");
    v["Consent"] = f.messagingConsent ? "Messaging consent: " + f.messagingConsent : "";
  }
  if (!v["Region / city"] && data.propertyAddress) v["Region / city"] = data.propertyAddress;
  return v;
}

// A Global Desk request that only asks for materials or a partnership names
// no property; it stays on Leads.
function offersProperty(data, f) {
  var form = data.formType || data.sourcePage || "";
  if (!PROPERTY_FORMS[form]) return false;
  if (form === "global-desk-listing") {
    return f.listPath === "activation" || Boolean(f.location || f.type || f.askingPrice) ||
      (!data.details && Boolean(data.propertyAddress || data.city));
  }
  return true;
}

function newPropertyId() {
  return "HP-" + Utilities.formatDate(new Date(), "UTC", "yyyyMMdd") + "-" +
    Utilities.getUuid().replace(/-/g, "").slice(0, 5).toUpperCase();
}

// Adds the submission to Properties, or fills the blanks of the row the other
// copy of the same submission already made. Returns the Property ID, or "".
function recordProperty(data) {
  var f = parseDetails(data.details);
  if (!offersProperty(data, f)) return "";
  var values = propertyValues(data, f);
  var email = String(values["Email"] || "").toLowerCase();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = getOrCreatePropertySheet();
    var col = headerIndex(sheet);
    var existing = email ? findRecentRow(sheet, col, email, values["Source form"]) : 0;
    if (existing) {
      var row = sheet.getRange(existing, 1, 1, sheet.getLastColumn()).getValues()[0];
      PROPERTY_HEADERS.forEach(function (h) {
        var i = col[h];
        // Blanks are filled; the full field dump replaces the backup's short summary.
        var replaceRaw = h === "Raw details" && data.details;
        if (i !== undefined && values[h] && (String(row[i]) === "" || replaceRaw)) {
          sheet.getRange(existing, i + 1).setValue(cellValue(h, values[h]));
        }
      });
      return String(row[col["Property ID"]]);
    }
    var id = newPropertyId();
    values["Property ID"] = id;
    values["Submitted"] = data.timestamp || new Date().toISOString();
    values["Status"] = "New";
    values["Route"] = "To decide";
    values["Drive photos folder"] = findPhotoFolder(email);
    if (values["Drive photos folder"]) {
      values["Drive folder name"] = renameFolderForProperty(values["Drive photos folder"], id, values["Contact name"], values["Region / city"]);
    }
    // Placed by header name, so a tab whose columns were added over versions still lines up.
    var out = [];
    for (var c = 0; c < sheet.getLastColumn(); c++) out.push("");
    PROPERTY_HEADERS.forEach(function (h) { if (col[h] !== undefined && values[h]) out[col[h]] = cellValue(h, values[h]); });
    sheet.appendRow(out);
    return id;
  } finally {
    lock.releaseLock();
  }
}

// Keeps "+34 …" and "0034…" as text, not numbers or formulas.
function cellValue(header, value) {
  var s = String(value);
  if (header === "Phone" || /^[=+\-@]/.test(s)) return "'" + s;
  return s;
}

function headerIndex(sheet) {
  var row = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var map = {};
  row.forEach(function (h, i) { map[String(h)] = i; });
  return map;
}

// Newest row (within the merge window) with the same email and source form.
function findRecentRow(sheet, col, email, sourceForm) {
  var last = sheet.getLastRow();
  if (last < 2) return 0;
  var first = Math.max(2, last - 199);
  var rows = sheet.getRange(first, 1, last - first + 1, sheet.getLastColumn()).getValues();
  var now = Date.now();
  for (var r = rows.length - 1; r >= 0; r--) {
    var row = rows[r];
    if (String(row[col["Email"]]).toLowerCase() !== email) continue;
    if (String(row[col["Source form"]]) !== String(sourceForm)) continue;
    var when = new Date(row[col["Submitted"]]).getTime();
    if (!isNaN(when) && now - when > MERGE_WINDOW_MS) return 0;
    return first + r;
  }
  return 0;
}

// Photos may be filed before the property row exists: look on the Photos tab.
function findPhotoFolder(email) {
  if (!email) return "";
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PHOTO_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return "";
  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, PHOTO_HEADERS.length).getValues();
  var now = Date.now();
  for (var r = rows.length - 1; r >= 0; r--) {
    if (String(rows[r][3]).toLowerCase() !== email) continue;
    var when = new Date(rows[r][0]).getTime();
    if (!isNaN(when) && now - when > MERGE_WINDOW_MS) return "";
    return String(rows[r][6] || "");
  }
  return "";
}

// Photos filed after the property row: write the folder link onto that row.
function linkPhotoFolder(email, form, folderUrl, name) {
  email = String(email || "").toLowerCase();
  if (!email || !PROPERTY_FORMS[form]) return;
  var sheet = getOrCreatePropertySheet();
  if (sheet.getLastRow() < 2) return;
  var col = headerIndex(sheet);
  var row = findRecentRow(sheet, col, email, PROPERTY_FORMS[form]);
  if (!row) return;
  var cell = sheet.getRange(row, col["Drive photos folder"] + 1);
  if (String(cell.getValue()) === "") cell.setValue(folderUrl);
  var nameCell = sheet.getRange(row, col["Drive folder name"] + 1);
  if (name && String(nameCell.getValue()) === "") nameCell.setValue(name);
}

// Property ID of the newest matching row, or "".
function findPropertyId(email, form) {
  email = String(email || "").toLowerCase();
  if (!email || !PROPERTY_FORMS[form]) return "";
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PROPERTY_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return "";
  var col = headerIndex(sheet);
  var row = findRecentRow(sheet, col, email, PROPERTY_FORMS[form]);
  return row ? String(sheet.getRange(row, col["Property ID"] + 1).getValue()) : "";
}

function propertyIdForFolder(folder) {
  return PropertiesService.getScriptProperties().getProperty("folderProperty:" + folder.getId()) || "";
}

// A folder made before its property row exists is renamed to lead with the ID.
function renameFolderForProperty(folderUrl, propertyId, contactName, place) {
  var m = String(folderUrl).match(/folders\/([A-Za-z0-9_-]+)/);
  if (!m) return "";
  try {
    var folder = DriveApp.getFolderById(m[1]);
    var name = folderName(propertyId, contactName, place);
    folder.setName(name);
    folder.setDescription(joinParts(["Property " + propertyId, folder.getDescription()]));
    PropertiesService.getScriptProperties().setProperty("folderProperty:" + folder.getId(), propertyId);
    return name;
  } catch (err) {
    console.error("Folder rename error:", err);
    return "";
  }
}

// For the site's HubSpot sync: the row this submission made, by email and form.
function lookupProperty(data) {
  var email = String(data.email || "").toLowerCase();
  var form = String(data.form || "");
  if (!email || !PROPERTY_FORMS[form]) return { success: true, found: false };
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PROPERTY_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return { success: true, found: false };
  var col = headerIndex(sheet);
  var row = findRecentRow(sheet, col, email, PROPERTY_FORMS[form]);
  if (!row) return { success: true, found: false };
  var values = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];
  var get = function (h) { return col[h] === undefined ? "" : String(values[col[h]]); };
  return {
    success: true, found: true, propertyId: get("Property ID"),
    folderUrl: get("Drive photos folder"), folderName: get("Drive folder name"),
    portal: get("Portal"),
  };
}

// Writes the HubSpot deal link on the property row (only into an empty cell).
function linkHubspot(data) {
  var id = String(data.propertyId || "");
  var url = String(data.recordUrl || "");
  if (!/^HP-\d{8}-[A-Z0-9]{5}$/.test(id) || !/^https:\/\/app[\w-]*\.hubspot\.com\//.test(url)) return { error: "invalid link request" };
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PROPERTY_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return { success: true, linked: false };
  var col = headerIndex(sheet);
  var ids = sheet.getRange(2, col["Property ID"] + 1, sheet.getLastRow() - 1, 1).getValues();
  for (var r = ids.length - 1; r >= 0; r--) {
    if (String(ids[r][0]) !== id) continue;
    var cell = sheet.getRange(r + 2, col["HubSpot record"] + 1);
    if (String(cell.getValue()) === "") cell.setValue(url);
    return { success: true, linked: true };
  }
  return { success: true, linked: false };
}

// ── Property portal (version 4) ───────────────────────────────────────────

// Rows marked "Show", with the public fields and up to 5 photo file ids.
function portalList() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get("portal:list");
  if (hit) return JSON.parse(hit);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PROPERTY_SHEET_NAME);
  var out = { success: true, properties: [] };
  if (sheet && sheet.getLastRow() >= 2) {
    var col = headerIndex(sheet);
    if (col["Portal"] !== undefined) {
      var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
      rows.forEach(function (row) {
        if (String(row[col["Portal"]]).trim() !== PORTAL_SHOW) return;
        var item = {};
        Object.keys(PORTAL_FIELDS).forEach(function (k) {
          var i = col[PORTAL_FIELDS[k]];
          item[k] = i === undefined ? "" : String(row[i]).replace(/^'/, "").slice(0, 300);
        });
        if (!/^HP-\d{8}-[A-Z0-9]{5}$/.test(item.id)) return;
        item.photos = portalPhotoIds(String(row[col["Drive photos folder"]] || ""));
        out.properties.push(item);
      });
    }
  }
  cache.put("portal:list", JSON.stringify(out), 300);
  return out;
}

function portalPhotoIds(folderUrl) {
  var m = String(folderUrl).match(/folders\/([A-Za-z0-9_-]+)/);
  if (!m) return [];
  var ids = [];
  try {
    var files = DriveApp.getFolderById(m[1]).getFiles();
    var list = [];
    while (files.hasNext()) {
      var f = files.next();
      if (IMAGE_TYPES[f.getMimeType()]) list.push({ id: f.getId(), name: f.getName() });
    }
    list.sort(function (a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; });
    ids = list.slice(0, PORTAL_MAX_PHOTOS).map(function (f) { return f.id; });
  } catch (err) {
    console.error("Portal folder error:", err);
  }
  return ids;
}

// One photo, only when it belongs to a row marked "Show".
function portalPhoto(propertyId, fileId) {
  if (!/^HP-\d{8}-[A-Z0-9]{5}$/.test(propertyId) || !/^[A-Za-z0-9_-]{10,}$/.test(fileId)) return { error: "invalid photo request" };
  var listed = portalList().properties.filter(function (p) { return p.id === propertyId; })[0];
  if (!listed || listed.photos.indexOf(fileId) === -1) return { error: "not on the portal" };
  var file = DriveApp.getFileById(fileId);
  var blob = file.getBlob();
  if (!IMAGE_TYPES[blob.getContentType()] || blob.getBytes().length > MAX_PHOTO_BYTES) return { error: "invalid photo" };
  return { success: true, mimeType: blob.getContentType(), data: Utilities.base64Encode(blob.getBytes()) };
}

function getOrCreatePropertySheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(PROPERTY_SHEET_NAME) || ss.insertSheet(PROPERTY_SHEET_NAME);
  ensureHeaders(sheet, PROPERTY_HEADERS);
  return sheet;
}
