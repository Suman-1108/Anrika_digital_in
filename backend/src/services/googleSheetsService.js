const axios = require("axios");

async function postToWebhook(payload) {
  const webhookUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim();
  if (!webhookUrl) {
    return {
      success: false,
      skipped: true,
      message: "GOOGLE_SHEETS_WEBHOOK_URL is not configured.",
    };
  }

  try {
    const response = await axios.post(webhookUrl, payload, {
      headers: { "Content-Type": "application/json" },
      timeout: 10000,
      maxRedirects: 5,
      validateStatus: (s) => s >= 200 && s < 400,
    });

    return {
      success: true,
      status: response.status,
      message: "Synchronized with Google Sheet.",
    };
  } catch (err) {
    const safeMsg = err.response
      ? `Webhook returned status ${err.response.status}`
      : err.message;
    console.error("[GoogleSheets] Sync failed:", safeMsg);
    return {
      success: false,
      message: safeMsg,
    };
  }
}

async function syncApplicationToSheet(applicationDoc) {
  if (applicationDoc.googleSheetsSync?.synced) {
    return { success: true, alreadySynced: true, message: "Already synchronized." };
  }

  const payload = {
    timestamp: new Date(applicationDoc.createdAt || Date.now()).toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
    }),
    applicationId: applicationDoc.applicationCode,
    candidateName: applicationDoc.fullName,
    email: applicationDoc.email,
    phone: applicationDoc.phone || "N/A",
    location: applicationDoc.currentLocation || "N/A",
    role: applicationDoc.jobTitle,
    workMode: applicationDoc.preferredWorkMode || "Remote",
    experience: applicationDoc.experience || "N/A",
    education: applicationDoc.education || "N/A",
    skills: applicationDoc.technicalSkills || "N/A",
    linkedin: applicationDoc.linkedinUrl || "N/A",
    portfolio: applicationDoc.portfolio || "N/A",
    resumeUrl: applicationDoc.resumeUrl || "N/A",
    coverNote: applicationDoc.coverNote || "N/A",
    status: applicationDoc.status || "Applied",
  };

  return postToWebhook(payload);
}

async function syncContactToSheet(contactDoc) {
  if (contactDoc.googleSheetsSync?.synced) {
    return { success: true, alreadySynced: true, message: "Already synchronized." };
  }

  const payload = {
    type: "contact_inquiry",
    timestamp: new Date(contactDoc.createdAt || Date.now()).toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
    }),
    applicationId: contactDoc.inquiryCode,
    candidateName: contactDoc.name,
    email: contactDoc.email,
    phone: contactDoc.phone || "N/A",
    role: `[Inquiry] ${contactDoc.service}`,
    experience: contactDoc.company || "N/A",
    portfolio: "Contact Form",
    resumeUrl: "N/A",
    coverNote: contactDoc.description || "N/A",
    status: contactDoc.status || "new",
  };

  return postToWebhook(payload);
}

module.exports = {
  syncApplicationToSheet,
  syncContactToSheet,
};
