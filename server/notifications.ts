import nodemailer from 'nodemailer';

export interface AppointmentNotificationPayload {
  reference: string;
  patient_name: string;
  phone: string;
  email: string | null;
  service: string;
  preferred_date: string;
  preferred_time: string | null;
  clinic_location: string;
  message: string | null;
  source: 'appointment_modal' | 'contact_form';
  created_at: string;
}

export interface NotificationChannelResult {
  status: 'sent' | 'not_configured' | 'failed';
  provider?: string;
}

export interface OwnerNotificationSummary {
  email: NotificationChannelResult;
  whatsapp: NotificationChannelResult;
  webhook?: NotificationChannelResult;
}

const DEFAULT_OWNER_EMAIL = 'rajmunnihealthcare@gmail.com';
const DEFAULT_OWNER_WHATSAPP = '918927015850';
const DEFAULT_GURGAON_WHATSAPP = '919444303332';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isPlaceholder(val: string | undefined): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  if (!trimmed) return true;
  if (trimmed.includes('YOUR_') || trimmed.includes('123456789')) return true;
  return false;
}

function isSmtpConfigured(): boolean {
  return !isPlaceholder(process.env.SMTP_USER) && !isPlaceholder(process.env.SMTP_PASS);
}

function isResendConfigured(): boolean {
  return !isPlaceholder(process.env.RESEND_API_KEY);
}

function isCallMeBotConfigured(): boolean {
  return !isPlaceholder(process.env.CALLMEBOT_API_KEY);
}

function isWebhookConfigured(): boolean {
  return !isPlaceholder(process.env.APPOINTMENT_WEBHOOK_URL);
}

export function isEmailNotificationConfigured(): boolean {
  return isResendConfigured() || isSmtpConfigured();
}

export function isWhatsAppNotificationConfigured(): boolean {
  const hasMetaCloud =
    !isPlaceholder(process.env.WHATSAPP_ACCESS_TOKEN) &&
    !isPlaceholder(process.env.WHATSAPP_PHONE_NUMBER_ID);

  const hasTwilio =
    !isPlaceholder(process.env.TWILIO_ACCOUNT_SID) &&
    !isPlaceholder(process.env.TWILIO_AUTH_TOKEN) &&
    !isPlaceholder(process.env.TWILIO_WHATSAPP_FROM);

  return hasMetaCloud || hasTwilio || isCallMeBotConfigured() || isWebhookConfigured();
}

function getOwnerEmailRecipient(): string {
  const configured = process.env.CLINIC_OWNER_EMAIL?.trim();
  if (configured && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configured)) {
    return configured;
  }
  return DEFAULT_OWNER_EMAIL;
}

function normalizeWhatsAppDigits(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return fallback;
}

function getOwnerWhatsAppRecipient(clinicLocation: string): string {
  if (clinicLocation.includes('Chamber III') || clinicLocation.toLowerCase().includes('gurgaon')) {
    const gurgaonRaw = process.env.CLINIC_GURGAON_WHATSAPP?.trim();
    if (gurgaonRaw) {
      return normalizeWhatsAppDigits(gurgaonRaw, DEFAULT_GURGAON_WHATSAPP);
    }
  }
  return normalizeWhatsAppDigits(process.env.CLINIC_OWNER_WHATSAPP?.trim(), DEFAULT_OWNER_WHATSAPP);
}

function formatPlainTextAppointmentSummary(appt: AppointmentNotificationPayload): string {
  const lines = [
    'New Appointment Request — Rajmunni Healthcare',
    `Reference: ${appt.reference}`,
    `Patient: ${appt.patient_name}`,
    `Phone: ${appt.phone}`,
    appt.email ? `Email: ${appt.email}` : null,
    `Service: ${appt.service}`,
    `Location: ${appt.clinic_location}`,
    `Preferred Date: ${appt.preferred_date}`,
    appt.preferred_time ? `Preferred Time: ${appt.preferred_time}` : null,
    appt.message ? `Notes: ${appt.message}` : null,
    `Source: ${appt.source === 'contact_form' ? 'Contact Form' : 'Booking Modal'}`
  ].filter(Boolean);

  return lines.join('\n');
}

