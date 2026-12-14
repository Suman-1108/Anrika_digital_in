const { sendContactEmails, sendApplicationEmails, sendNewsletterConfirmation } = require("./emailService");
const { syncApplicationToSheet, syncContactToSheet } = require("./googleSheetsService");

async function processApplicationNotifications(applicationDoc, fileBuffer = null) {
  const [mailRes, sheetRes] = await Promise.all([
    sendApplicationEmails(applicationDoc, fileBuffer),
    syncApplicationToSheet(applicationDoc),
  ]);

  applicationDoc.emailNotificationSent = Boolean(mailRes?.success);
  applicationDoc.googleSheetsSync = {
    synced: Boolean(sheetRes?.success),
    lastAttemptAt: new Date(),
    error: sheetRes?.success ? "" : sheetRes?.message || "",
  };
  await applicationDoc.save();

  return { mailRes, sheetRes };
}

async function processContactNotifications(contactDoc, { syncSheet = true } = {}) {
  const mailPromise = sendContactEmails(contactDoc);
  const sheetPromise = syncSheet
    ? syncContactToSheet(contactDoc)
    : Promise.resolve({ success: false, skipped: true });

  const [mailRes, sheetRes] = await Promise.all([mailPromise, sheetPromise]);

  contactDoc.emailNotificationSent = Boolean(mailRes?.success);
  if (syncSheet) {
    contactDoc.googleSheetsSync = {
      synced: Boolean(sheetRes?.success),
      lastAttemptAt: new Date(),
      error: sheetRes?.success ? "" : sheetRes?.message || "",
    };
  }
  await contactDoc.save();

  return { mailRes, sheetRes };
}

async function processSubscriberNotifications(subscriberDoc) {
  const mailRes = await sendNewsletterConfirmation(subscriberDoc.email, subscriberDoc.name);
  subscriberDoc.confirmationSent = Boolean(mailRes?.success);
  await subscriberDoc.save();
  return { mailRes };
}

module.exports = {
  processApplicationNotifications,
  processContactNotifications,
  processSubscriberNotifications,
};
