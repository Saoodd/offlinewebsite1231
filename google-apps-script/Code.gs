/**
 * Offline - vendor sign ups.
 * Paste this into the "Offline - Vendor Sign Ups" sheet: Extensions > Apps Script.
 * Then Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 * Each sign up from the website becomes a new row in the first tab.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      new Date(),
      clean(p.brand),
      clean(p.name),
      clean(p.phone),
      clean(p.email),
      clean(p.instagram),
      clean(p.category),
      clean(p.description)
    ]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

// Keeps text as text: stops a value like +971... or =... being read as a formula.
function clean(v) {
  v = String(v || '').slice(0, 600);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
