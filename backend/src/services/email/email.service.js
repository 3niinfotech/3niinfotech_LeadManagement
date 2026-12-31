import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';
import config from '../../config/index.js';
import { getCachedCompanyBrand } from '../../utils/companyBrand.util.js';

let transporter = null;
let etherealAccount = null;

function resolveCompanyLogoPath() {
  const candidates = [
    path.resolve(process.cwd(), 'frontend/public/assets/images/brand/logo.jpg'),
    path.resolve(process.cwd(), '../frontend/public/assets/images/brand/logo.jpg'),
    path.resolve(process.cwd(), 'backend/uploads/company/a7c7c0df-60c6-4a73-88d0-92b2fa521655/logo.jpg'),
    path.resolve(process.cwd(), 'uploads/company/a7c7c0df-60c6-4a73-88d0-92b2fa521655/logo.jpg'),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

/**
 * Initialize or return existing Nodemailer transporter
 */
async function getTransporter() {
  if (transporter) return transporter;

  const { host, port, secure, user, pass } = config.smtp || {};

  // If real SMTP host and credentials are provided, use live SMTP
  if (host && user && pass) {
    transporter = nodemailer.createTransport({
      host,
      port: Number(port) || 587,
      secure: Boolean(secure),
      auth: {
        user,
        pass,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });
    console.log(`[emailService] Live SMTP transporter initialized for host ${host}:${port}`);
    return transporter;
  }

  // Fallback: in development or when unconfigured, use Ethereal test transporter
  try {
    if (!etherealAccount) {
      etherealAccount = await nodemailer.createTestAccount();
      console.log(`[emailService] Created Ethereal test account: ${etherealAccount.user}`);
    }

    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: etherealAccount.user,
        pass: etherealAccount.pass,
      },
    });
    return transporter;
  } catch (err) {
    console.warn(`[emailService] Ethereal fallback failed (${err.message}), using console logger transport`);
    transporter = {
      sendMail: async (mailOptions) => {
        console.log('[emailService:MOCK_SEND]', {
          to: mailOptions.to,
          subject: mailOptions.subject,
          from: mailOptions.from,
        });
        return { messageId: `mock-${Date.now()}` };
      },
    };
    return transporter;
  }
}

function normalizeOverrideEmails(raw) {
  if (!raw) return null;
  const list = String(raw)
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));
  return list.length ? [...new Set(list)].join(', ') : null;
}

let dynamicOverrideEmail = normalizeOverrideEmails(process.env.EMAIL_OVERRIDE_TO || 'kachhadiyadarshil2@gmail.com');
let overrideEnabled = process.env.EMAIL_OVERRIDE_ENABLED !== 'false';

export function setOverrideEmailConfig({ email, enabled }) {
  if (email !== undefined) {
    const trimmed = email ? String(email).trim() : '';
    if (!trimmed) {
      dynamicOverrideEmail = null;
    } else {
      const normalized = normalizeOverrideEmails(trimmed);
      if (!normalized) {
        throw new Error('Please enter one or more valid email addresses (comma-separated)');
      }
      dynamicOverrideEmail = normalized;
    }
  }
  if (enabled !== undefined) overrideEnabled = Boolean(enabled);
}

export function getOverrideEmailConfig() {
  return {
    overrideEmail: dynamicOverrideEmail,
    enabled: Boolean(overrideEnabled && dynamicOverrideEmail),
  };
}

/**
 * Returns current SMTP configuration status
 */
export function getSmtpStatus() {
  const brand = getCachedCompanyBrand();
  const { host, port, secure, user, fromName, fromEmail } = config.smtp || {};
  const isConfigured = Boolean(host && user);
  const override = getOverrideEmailConfig();

  return {
    configured: isConfigured,
    mode: isConfigured ? 'LIVE_SMTP' : 'DEVELOPMENT_PREVIEW',
    host: host || 'smtp.ethereal.email (mock)',
    port: port || 587,
    secure: Boolean(secure),
    fromName: fromName || brand.name || '3ni Infotech',
    fromEmail: fromEmail || brand.email || 'info@3niinfotech.com',
    username: user ? `${user.slice(0, 3)}***@${user.split('@')[1] || ''}` : 'dev-preview',
    override,
  };
}

