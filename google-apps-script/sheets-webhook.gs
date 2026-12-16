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
 * UPDATING FROM VERSION 1 (keeps the same /exec URL, nothing to change in Netlify):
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
var PHOTO_HEADERS = ["Timestamp", "Form", "Name", "Email", "Phone", "Property", "Photo folder"];
var MAX_PHOTO_BYTES = 6 * 1024 * 1024;
var BATCH_RE = /^\d{13}-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
var IMAGE_TYPES = { "image/jpeg": true, "image/png": true, "image/webp": true, "image/heic": true };

var HEADERS = [
  "Timestamp", "Tier", "Score", "Form", "Name", "Email", "Phone",
  "Property / Area", "City / Country", "Timeline", "Message",
  "Lead Source", "Landing Page", "All Fields",
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (data.action === "savePhoto") return json(savePhoto(data));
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
    return json({ success: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return json({ error: String(err) });
  }
}

// The website checks this before sending photos.
function doGet() {
  return json({ ok: true, photos: true, version: 2 });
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
    return { success: true, folderUrl: folder.getUrl(), fileId: file.getId() };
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
  var name = [lead.date || new Date().toISOString().slice(0, 10), lead.address || lead.name || "Property"]
    .join(" · ").replace(/[\/\\]/g, "-").slice(0, 120);
  var folder = getPhotoRoot().createFolder(name);
  folder.setDescription("Website form " + (lead.form || "") + " · " + (lead.name || "") + " · " + (lead.email || "") + " · batch " + batch);
  props.setProperty("photos:" + batch, folder.getId());
  getOrCreatePhotoSheet().appendRow([
    new Date().toISOString(), lead.form || "", lead.name || "", lead.email || "",
    lead.phone ? "'" + lead.phone : "", lead.address || "", folder.getUrl(),
  ]);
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
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(PHOTO_HEADERS);
    sheet.getRange(1, 1, 1, PHOTO_HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Run once from the Apps Script editor after pasting: it asks Google for the
// Drive permission and creates the "Website property photos" folder.
function authorizeDrive() {
  var root = getPhotoRoot();
  getOrCreatePhotoSheet();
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
