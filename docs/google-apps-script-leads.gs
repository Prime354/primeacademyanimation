/**
 * Prime Academy — Google Sheets Multi-Tab Lead Router
 * Routes 3D Animation leads -> "Animation" tab
 * Routes Gaming leads       -> "Gaming" tab
 * Routes VFX leads          -> "VFX" tab
 */

const TAB_ANIMATION = 'Animation';
const TAB_GAMING = 'Gaming';
const TAB_VFX = 'VFX';
const HEADERS = ['Date & Time (IST)', 'Name', 'Phone', 'Course', 'Source'];

/**
 * Optional one-time helper: Run this once in the Apps Script editor
 * to immediately create and style "Animation", "Gaming", and "VFX" sub-sheets.
 */
function setupSubSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  getOrCreateLeadTab_(ss, TAB_ANIMATION);
  getOrCreateLeadTab_(ss, TAB_GAMING);
  getOrCreateLeadTab_(ss, TAB_VFX);
}

/**
 * Handles incoming form submissions from the landing pages.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const tabName = resolveTabName_(data);
    const sheet = getOrCreateLeadTab_(ss, tabName);

    const submittedDate = data.submittedAt ? new Date(data.submittedAt) : new Date();
    const istDate = Utilities.formatDate(submittedDate, 'Asia/Kolkata', 'dd-MMM-yyyy hh:mm a');

    sheet.appendRow([
      istDate,
      String(data.name || '').trim(),
      "'" + String(data.phone || '').trim(), // Keep leading + or 0 formatting intact
      String(data.course || '').trim(),
      String(data.source || tabName + ' Landing Page').trim(),
    ]);

    return jsonResponse_({ ok: true, tab: tabName });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Simple health check if opened in a browser.
 */
function doGet() {
  return jsonResponse_({ ok: true, status: 'Prime Academy Lead Router Active' });
}

function resolveTabName_(data) {
  const explicit = String(data.sheetName || '').trim().toLowerCase();
  if (explicit === 'gaming') return TAB_GAMING;
  if (explicit === 'vfx') return TAB_VFX;
  if (explicit === 'animation') return TAB_ANIMATION;

  const combined = `${data.source || ''} ${data.course || ''}`.toLowerCase();
  if (combined.includes('gaming') || combined.includes('game design') || combined.includes('game development')) {
    return TAB_GAMING;
  }
  if (combined.includes('vfx') || combined.includes('visual effects') || combined.includes('compositing')) {
    return TAB_VFX;
  }
  return TAB_ANIMATION;
}

function getOrCreateLeadTab_(ss, tabName) {
  let sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setFontColor('#FFFFFF')
      .setBackground('#E2380F')
      .setHorizontalAlignment('left');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, HEADERS.length, 200);
    sheet.setColumnWidth(2, 180);
    sheet.setColumnWidth(3, 140);
    sheet.setColumnWidth(4, 240);
  }

  return sheet;
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
