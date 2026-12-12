/**
 * Google Sheets Integration for ANRIKA DIGITAL INNOVATION
 * 
 * Appends candidate applications and contact inquiries into your Google Spreadsheet.
 * Works seamlessly via Google Apps Script Webhook URL (set in GOOGLE_SHEETS_WEBHOOK_URL).
 */

export interface GoogleSheetRowPayload {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  experience?: string;
  portfolio: string;
  resumeUrl?: string;
  resumeName?: string;
  coverNote?: string;
  status: string;
  createdAt: string;
}

/**
 * Append a single application record to Google Sheet via Webhook
 */
export async function appendApplicationToGoogleSheet(
  payload: GoogleSheetRowPayload
): Promise<{ success: boolean; message: string }> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl || webhookUrl.trim().length === 0) {
    return {
      success: false,
      message: "GOOGLE_SHEETS_WEBHOOK_URL is not configured yet in .env.local",
    };
  }

  try {
    const formattedData = {
      timestamp: new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
      applicationId: payload.id,
      candidateName: payload.fullName,
      email: payload.email,
      phone: payload.phone || "N/A",
      role: payload.jobTitle,
      experience: payload.experience || "N/A",
      portfolio: payload.portfolio,
      resumeUrl: payload.resumeUrl || "N/A",
      coverNote: payload.coverNote || "N/A",
      status: payload.status,
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formattedData),
      redirect: "follow",
    });

    if (response.ok) {
      return { success: true, message: "Successfully synchronized with Google Sheet." };
    } else {
      const errorText = await response.text();
      return {
        success: false,
        message: `Google Sheets webhook returned status ${response.status}: ${errorText}`,
      };
    }
  } catch (error: any) {
    console.error("Google Sheets synchronization error:", error.message);
    return { success: false, message: error.message };
  }
}
