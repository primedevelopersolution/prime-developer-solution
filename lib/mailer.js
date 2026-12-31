import nodemailer from "nodemailer";
import { siteConfig } from "./siteConfig.js";

/**
 * Escapes unsafe HTML characters to prevent HTML injection in emails.
 */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Creates a Nodemailer transporter using environment variables.
 */
function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null; // SMTP not yet configured in environment
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
}

/**
 * Sends both the internal company notification email and visitor confirmation email.
 */
export async function sendEnquiryEmails({
  name,
  email,
  phone = "Not provided",
  company = "Not provided",
  service = "General Web Consultation",
  plan = "Not specified",
  message,
}) {
  const safeName = escapeHtml(name.trim());
  const safeEmail = email.trim();
  const safePhone = escapeHtml(phone.trim());
  const safeCompany = escapeHtml(company.trim());
  const safeService = escapeHtml(service.trim());
  const safePlan = escapeHtml(plan.trim() || "Not specified");
  const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br/>");
  const timestamp = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });

  const mailFrom = process.env.MAIL_FROM || `"${siteConfig.name}" <${siteConfig.email}>`;
  const companyRecipient = process.env.CONTACT_EMAIL || siteConfig.email;

  const transporter = getTransporter();

  // Email 1: Notification to Company
  const companyEmailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E2EAF3; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
      <div style="background-color: #172536; padding: 24px; text-align: left;">
        <h2 style="color: #ffffff; margin: 0; font-size: 20px;">New Project Enquiry Received</h2>
        <p style="color: #08B8F5; margin: 6px 0 0 0; font-size: 14px;">${siteConfig.name} Lead Notification</p>
      </div>
      <div style="padding: 24px; color: #465366; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #172536;">Visitor Name:</td>
            <td style="padding: 8px 0;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #172536;">Email Address:</td>
            <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #0878F9;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #172536;">Phone Number:</td>
            <td style="padding: 8px 0;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #172536;">Company Name:</td>
            <td style="padding: 8px 0;">${safeCompany}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #172536;">Service Required:</td>
            <td style="padding: 8px 0; font-weight: 600; color: #0878F9;">${safeService}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #172536;">Selected Plan:</td>
            <td style="padding: 8px 0;">${safePlan}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #172536;">Submitted At:</td>
            <td style="padding: 8px 0; font-size: 13px; color: #6B7B91;">${timestamp} (IST)</td>
          </tr>
        </table>
        <div style="background-color: #F7F9FC; border-left: 4px solid #0878F9; padding: 16px; border-radius: 4px; margin-top: 10px;">
          <h4 style="margin: 0 0 8px 0; color: #172536; font-size: 14px;">Project Description:</h4>
          <p style="margin: 0; font-size: 14px; color: #334155;">${safeMessage}</p>
        </div>
      </div>
      <div style="background-color: #F2F8FF; padding: 16px 24px; font-size: 12px; color: #6B7B91; border-top: 1px solid #E2EAF3;">
        Hit "Reply" in your email client to respond directly to ${safeName} (${safeEmail}).
      </div>
    </div>
  `;

  // Email 2: Confirmation to Visitor
  const visitorEmailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E2EAF3; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
      <div style="background-color: #172536; padding: 24px; text-align: left;">
        <h2 style="color: #ffffff; margin: 0; font-size: 20px;">Thank You for Contacting ${siteConfig.name}</h2>
        <p style="color: #08B8F5; margin: 6px 0 0 0; font-size: 14px;">Your enquiry has been received</p>
      </div>
      <div style="padding: 24px; color: #465366; line-height: 1.6;">
        <p style="margin-top: 0;">Hello ${safeName},</p>
        <p>Thank you for reaching out to <strong>${siteConfig.name}</strong> regarding your project for <strong>${safeService}</strong>.</p>
        <p>We have received your requirements and our technical team will review the details. We will get in touch with you shortly to discuss the next steps and provide tailored recommendations for your project.</p>
        <div style="background-color: #F7F9FC; border: 1px solid #E2EAF3; border-radius: 6px; padding: 16px; margin: 20px 0;">
          <h4 style="margin: 0 0 8px 0; color: #172536; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Your Submission Summary</h4>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Service:</strong> ${safeService}</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Company:</strong> ${safeCompany}</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Submitted:</strong> ${timestamp} (IST)</p>
        </div>
        <p>If you have any immediate questions or additional specifications to share, feel free to reply directly to this email or reach us by phone:</p>
        <p style="margin-bottom: 0;">
          <strong>Official Email:</strong> <a href="mailto:${siteConfig.email}" style="color: #0878F9;">${siteConfig.email}</a><br/>
          <strong>Phone:</strong> <a href="tel:${siteConfig.phone.replace(/\s+/g, "")}" style="color: #0878F9;">${siteConfig.phoneFormatted}</a><br/>
          <strong>Hours:</strong> ${siteConfig.businessHours}
        </p>
      </div>
      <div style="background-color: #F2F8FF; padding: 16px 24px; font-size: 12px; color: #6B7B91; border-top: 1px solid #E2EAF3; text-align: center;">
        © ${new Date().getFullYear()} ${siteConfig.name}. High-Performance Web Development & Technical SEO.
      </div>
    </div>
  `;

  // If no SMTP configured yet, safely simulate and log
  if (!transporter) {
    console.warn("[MAIL SERVICE] SMTP credentials not set. Simulating dual email delivery:");
    console.log(`[SIMULATED EMAIL 1] TO: ${companyRecipient} | SUBJECT: New Project Enquiry – ${safeService}`);
    console.log(`[SIMULATED EMAIL 2] TO: ${safeEmail} | SUBJECT: Thank You for Contacting ${siteConfig.name}`);
    return {
      success: true,
      simulated: true,
      message: "Enquiry recorded successfully. (Note: SMTP credentials pending in environment variables; email simulated safely.)",
    };
  }

  // Live SMTP Dispatch
  try {
    // Send Email 1 (Notification to company)
    const companyInfo = await transporter.sendMail({
      from: mailFrom,
      to: companyRecipient,
      replyTo: safeEmail,
      subject: `New Project Enquiry – ${safeService} [${safeName}]`,
      html: companyEmailHtml,
    });

    // Send Email 2 (Confirmation to visitor)
    let visitorSent = false;
    try {
      await transporter.sendMail({
        from: mailFrom,
        to: safeEmail,
        subject: `Thank You for Contacting ${siteConfig.name}`,
        html: visitorEmailHtml,
      });
      visitorSent = true;
    } catch (visitorErr) {
      console.error("[MAIL SERVICE] Visitor confirmation failed:", visitorErr.message);
    }

    return {
      success: true,
      simulated: false,
      messageId: companyInfo.messageId,
      visitorConfirmationSent: visitorSent,
    };
  } catch (error) {
    console.error("[MAIL SERVICE] Error sending email via SMTP:", error);
    throw new Error(error.message || "Failed to dispatch email via SMTP provider");
  }
}
