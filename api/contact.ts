import crypto from 'crypto';
import dns from 'dns';
import nodemailer from 'nodemailer';
import type { IncomingMessage, ServerResponse } from 'http';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  companyWebsite?: string; // Honeypot field
  website?: string;
  _gotcha?: string;
}

interface ReqLike extends IncomingMessage {
  body?: ContactPayload;
}

interface ResLike extends ServerResponse {
  status: (code: number) => ResLike;
  json: (data: Record<string, unknown>) => void;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

const ALLOWED_HOST_PATTERNS = [
  /^cibik\.dev$/i,
  /^www\.cibik\.dev$/i,
  /^localhost(:\d+)?$/i,
  /^127\.0\.0\.1(:\d+)?$/i,
  /\.vercel\.app$/i,
];

function isAllowedHostAndOrigin(req: ReqLike): boolean {
  const hostHeader = req.headers.host;
  if (typeof hostHeader === 'string' && hostHeader.trim()) {
    const cleanHost = hostHeader.trim().toLowerCase();
    if (!ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(cleanHost))) {
      return false;
    }
  }

  const originHeader = req.headers.origin || req.headers.referer;
  if (!originHeader || typeof originHeader !== 'string') return true;
  try {
    const parsed = new URL(originHeader);
    return ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(parsed.host));
  } catch {
    return false;
  }
}

function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 24);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function checkRateLimit(ipHash: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipHits.get(ipHash) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipHits.set(ipHash, timestamps);
    return { limited: true, retryAfterSec };
  }

  timestamps.push(now);
  ipHits.set(ipHash, timestamps);
  return { limited: false, retryAfterSec: 0 };
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (!isAllowedHostAndOrigin(req)) {
    res.status(403).json({ error: 'Request host or origin is not permitted.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
    ? forwarded.split(',')[0].trim()
    : req.socket?.remoteAddress || 'unknown';

  const rate = checkRateLimit(hashIp(ip));
  if (rate.limited) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    res.status(429).json({ error: 'Too many requests. Please try again in a few minutes.' });
    return;
  }

  const body = req.body ?? {};
  // Honeypot anti-spam check
  if (
    (body.companyWebsite && body.companyWebsite.trim().length > 0) ||
    (body.website && body.website.trim().length > 0) ||
    (body._gotcha && body._gotcha.trim().length > 0)
  ) {
    res.status(200).json({ ok: true, message: 'Message received.' });
    return;
  }

  const name = (body.name ?? '').trim().slice(0, 120);
  const email = (body.email ?? '').trim().slice(0, 160);
  const phone = (body.phone ?? '').trim().slice(0, 32);
  const subject = (body.subject ?? '').trim().slice(0, 200);
  const message = (body.message ?? '').trim().slice(0, 4000);

  if (!name || !email || !subject || !message) {
    res.status(400).json({ error: 'Please provide name, email, subject, and message.' });
    return;
  }

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  '10minutemail.com',
  'guerrillamail.com',
  'yopmail.com',
  'throwawaymail.com',
  'sharklasers.com',
  'trashmail.com',
  'getnada.com',
  'dispostable.com',
  'maildrop.cc',
]);

const TYPO_DOMAIN_SUGGESTIONS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'yahooo.com': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'hotmial.com': 'hotmail.com',
};