/**
 * Core safe send function: never throws uncaught errors that disrupt business operations
 */
export async function safeSendEmail({
  to,
  subject,
  html,
  text = null,
  attachments = [],
}) {
  if (!to) {
    console.warn('[emailService] No recipient email specified');
    return { success: false, error: 'Recipient email required' };
  }

  try {
    const brand = getCachedCompanyBrand();
    const client = await getTransporter();
    const defaultFromName = brand.name || '3ni Infotech';
    const defaultFromEmail = brand.email || config.smtp?.user || 'info@3niinfotech.com';
    const fromAddress = `"${config.smtp?.fromName || defaultFromName}" <${config.smtp?.fromEmail || defaultFromEmail}>`;

    const override = getOverrideEmailConfig();
    const overrideList = override.overrideEmail
      ? override.overrideEmail.split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)
      : [];
    const recipientNorm = String(to).trim().toLowerCase();
    const isOverridden = override.enabled && overrideList.length > 0 && !(overrideList.length === 1 && overrideList[0] === recipientNorm);

    const targetRecipient = isOverridden ? override.overrideEmail : to;
    const finalSubject = isOverridden ? `[TEST for ${to}] ${subject}` : subject;

    let finalHtml = html;
    if (isOverridden) {
      const banner = `
        <div style="background-color: #fef3c7; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 16px; margin: 16px auto; max-width: 600px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; color: #92400e; box-sizing: border-box;">
          <div style="font-weight: 800; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: #b45309; margin-bottom: 4px;">
            ⚡ CRM TEST ROUTING ACTIVE
          </div>
          <div style="color: #451a03; line-height: 1.4;">
            Intended Recipient: <strong style="color: #78350f;">${to}</strong>
          </div>
          <div style="font-size: 11px; color: #a16207; margin-top: 4px;">
            This email was redirected to your test address (<code>${override.overrideEmail}</code>) so you can review emails in your inbox.
          </div>
        </div>
      `;
      if (finalHtml.includes('<body')) {
        finalHtml = finalHtml.replace(/<body[^>]*>/i, (m) => `${m}\n${banner}`);
      } else {
        finalHtml = `${banner}\n${finalHtml}`;
      }
    }

    const mailAttachments = [...(attachments || [])];
    if (finalHtml && finalHtml.includes('cid:company-logo') && !mailAttachments.some((a) => a.cid === 'company-logo@3niinfotech.com')) {
      const logoPath = resolveCompanyLogoPath();
      if (logoPath) {
        mailAttachments.push({
          filename: 'logo.jpg',
          path: logoPath,
          cid: 'company-logo@3niinfotech.com',
          contentDisposition: 'inline',
        });
      }
    }

    const mailOptions = {
      from: fromAddress,
      to: targetRecipient,
      subject: finalSubject,
      html: finalHtml,
      text: text || finalHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
      attachments: mailAttachments,
    };

    const info = await client.sendMail(mailOptions);
    const previewUrl = nodemailer.getTestMessageUrl ? nodemailer.getTestMessageUrl(info) : null;

    console.log(`[emailService] Email sent successfully to "${targetRecipient}" (Original: "${to}") [MsgID: ${info.messageId}]`);
    if (previewUrl) {
      console.log(`[emailService] Preview Email at: ${previewUrl}`);
    }

    return {
      success: true,
      messageId: info.messageId,
      previewUrl,
      isOverridden,
      routedTo: targetRecipient,
    };
  } catch (err) {
    console.error(`[emailService] Failed to send email to "${to}":`, err.message);
    return {
      success: false,
      error: err.message,
    };
  }
}

/**
 * Send test email for verification
 */
export async function sendTestEmail({ to }) {
  const targetEmail = to || config.smtp?.fromEmail || 'test@3ni.io';
  const { buildWelcomeEmail } = await import('./emailTemplates.js');

  const { subject, html } = buildWelcomeEmail({
    name: '3NI System Administrator',
    email: targetEmail,
    roleName: 'System Administrator',
  });

  return safeSendEmail({
    to: targetEmail,
    subject: `[TEST] ${subject}`,
    html,
  });
}

export default {
  safeSendEmail,
  sendTestEmail,
  getSmtpStatus,
  getOverrideEmailConfig,
  setOverrideEmailConfig,
};
