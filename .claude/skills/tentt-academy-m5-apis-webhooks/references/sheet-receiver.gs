/**
 * Tentt Academy · Sheet receiver
 * Turns a Google Sheet into a webhook. Paste into Extensions > Apps Script, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * Send a POST with JSON like:
 *   {"tab": "Accounts", "rows": [{"key": "brightwell.example", "fields": ["Brightwell", 180, "Logistics"]}]}
 *
 * For each row it looks for the key in column A. Found: it updates that row.
 * Not found: it adds a row. The last column gets the time ("Updated at").
 * Running the same data twice never creates duplicates.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000); // one request at a time, so two webhooks can't add the same key twice
  try {
    const body = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActive().getSheetByName(body.tab || "Accounts");
    if (!sheet) return reply({ ok: false, error: "No tab called " + body.tab });

    const last = sheet.getLastRow();
    const keys = last > 1 ? sheet.getRange(2, 1, last - 1, 1).getValues().flat().map(cleanKey) : [];
    let added = 0, updated = 0;

    for (const row of body.rows || []) {
      const key = cleanKey(row.key);
      if (!key) continue;
      const values = [key, ...(row.fields || []), new Date()];
      const i = keys.indexOf(key);
      if (i >= 0) {
        sheet.getRange(i + 2, 1, 1, values.length).setValues([values]);
        updated++;
      } else {
        sheet.appendRow(values);
        keys.push(key);
        added++;
      }
    }
    return reply({ ok: true, added: added, updated: updated });
  } finally {
    lock.releaseLock();
  }
}

// Same cleaning every time: lower case, no https://, no www., no trailing slash.
function cleanKey(k) {
  return String(k || "").trim().toLowerCase()
    .replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, "");
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
