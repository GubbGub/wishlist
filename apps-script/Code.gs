// Wishlist claims backend. Paste this into Extensions > Apps Script on a Google Sheet,
// then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// Claims live in the "Claims" tab. Jared: don't open that tab, it would spoil the surprise.

const SHEET = 'Claims';

function sheet_() {
  const ss = SpreadsheetApp.getActive() || SpreadsheetApp.openById('1C0b3FEJp3dbd7yXzk3IaJVQL_3k15ow8eA9TtBd_qG0');
  let s = ss.getSheetByName(SHEET);
  if (!s) {
    s = ss.insertSheet(SHEET);
    s.appendRow(['id', 'item', 'name', 'split', 'ticket', 'time', 'active']);
  }
  return s;
}

function list_() {
  return sheet_().getDataRange().getValues().slice(1)
    .filter(r => r[6] === true)
    .map(r => ({ id: String(r[0]), item: String(r[1]), name: String(r[2]), split: r[3] === true }));
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return out_({ claims: list_() });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const b = JSON.parse((e.postData && e.postData.contents) || '{}');
    const s = sheet_();

    if (b.action === 'claim') {
      const name = String(b.name || '').trim().slice(0, 40);
      const item = String(b.item || '').trim().slice(0, 60);
      const ticket = String(b.ticket || '').slice(0, 80);
      if (!name || !item || !ticket) return out_({ ok: false, error: 'Add your name first.' });
      const existing = list_().filter(c => c.item === item);
      if (!b.multi && existing.some(c => !c.split)) {
        return out_({ ok: false, error: 'Someone already got this one.', claims: list_() });
      }
      const id = Utilities.getUuid().slice(0, 8);
      s.appendRow([id, item, name, b.split === true, ticket, new Date(), true]);
      return out_({ ok: true, id: id, claims: list_() });
    }

    if (b.action === 'unclaim') {
      const v = s.getDataRange().getValues();
      for (let i = 1; i < v.length; i++) {
        if (String(v[i][0]) === String(b.id) && String(v[i][4]) === String(b.ticket)) {
          s.getRange(i + 1, 7).setValue(false);
        }
      }
      return out_({ ok: true, claims: list_() });
    }

    return out_({ ok: false, error: 'Unknown action.' });
  } finally {
    lock.releaseLock();
  }
}