async function verifyEmailDomainDeliverable(domain: string): Promise<boolean> {
  const withTimeout = <T,>(promise: Promise<T>, ms = 2500): Promise<T> =>
    Promise.race([
      promise,
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('DNS timeout')), ms)),
    ]);

  try {
    const mxRecords = await withTimeout(dns.promises.resolveMx(domain));
    if (Array.isArray(mxRecords) && mxRecords.length > 0) return true;
  } catch {
    // fallback to A/AAAA check
  }

  try {
    const aRecords = await withTimeout(dns.promises.resolve4(domain));
    if (Array.isArray(aRecords) && aRecords.length > 0) return true;
  } catch {
    // ignore
  }

  try {
    const aaaaRecords = await withTimeout(dns.promises.resolve6(domain));
    if (Array.isArray(aaaaRecords) && aaaaRecords.length > 0) return true;
  } catch {
    // ignore
  }

  return false;
}

  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({
      ok: false,
      valid: false,
      domainVerified: false,
      reason: 'Invalid email syntax.',
      error: 'Please enter a valid email address.',
    });
    return;
  }

  const [localPart, rawDomain] = email.split('@');
  const domain = (rawDomain || '').toLowerCase();

  if (TYPO_DOMAIN_SUGGESTIONS[domain]) {
    const suggestion = `${localPart}@${TYPO_DOMAIN_SUGGESTIONS[domain]}`;
    res.status(400).json({
      ok: false,
      valid: false,
      domainVerified: false,
      reason: `Possible domain typo. Did you mean ${suggestion}?`,
      error: `Possible domain typo. Did you mean ${suggestion}?`,
    });
    return;
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    res.status(400).json({
      ok: false,
      valid: false,
      domainVerified: false,
      reason: 'Disposable or temporary email domains are not accepted.',
      error: 'Disposable or temporary email domains are not accepted.',
    });
    return;
  }

  const domainHasMailServer = await verifyEmailDomainDeliverable(domain);
  if (!domainHasMailServer) {
    res.status(400).json({
      ok: false,
      valid: false,
      domainVerified: false,
      reason: 'Invalid or undeliverable email domain — no mail server found.',
      error: 'Invalid or undeliverable email domain — no mail server found.',
    });
    return;
  }

  const targetEmail = 'kcibiofficial@gmail.com';
  const htmlBody = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #F3F2FC; color: #14162B; border-radius: 16px;">
      <h2 style="margin: 0 0 12px; color: #5856D6;">New Portfolio Contact Message</h2>
      <p style="margin: 0 0 16px; font-size: 14px; color: #4E5370;">Received via <strong>cibik.dev</strong></p>
      <div style="background: #FFFFFF; padding: 20px; border-radius: 12px; border: 1px solid #E4DFD3;">
        <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p style="margin: 6px 0;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
        <p style="margin: 6px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: none; border-top: 1px solid #E4DFD3; margin: 16px 0;" />
        <p style="white-space: pre-wrap; margin: 0; line-height: 1.6;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '').trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Cibi K Portfolio" <${smtpUser}>`,
        to: targetEmail,
        replyTo: email,
        subject: `[cibik.dev] ${subject} — ${name}`,
        html: htmlBody,
      });

      // Optional auto-acknowledgment reply
      await transporter.sendMail({
        from: `"Cibi K" <${smtpUser}>`,
        to: email,
        subject: `Thanks for reaching out, ${name} — Cibi K (cibik.dev)`,
        html: `
          <div style="font-family: Inter, Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 20px; color: #14162B;">
            <p>Hi ${escapeHtml(name)},</p>
            <p>Thank you for contacting me via <strong>cibik.dev</strong> regarding <em>${escapeHtml(subject)}</em>. I have received your message and will respond shortly.</p>
            <p style="margin-top: 20px;">Best regards,<br/><strong>Cibi K</strong><br/>B.Tech IT, Karpagam College of Engineering</p>
          </div>
        `,
      });

      res.status(200).json({
        ok: true,
        valid: true,
        domainVerified: true,
        reason: 'Valid email domain',
        message: 'Message Sent to Cibi!',
      });
      return;
    } catch (err) {
      console.error('Nodemailer send error:', err);
      res.status(500).json({ error: 'Failed to deliver email via SMTP. Please use direct email.' });
      return;
    }
  }

  if (resendKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Cibi K Portfolio <onboarding@resend.dev>',
          to: [targetEmail],
          reply_to: email,
          subject: `[cibik.dev] ${subject} — ${name}`,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        throw new Error(`Resend API error ${resendRes.status}`);
      }

      res.status(200).json({
        ok: true,
        valid: true,
        domainVerified: true,
        reason: 'Valid email domain',
        message: 'Message Sent to Cibi!',
      });
      return;
    } catch (err) {
      console.error('Resend send error:', err);
      res.status(500).json({ error: 'Failed to deliver email via Resend. Please use direct email.' });
      return;
    }
  }

  res.status(503).json({
    ok: false,
    valid: true,
    domainVerified: true,
    error: 'Email delivery service is temporarily unavailable. Please use direct email.',
  });
}