function buildAppointmentEmailHtml(appt: AppointmentNotificationPayload): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #d1fae5; border-radius: 16px; overflow: hidden; background: #ffffff;">
      <div style="background: #145C43; color: #ffffff; padding: 20px 24px;">
        <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #a7f3d0; font-weight: 700;">Rajmunni Healthcare</div>
        <h2 style="margin: 6px 0 0; font-size: 20px;">New Patient Appointment Request</h2>
      </div>
      <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
        <div style="background: #E7F6EF; border: 1px solid #a7f3d0; border-radius: 12px; padding: 12px 16px; margin-bottom: 20px;">
          <span style="font-size: 11px; text-transform: uppercase; color: #145C43; font-weight: 700; display: block;">Reference Number</span>
          <strong style="font-size: 18px; font-family: monospace; color: #064E3B;">${escapeHtml(appt.reference)}</strong>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #64748b; width: 150px;">Patient Name</td><td style="padding: 8px 0; font-weight: 700;">${escapeHtml(appt.patient_name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Phone Number</td><td style="padding: 8px 0; font-weight: 700;">${escapeHtml(appt.phone)}</td></tr>
          ${appt.email ? `<tr><td style="padding: 8px 0; color: #64748b;">Patient Email</td><td style="padding: 8px 0;">${escapeHtml(appt.email)}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #64748b;">Service Requested</td><td style="padding: 8px 0; font-weight: 600; color: #173B63;">${escapeHtml(appt.service)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Clinic / Chamber</td><td style="padding: 8px 0;">${escapeHtml(appt.clinic_location)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Preferred Date</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(appt.preferred_date)}</td></tr>
          ${appt.preferred_time ? `<tr><td style="padding: 8px 0; color: #64748b;">Preferred Time</td><td style="padding: 8px 0;">${escapeHtml(appt.preferred_time)}</td></tr>` : ''}
          ${appt.message ? `<tr><td style="padding: 8px 0; color: #64748b; vertical-align: top;">Symptoms / Note</td><td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(appt.message)}</td></tr>` : ''}
        </table>
      </div>
      <div style="background: #f8fafc; padding: 14px 24px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
        Submitted via ${appt.source === 'contact_form' ? 'Contact Enquiry Form' : 'Appointment Booking Modal'} &bull; ${escapeHtml(appt.created_at)}
      </div>
    </div>
  `;
}

async function sendViaResend(
  appt: AppointmentNotificationPayload,
  toEmail: string,
  subject: string,
  htmlBody: string
): Promise<NotificationChannelResult> {
  const apiKey = process.env.RESEND_API_KEY!.trim();
  const fromEmail =
    process.env.EMAIL_FROM?.trim() || 'Rajmunni Healthcare <onboarding@resend.dev>';

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        ...(appt.email ? { reply_to: appt.email } : {}),
        subject,
        html: htmlBody,
        text: formatPlainTextAppointmentSummary(appt)
      }),
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      console.error(`[Notifications] Resend email failed with HTTP ${response.status}`);
      return { status: 'failed', provider: 'resend' };
    }

    return { status: 'sent', provider: 'resend' };
  } catch (err: any) {
    console.error('[Notifications] Resend email error:', err?.message || 'Unknown error');
    return { status: 'failed', provider: 'resend' };
  }
}

async function sendViaSmtp(
  appt: AppointmentNotificationPayload,
  toEmail: string,
  subject: string,
  htmlBody: string
): Promise<NotificationChannelResult> {
  const smtpUser = process.env.SMTP_USER!.trim();
  const smtpPass = process.env.SMTP_PASS!.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = parseInt(process.env.SMTP_PORT?.trim() || '465', 10);
  const secure = Number.isFinite(smtpPort) ? smtpPort === 465 : true;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 465,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000
    });

    await transporter.sendMail({
      from: `Rajmunni Healthcare <${smtpUser}>`,
      to: toEmail,
      ...(appt.email ? { replyTo: appt.email } : {}),
      subject,
      text: formatPlainTextAppointmentSummary(appt),
      html: htmlBody
    });

    return { status: 'sent', provider: 'smtp' };
  } catch (err: any) {
    console.error('[Notifications] SMTP email error:', err?.message || 'Unknown error');
    return { status: 'failed', provider: 'smtp' };
  }
}

