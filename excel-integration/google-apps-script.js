/**
 * Google Apps Script to store Pavan HA portfolio visitor messages in Google Sheets
 * (which can be opened or downloaded directly as Microsoft Excel .xlsx).
 *
 * Setup (2 minutes):
 * 1. Open Google Sheets (https://sheets.new) and name row 1 headers:
 *    Timestamp | Name | Email | Message
 * 2. Click Extensions -> Apps Script, delete any default code, and paste this script.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the generated Web App URL and paste it into:
 *    - `EXCEL_WEBHOOK_URL` in `src/data/portfolioData.js` (or `VITE_EXCEL_WEBHOOK_URL` in `.env`)
 * 5. Rebuild and deploy (`npm run build`).
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.message || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
