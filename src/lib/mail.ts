import nodemailer from "nodemailer";

/**
 * Reads mail credentials strictly from environment variables.
 * No sensitive passwords or usernames are hardcoded in the codebase.
 */
function getMailConfig() {
  const user = process.env.SMTP_USER || "";
  const pass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
  const fromName = process.env.SMTP_FROM_NAME || "ANRIKA DIGITAL INNOVATION";
  const notificationEmail = process.env.NOTIFICATION_EMAIL || user;
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = parseInt(process.env.SMTP_PORT || "465", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  return { user, pass, fromName, notificationEmail, host, port, secure };
}

/**
 * Dynamically creates a nodemailer transporter instance when credentials are present.
 */
export function getTransporter() {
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

/**
 * Singleton transporter export maintained for backward compatibility.
 */
export const transporter = {
  sendMail: async (options: any) => {
    const t = getTransporter();
    if (!t) {
      console.warn("[Mail] SMTP_USER / SMTP_PASS not set in environment. sendMail skipped.");
      return null;
    }
    return t.sendMail(options);
  },
};

/**
 * Send inquiry notification to admin + confirmation to client
 */
export async function sendContactEmails(inquiry: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  description: string;
  inquiryCode: string;
}) {
  const config = getMailConfig();
  const mailTransporter = getTransporter();

  if (!mailTransporter || !config.user || !config.pass) {
    console.warn("[Mail] SMTP credentials (SMTP_USER / SMTP_PASS) not configured in environment variables. Email notification skipped.");
    return { success: false, skipped: true, error: "SMTP credentials not configured in environment." };
  }

  try {
    // 1. Send notification to Atelier Admin
    const adminMailPromise = mailTransporter.sendMail({
      from: `"${config.fromName}" <${config.user}>`,
      to: config.notificationEmail,
      replyTo: inquiry.email,
      subject: `[New Atelier Inquiry] ${inquiry.name} — ${inquiry.service} (${inquiry.inquiryCode})`,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #722F37; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; color: #F5EBDD; padding: 24px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 22px; letter-spacing: 0.1em; font-weight: 700; text-transform: uppercase;">ANRIKA</h1>
            <p style="margin: 4px 0 0; font-size: 11px; letter-spacing: 0.2em; opacity: 0.85;">DIGITAL INNOVATION • ATELIER INQUIRY</p>
          </div>

          <div style="padding: 30px; color: #342A29;">
            <div style="display: inline-block; background: #F5EBDD; color: #722F37; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: bold; margin-bottom: 20px;">
              REF: ${inquiry.inquiryCode}
            </div>

            <h2 style="font-size: 18px; margin: 0 0 16px; color: #722F37;">New Client Commission Received</h2>

            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37; width: 140px;">Client Name:</td>
                <td style="padding: 10px 0; color: #342A29;">${inquiry.name}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Email Address:</td>
                <td style="padding: 10px 0;"><a href="mailto:${inquiry.email}" style="color: #722F37; text-decoration: underline;">${inquiry.email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Phone:</td>
                <td style="padding: 10px 0; color: #342A29;">${inquiry.phone || "Not specified"}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Company / Brand:</td>
                <td style="padding: 10px 0; color: #342A29;">${inquiry.company || "Independent"}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Requested Discipline:</td>
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">${inquiry.service}</td>
              </tr>
            </table>

            <div style="background: #F9F6F0; border-left: 4px solid #722F37; padding: 16px; border-radius: 4px; margin-bottom: 24px;">
              <div style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #722F37; margin-bottom: 6px;">Project Vision & Scope:</div>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #342A29; white-space: pre-wrap;">${inquiry.description}</p>
            </div>

            <p style="font-size: 12px; color: #888; margin: 0;">
              Submitted on ${new Date().toLocaleString()} via anrikadigital.com
            </p>
          </div>

          <div style="background: #F5EBDD; padding: 16px; text-align: center; font-size: 11px; color: #722F37;">
            ANRIKA DIGITAL INNOVATION • LUXURY DIGITAL ATELIER
          </div>
        </div>
      `,
    });

    // 2. Send luxury confirmation to client
    const clientMailPromise = mailTransporter.sendMail({
      from: `"${config.fromName}" <${config.user}>`,
      to: inquiry.email,
      subject: `Thank you for reaching out to ANRIKA DIGITAL INNOVATION (${inquiry.inquiryCode})`,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #722F37; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; color: #F5EBDD; padding: 28px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; letter-spacing: 0.12em; font-weight: 700; text-transform: uppercase;">ANRIKA</h1>
            <p style="margin: 6px 0 0; font-size: 11px; letter-spacing: 0.25em; opacity: 0.85;">DIGITAL INNOVATION • EST. 2026</p>
          </div>

          <div style="padding: 32px 30px; color: #342A29; line-height: 1.6;">
            <p style="font-size: 16px; margin: 0 0 16px;">Dear <strong>${inquiry.name}</strong>,</p>

            <p style="font-size: 14px; color: #444; margin: 0 0 20px;">
              Thank you for initiating a consultation with <strong>ANRIKA DIGITAL INNOVATION</strong>. Your project dossier has been received and routed directly to our creative directors.
            </p>

            <div style="background: #F9F6F0; border: 1px solid #722F37; padding: 16px 20px; border-radius: 8px; margin-bottom: 24px; text-align: center;">
              <span style="font-size: 11px; text-transform: uppercase; color: #722F37; font-weight: bold; letter-spacing: 0.1em; display: block; margin-bottom: 4px;">Inquiry Reference Code</span>
              <strong style="font-size: 18px; color: #722F37; font-family: monospace;">${inquiry.inquiryCode}</strong>
            </div>

            <h3 style="font-size: 14px; color: #722F37; margin: 0 0 10px; text-transform: uppercase; letter-spacing: 0.05em;">What Happens Next</h3>
            <ul style="font-size: 13px; color: #555; padding-left: 20px; margin: 0 0 24px;">
              <li style="margin-bottom: 8px;">Our technical architects will review your scope requirements for <strong>${inquiry.service}</strong>.</li>
              <li style="margin-bottom: 8px;">You will receive a personalized response and scheduling invitation within 24 business hours.</li>
            </ul>

            <p style="font-size: 13px; color: #666; margin: 0;">
              Warm regards,<br />
              <strong style="color: #722F37;">Atelier Leadership Team</strong><br />
              ANRIKA DIGITAL INNOVATION<br />
              <a href="mailto:contact@anrikadigital.com" style="color: #722F37; text-decoration: none;">contact@anrikadigital.com</a>
            </p>
          </div>

          <div style="background: #F5EBDD; padding: 14px; text-align: center; font-size: 10px; color: #722F37;">
            © 2026 ANRIKA DIGITAL INNOVATION. All rights reserved.
          </div>
        </div>
      `,
    });

    await Promise.allSettled([adminMailPromise, clientMailPromise]);
    return true;
  } catch (error) {
    console.error("Error sending contact emails via SMTP:", error);
    return false;
  }
}

/**
 * Send candidate application notification to admin + confirmation to candidate
 */
export async function sendApplicationEmails(application: {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  jobTitle: string;
  portfolio: string;
  experience?: string;
  coverNote?: string;
  resumeUrl?: string;
  resumeName?: string;
  resumeFilePath?: string;
}) {
  const config = getMailConfig();
  const mailTransporter = getTransporter();

  if (!mailTransporter || !config.user || !config.pass) {
    console.warn("[Mail] SMTP credentials (SMTP_USER / SMTP_PASS) not configured in environment variables. Email notification skipped.");
    return { success: false, skipped: true, error: "SMTP credentials not configured in environment." };
  }

  try {
    // 1. Notify Atelier recruiter
    const attachments = application.resumeFilePath
      ? [
          {
            filename: application.resumeName || "resume.pdf",
            path: application.resumeFilePath,
          },
        ]
      : [];

    const recruiterMailPromise = mailTransporter.sendMail({
      from: `"${config.fromName}" <${config.user}>`,
      to: config.notificationEmail,
      replyTo: application.email,
      subject: `[New Candidate Dossier] ${application.fullName} — ${application.jobTitle} (${application.id})`,
      attachments,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #722F37; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; color: #F5EBDD; padding: 24px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 22px; letter-spacing: 0.1em; font-weight: 700; text-transform: uppercase;">ANRIKA</h1>
            <p style="margin: 4px 0 0; font-size: 11px; letter-spacing: 0.2em; opacity: 0.85;">TALENT OPERATIONS • NEW CANDIDATE</p>
          </div>

          <div style="padding: 30px; color: #342A29;">
            <div style="display: inline-block; background: #F5EBDD; color: #722F37; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: bold; margin-bottom: 20px;">
              DOSSIER: ${application.id}
            </div>

            <h2 style="font-size: 18px; margin: 0 0 16px; color: #722F37;">New Application for ${application.jobTitle}</h2>

            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37; width: 140px;">Candidate:</td>
                <td style="padding: 10px 0; color: #342A29;">${application.fullName}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Email:</td>
                <td style="padding: 10px 0;"><a href="mailto:${application.email}" style="color: #722F37; text-decoration: underline;">${application.email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Phone:</td>
                <td style="padding: 10px 0; color: #342A29;">${application.phone || "Not provided"}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Experience:</td>
                <td style="padding: 10px 0; color: #342A29;">${application.experience || "Not specified"}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Portfolio / GitHub:</td>
                <td style="padding: 10px 0;"><a href="${application.portfolio}" target="_blank" style="color: #722F37; font-weight: bold; text-decoration: underline;">${application.portfolio}</a></td>
              </tr>
              ${application.resumeUrl ? `
                <tr style="border-bottom: 1px solid #eee;">
                  <td style="padding: 10px 0; font-weight: bold; color: #722F37;">Resume File:</td>
                  <td style="padding: 10px 0;">
                    <a href="${application.resumeUrl}" target="_blank" style="display: inline-block; background: #722F37; color: #ffffff; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: bold; text-decoration: none;">
                      📎 Download Resume (${application.resumeName || "Attachment"})
                    </a>
                  </td>
                </tr>
              ` : ""}
            </table>

            ${application.coverNote ? `
              <div style="background: #F9F6F0; border-left: 4px solid #722F37; padding: 16px; border-radius: 4px; margin-bottom: 24px;">
                <div style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #722F37; margin-bottom: 6px;">Candidate Introduction:</div>
                <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #342A29; white-space: pre-wrap;">${application.coverNote}</p>
              </div>
            ` : ""}

            <p style="font-size: 12px; color: #888; margin: 0;">
              Received on ${new Date().toLocaleString()} via anrikadigital.com/careers
            </p>
          </div>
        </div>
      `,
    });

    // 2. Candidate acknowledgment email
    const candidateMailPromise = mailTransporter.sendMail({
      from: `"${config.fromName}" <${config.user}>`,
      to: application.email,
      subject: `Application Dossier Received — ${application.jobTitle} (${application.id})`,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #722F37; border-radius: 12px; overflow: hidden;">
          <div style="background: #722F37; color: #F5EBDD; padding: 28px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; letter-spacing: 0.12em; font-weight: 700; text-transform: uppercase;">ANRIKA</h1>
            <p style="margin: 6px 0 0; font-size: 11px; letter-spacing: 0.25em; opacity: 0.85;">CAREERS & TALENT ATELIER</p>
          </div>

          <div style="padding: 32px 30px; color: #342A29; line-height: 1.6;">
            <p style="font-size: 16px; margin: 0 0 16px;">Dear <strong>${application.fullName}</strong>,</p>

            <p style="font-size: 14px; color: #444; margin: 0 0 20px;">
              Thank you for applying for the <strong>${application.jobTitle}</strong> position at <strong>ANRIKA DIGITAL INNOVATION</strong>. We have securely received your dossier and portfolio submission.
            </p>

            <div style="background: #F9F6F0; border: 1px solid #722F37; padding: 16px 20px; border-radius: 8px; margin-bottom: 24px; text-align: center;">
              <span style="font-size: 11px; text-transform: uppercase; color: #722F37; font-weight: bold; letter-spacing: 0.1em; display: block; margin-bottom: 4px;">Candidate Tracking ID</span>
              <strong style="font-size: 18px; color: #722F37; font-family: monospace;">${application.id}</strong>
            </div>

            <p style="font-size: 13px; color: #555; margin: 0 0 20px;">
              Our leadership team reviews every portfolio personally. If your creative or engineering work aligns with our upcoming atelier projects, we will reach out to schedule an introductory conversation.
            </p>

            <p style="font-size: 13px; color: #666; margin: 0;">
              With appreciation,<br />
              <strong style="color: #722F37;">Talent Acquisition Team</strong><br />
              ANRIKA DIGITAL INNOVATION<br />
              <a href="mailto:careers@anrikadigital.com" style="color: #722F37; text-decoration: none;">careers@anrikadigital.com</a>
            </p>
          </div>
        </div>
      `,
    });

    await Promise.allSettled([recruiterMailPromise, candidateMailPromise]);
    return true;
  } catch (error) {
    console.error("Error sending application emails via SMTP:", error);
    return false;
  }
}