async function sendOwnerEmailNotification(
  appt: AppointmentNotificationPayload
): Promise<NotificationChannelResult> {
  if (!isEmailNotificationConfigured()) {
    return { status: 'not_configured' };
  }

  const toEmail = getOwnerEmailRecipient();
  const subject = sanitizeHeaderLine(
    `New Appointment (${appt.reference}) — ${appt.patient_name} · ${appt.service}`
  ).slice(0, 180);
  const htmlBody = buildAppointmentEmailHtml(appt);

  if (isResendConfigured()) {
    const resendResult = await sendViaResend(appt, toEmail, subject, htmlBody);
    if (resendResult.status === 'sent' || !isSmtpConfigured()) {
      return resendResult;
    }
  }

  if (isSmtpConfigured()) {
    return sendViaSmtp(appt, toEmail, subject, htmlBody);
  }

  return { status: 'not_configured' };
}

function isSafeHttpsWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function sendOwnerWhatsAppNotification(
  appt: AppointmentNotificationPayload
): Promise<NotificationChannelResult> {
  const ownerWaNumber = getOwnerWhatsAppRecipient(appt.clinic_location);
  const messageText = formatPlainTextAppointmentSummary(appt);

  // 1. Meta WhatsApp Cloud API
  const metaToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const metaPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!isPlaceholder(metaToken) && !isPlaceholder(metaPhoneId)) {
    const cleanPhoneId = metaPhoneId!.replace(/[^0-9]/g, '');
    if (!cleanPhoneId) {
      return { status: 'failed', provider: 'meta_whatsapp' };
    }

    const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
    const templateLang = process.env.WHATSAPP_TEMPLATE_LANG?.trim() || 'en_US';

    const payload = templateName
      ? {
          messaging_product: 'whatsapp',
          to: ownerWaNumber,
          type: 'template',
          template: {
            name: templateName,
            language: { code: templateLang },
            components: [
              {
                type: 'body',
                parameters: [
                  { type: 'text', text: appt.reference },
                  { type: 'text', text: appt.patient_name },
                  { type: 'text', text: appt.phone },
                  { type: 'text', text: appt.service },
                  { type: 'text', text: `${appt.preferred_date}${appt.preferred_time ? ` (${appt.preferred_time})` : ''}` }
                ]
              }
            ]
          }
        }
      : {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: ownerWaNumber,
          type: 'text',
          text: {
            preview_url: false,
            body: messageText
          }
        };

    try {
      const res = await fetch(`https://graph.facebook.com/v21.0/${cleanPhoneId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${metaToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000)
      });

      if (!res.ok) {
        console.error(`[Notifications] Meta WhatsApp failed with HTTP ${res.status}`);
        return { status: 'failed', provider: 'meta_whatsapp' };
      }

      return { status: 'sent', provider: 'meta_whatsapp' };
    } catch (err: any) {
      console.error('[Notifications] Meta WhatsApp error:', err?.message || 'Unknown error');
      return { status: 'failed', provider: 'meta_whatsapp' };
    }
  }

  // 2. Twilio WhatsApp API
  const twilioSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const twilioToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const twilioFrom = process.env.TWILIO_WHATSAPP_FROM?.trim();

  if (!isPlaceholder(twilioSid) && !isPlaceholder(twilioToken) && !isPlaceholder(twilioFrom)) {
    const cleanSid = twilioSid!.replace(/[^A-Za-z0-9]/g, '');
    const fromFormatted = twilioFrom!.startsWith('whatsapp:') ? twilioFrom! : `whatsapp:${twilioFrom!}`;
    const toFormatted = `whatsapp:+${ownerWaNumber}`;

    const formBody = new URLSearchParams({
      From: fromFormatted,
      To: toFormatted,
      Body: messageText
    });

    try {
      const auth = Buffer.from(`${cleanSid}:${twilioToken}`).toString('base64');
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${cleanSid}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${auth}`,
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: formBody.toString(),
          signal: AbortSignal.timeout(8000)
        }
      );

      if (!res.ok) {
        console.error(`[Notifications] Twilio WhatsApp failed with HTTP ${res.status}`);
        return { status: 'failed', provider: 'twilio_whatsapp' };
      }

      return { status: 'sent', provider: 'twilio_whatsapp' };
    } catch (err: any) {
      console.error('[Notifications] Twilio WhatsApp error:', err?.message || 'Unknown error');
      return { status: 'failed', provider: 'twilio_whatsapp' };
    }
  }

  // 3. CallMeBot WhatsApp API (lightweight personal WhatsApp alerts)
  const callMeBotKey =
    (appt.clinic_location.includes('Chamber III') && !isPlaceholder(process.env.CALLMEBOT_GURGAON_API_KEY)
      ? process.env.CALLMEBOT_GURGAON_API_KEY?.trim()
      : process.env.CALLMEBOT_API_KEY?.trim());

  if (!isPlaceholder(callMeBotKey)) {
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        ownerWaNumber
      )}&text=${encodeURIComponent(messageText)}&apikey=${encodeURIComponent(callMeBotKey!)}`;

      const res = await fetch(url, {
        method: 'GET',
        signal: AbortSignal.timeout(8000)
      });

      if (!res.ok) {
        console.error(`[Notifications] CallMeBot WhatsApp failed with HTTP ${res.status}`);
        return { status: 'failed', provider: 'callmebot_whatsapp' };
      }

      return { status: 'sent', provider: 'callmebot_whatsapp' };
    } catch (err: any) {
      console.error('[Notifications] CallMeBot WhatsApp error:', err?.message || 'Unknown error');
      return { status: 'failed', provider: 'callmebot_whatsapp' };
    }
  }

  // 4. Custom HTTPS Automation Webhook (Zapier / Make / n8n / Apps Script)
  const webhookUrl = process.env.APPOINTMENT_WEBHOOK_URL?.trim();
  if (!isPlaceholder(webhookUrl) && isSafeHttpsWebhookUrl(webhookUrl!)) {
    try {
      const res = await fetch(webhookUrl!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'appointment.requested',
          target_whatsapp: ownerWaNumber,
          target_email: getOwnerEmailRecipient(),
          appointment: appt,
          summary_text: messageText
        }),
        signal: AbortSignal.timeout(8000)
      });

      if (!res.ok) {
        console.error(`[Notifications] Webhook delivery failed with HTTP ${res.status}`);
        return { status: 'failed', provider: 'webhook' };
      }

      return { status: 'sent', provider: 'webhook' };
    } catch (err: any) {
      console.error('[Notifications] Webhook delivery error:', err?.message || 'Unknown error');
      return { status: 'failed', provider: 'webhook' };
    }
  }

  return { status: 'not_configured' };
}

/**
 * Dispatches owner notifications to Email and/or WhatsApp concurrently
 * without failing the already-stored appointment request.
 */
export async function notifyClinicOwnerOfAppointment(
  appt: AppointmentNotificationPayload,
  channelPreference: 'both' | 'whatsapp' | 'email' = 'both'
): Promise<OwnerNotificationSummary> {
  const shouldSendEmail = channelPreference === 'both' || channelPreference === 'email';
  const shouldSendWhatsapp = channelPreference === 'both' || channelPreference === 'whatsapp';

  const [emailResult, whatsappResult] = await Promise.all([
    shouldSendEmail ? sendOwnerEmailNotification(appt) : Promise.resolve({ status: 'not_configured' as const }),
    shouldSendWhatsapp ? sendOwnerWhatsAppNotification(appt) : Promise.resolve({ status: 'not_configured' as const })
  ]);

  return {
    email: emailResult,
    whatsapp: whatsappResult
  };
}
