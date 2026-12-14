/**
 * =========================================================================
 * ANRIKA DIGITAL INNOVATION — Google Sheets Recruitment Automation
 * =========================================================================
 * 
 * INSTRUCTIONS:
 * 1. Open Google Sheets (create a new sheet named e.g. "Anrika Careers Dossiers").
 * 2. In Google Sheets menu: Extensions > Apps Script.
 * 3. Delete any default code in Code.gs, paste this entire file contents, and save (Ctrl + S).
 * 4. Click "Deploy" > "New deployment".
 * 5. Select type: "Web app".
 *    - Description: "Anrika Careers Application Webhook"
 *    - Execute as: "Me (your google account)"
 *    - Who has access: "Anyone" (Required so the Next.js server can POST data)
 * 6. Click "Deploy", authorize permissions when prompted.
 * 7. Copy the "Web app URL" (it looks like: https://script.google.com/macros/s/.../exec).
 * 8. Paste it into your .env.local file as:
 *    GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 * 
 * Every job application submitted on your Careers page will automatically appear
 * in this Google Sheet instantly!
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Ensure Headers exist in Row 1 if sheet is fresh
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Application ID",
        "Candidate Name",
        "Email",
        "Phone",
        "Target Role",
        "Experience",
        "Portfolio / GitHub",
        "Resume URL / Download",
        "Cover Note",
        "Status"
      ]);
      
      // Style headers: Maroon background (#722F37), white bold text
      var headerRange = sheet.getRange(1, 1, 1, 11);
      headerRange.setBackground("#722F37");
      headerRange.setFontColor("#FFFFFF");
      headerRange.setFontWeight("bold");
      headerRange.setHorizontalAlignment("center");
      sheet.setFrozenRows(1);
    }
    
    // Parse received application payload
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
      data.applicationId || "N/A",
      data.candidateName || "N/A",
      data.email || "N/A",
      data.phone || "N/A",
      data.role || "N/A",
      data.experience || "N/A",
      data.portfolio || "N/A",
      data.resumeUrl || "N/A",
      data.coverNote || "N/A",
      data.status || "new"
    ]);
    
    return ContentService.createTextOutput(
      JSON.stringify({ result: "success", status: 200 })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "active", message: "Anrika Google Sheets Webhook is active and operational." })
  ).setMimeType(ContentService.MimeType.JSON);
}
