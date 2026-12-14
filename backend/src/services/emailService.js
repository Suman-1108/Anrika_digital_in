const nodemailer = require("nodemailer");

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getMailConfig() {
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
  const fromName = (process.env.SMTP_FROM_NAME || "ANRIKA DIGITAL INNOVATION").trim();
  const fromEmail = (process.env.SMTP_FROM_EMAIL || user).trim();
  const notificationEmail = (process.env.NOTIFICATION_EMAIL || user).trim();
  const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const port = parseInt(process.env.SMTP_PORT || "465", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  return { user, pass, fromName, fromEmail, notificationEmail, host, port, secure };
}

function createTransporter() {
  const config = getMailConfig();
  if (!config.user || !config.pass) {
    return null;
  }
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

async function sendContactEmails(inquiry) {
  const config = getMailConfig();
  const transporter = createTransporter();

  if (!transporter || !config.user || !config.pass) {
    return { success: false, skipped: true, error: "SMTP credentials are not configured." };
  }

  try {
    const safeName = escapeHtml(inquiry.name);
    const safeEmail = escapeHtml(inquiry.email);
    const safePhone = escapeHtml(inquiry.phone || "Not provided");
    const safeCompany = escapeHtml(inquiry.company || "Independent / Not provided");
    const safeService = escapeHtml(inquiry.service);
    const safeDesc = escapeHtml(inquiry.description);
    const safeCode = escapeHtml(inquiry.inquiryCode);

    const adminPromise = transporter.sendMail({
      from: `"${config.fromName}" <${config.fromEmail}>`,
      to: config.notificationEmail,
      replyTo: inquiry.email,
      subject: `[New Atelier Inquiry] ${inquiry.name} — ${inquiry.service} (${inquiry.inquiryCode})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #722F37; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; padding: 24px; text-align: center;">
            <h1 style="color: #E8DCC6; margin: 0; font-size: 20px; letter-spacing: 2px;">ANRIKA DIGITAL INNOVATION</h1>
            <p style="color: #F5EBDD; margin: 6px 0 0; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase;">New Commission Inquiry</p>
          </div>
          <div style="padding: 28px; color: #342A29;">
            <p style="font-size: 15px;">You have received a new inquiry (Reference: <strong>${safeCode}</strong>):</p>
            <table style="width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #722F37; font-weight: bold; width: 35%;">Client Name:</td><td>${safeName}</td></tr>
              <tr><td style="padding: 8px 0; color: #722F37; font-weight: bold;">Email:</td><td>${safeEmail}</td></tr>
              <tr><td style="padding: 8px 0; color: #722F37; font-weight: bold;">Phone / WhatsApp:</td><td>${safePhone}</td></tr>
              <tr><td style="padding: 8px 0; color: #722F37; font-weight: bold;">Company:</td><td>${safeCompany}</td></tr>
              <tr><td style="padding: 8px 0; color: #722F37; font-weight: bold;">Discipline:</td><td><strong>${safeService}</strong></td></tr>
            </table>
            <div style="background: #F5EBDD; border-left: 4px solid #722F37; padding: 14px; border-radius: 4px;">
              <strong style="color: #722F37; font-size: 12px; text-transform: uppercase;">Project Vision & Brief:</strong>
              <p style="margin: 8px 0 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeDesc}</p>
            </div>
          </div>
        </div>
      `,
    });

    const clientPromise = transporter.sendMail({
      from: `"${config.fromName}" <${config.fromEmail}>`,
      to: inquiry.email,
      subject: `Thank you for contacting ANRIKA DIGITAL INNOVATION (${inquiry.inquiryCode})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #E8DCC6; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; padding: 28px; text-align: center;">
            <h1 style="color: #E8DCC6; margin: 0; font-size: 20px; letter-spacing: 2px;">ANRIKA DIGITAL INNOVATION</h1>
            <p style="color: #F5EBDD; margin: 6px 0 0; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase;">Digital Creative Studio • Est. 2026</p>
          </div>
          <div style="padding: 28px; color: #342A29; line-height: 1.7;">
            <p style="font-size: 16px;">Dear <strong>${safeName}</strong>,</p>
            <p style="font-size: 14px;">Thank you for reaching out regarding <strong>${safeService}</strong>. Your inquiry (Reference: <strong>${safeCode}</strong>) has been received by our creative directors, and we will respond within 24 business hours.</p>
            <div style="margin: 22px 0; text-align: center;">
              <a href="https://wa.me/917845985551" style="background: #25D366; color: #ffffff; padding: 11px 22px; text-decoration: none; border-radius: 999px; font-weight: bold; font-size: 13px; display: inline-block;">Direct WhatsApp Desk (+91 78459 85551)</a>
            </div>
            <p style="font-size: 12px; color: #342A29; opacity: 0.75;">Support: support@anrika.co.in</p>
          </div>
        </div>
      `,
    });

    await Promise.all([adminPromise, clientPromise]);
    return { success: true };
  } catch (err) {
    console.error("[EmailService] Failed sending contact emails:", err.message);
    return { success: false, error: err.message };
  }
}

async function sendApplicationEmails(appData, fileBuffer = null) {
  const config = getMailConfig();
  const transporter = createTransporter();

  if (!transporter || !config.user || !config.pass) {
    return { success: false, skipped: true, error: "SMTP credentials are not configured." };
  }

  try {
    const attachments = [];
    if (fileBuffer && appData.resumeName) {
      attachments.push({ filename: appData.resumeName, content: fileBuffer });
    }

    const adminPromise = transporter.sendMail({
      from: `"${config.fromName} Careers" <${config.fromEmail}>`,
      to: config.notificationEmail,
      replyTo: appData.email,
      subject: `[Careers Application] ${appData.fullName} — ${appData.jobTitle} (${appData.applicationCode})`,
      attachments,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #722F37; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; padding: 24px; text-align: center;">
            <h1 style="color: #E8DCC6; margin: 0; font-size: 20px;">ANRIKA RECRUITMENT DOSSIER</h1>
          </div>
          <div style="padding: 26px; color: #342A29; font-size: 14px;">
            <p>New application received (<strong>${escapeHtml(appData.applicationCode)}</strong>):</p>
            <p><strong>Candidate:</strong> ${escapeHtml(appData.fullName)}<br/>
            <strong>Email:</strong> ${escapeHtml(appData.email)}<br/>
            <strong>Mobile:</strong> ${escapeHtml(appData.phone || "N/A")}<br/>
            <strong>Current Location:</strong> ${escapeHtml(appData.currentLocation || "N/A")}<br/>
            <strong>Role:</strong> ${escapeHtml(appData.jobTitle)}<br/>
            <strong>Preferred Work Mode:</strong> ${escapeHtml(appData.preferredWorkMode || "Remote")}<br/>
            <strong>Experience Level:</strong> ${escapeHtml(appData.experience || "N/A")}<br/>
            <strong>Education:</strong> ${escapeHtml(appData.education || "N/A")}<br/>
            <strong>Technical Skills:</strong> ${escapeHtml(appData.technicalSkills || "N/A")}<br/>
            <strong>LinkedIn:</strong> ${escapeHtml(appData.linkedinUrl || "N/A")}<br/>
            <strong>Portfolio:</strong> ${escapeHtml(appData.portfolio || "N/A")}<br/>
            <strong>Resume:</strong> ${escapeHtml(appData.resumeName || "Not attached")}</p>
            ${
              appData.coverNote
                ? `<div style="background:#F5EBDD;padding:12px;border-left:4px solid #722F37;">${escapeHtml(appData.coverNote)}</div>`
                : ""
            }
          </div>
        </div>
      `,
    });

    const candidatePromise = transporter.sendMail({
      from: `"${config.fromName} Careers" <${config.fromEmail}>`,
      to: appData.email,
      subject: `Application Received: ${appData.jobTitle} — ANRIKA DIGITAL INNOVATION`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E8DCC6; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; padding: 24px; text-align: center;">
            <h1 style="color: #E8DCC6; margin: 0; font-size: 20px;">ANRIKA DIGITAL INNOVATION</h1>
          </div>
          <div style="padding: 26px; color: #342A29; font-size: 14px; line-height: 1.6;">
            <p>Dear <strong>${escapeHtml(appData.fullName)}</strong>,</p>
            <p>Thank you for applying for <strong>${escapeHtml(appData.jobTitle)}</strong> (Reference: <strong>${escapeHtml(appData.applicationCode)}</strong>). Our studio directors review every portfolio personally and will reach out if your craft aligns with our open roles.</p>
            <p style="font-size: 12px; opacity: 0.75;">Support desk: support@anrika.co.in</p>
          </div>
        </div>
      `,
    });

    await Promise.all([adminPromise, candidatePromise]);
    return { success: true };
  } catch (err) {
    console.error("[EmailService] Failed sending application emails:", err.message);
    return { success: false, error: err.message };
  }
}

async function sendNewsletterConfirmation(email, name = "") {
  const config = getMailConfig();
  const transporter = createTransporter();

  if (!transporter || !config.user || !config.pass) {
    return { success: false, skipped: true, error: "SMTP credentials are not configured." };
  }

  try {
    await transporter.sendMail({
      from: `"${config.fromName}" <${config.fromEmail}>`,
      to: email,
      subject: "Welcome to ANRIKA DIGITAL INNOVATION Dispatch",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #E8DCC6; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; padding: 22px; text-align: center; color: #E8DCC6;">
            <h2 style="margin: 0; letter-spacing: 2px;">ANRIKA DIGITAL INNOVATION</h2>
          </div>
          <div style="padding: 24px; color: #342A29; font-size: 14px; line-height: 1.6;">
            <p>${name ? `Hello ${escapeHtml(name)},` : "Hello,"}</p>
            <p>You are subscribed to the ANRIKA editorial & studio dispatch for insights on web engineering, performance marketing, and commercial cinema.</p>
          </div>
        </div>
      `,
    });
    return { success: true };
  } catch (err) {
    console.error("[EmailService] Newsletter confirmation failed:", err.message);
    return { success: false, error: err.message };
  }
}

module.exports = {
  sendContactEmails,
  sendApplicationEmails,
  sendNewsletterConfirmation,
};
