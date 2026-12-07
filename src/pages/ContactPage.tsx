import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { BrandLogo } from '@/components/BrandLogo';
import { SITE_PROFILE } from '@/data/portfolio';
import { validateEmailClient } from '@/lib/emailValidation';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    companyWebsite: '', // Honeypot
  });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus('error');
      setStatusMessage('Please complete all required fields before sending.');
      return;
    }

    const emailCheck = validateEmailClient(form.email);
    if (!emailCheck.valid) {
      setStatus('error');
      setStatusMessage(emailCheck.reason);
      return;
    }

    setStatus('sending');
    setStatusMessage('');

    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await res.json().catch(() => ({}))
        : {};

      if (res.ok && data.ok) {
        setStatus('sent');
        setStatusMessage(
          data.domainVerified
            ? 'Message Sent to Cibi! (Valid email domain verified)'
            : 'Message Sent to Cibi!'
        );
      } else if (isLocalhost && (!contentType.includes('application/json') || res.status === 404)) {
        setStatus('error');
        setStatusMessage(
          "Local preview mode — live SMTP runs on cibik.dev or via 'vercel dev'. Use the 1-click Gmail backup below."
        );
      } else {
        setStatus('error');
        setStatusMessage(
          data.reason || data.error || 'Unable to send automatically right now. Use the 1-click email backup below.'
        );
      }
    } catch {
      setStatus('error');
      setStatusMessage(
        isLocalhost
          ? "Local preview mode — live SMTP runs on cibik.dev or via 'vercel dev'. Use the 1-click Gmail backup below."
          : 'Email backend is unreachable right now. Use the 1-click email backup below.'
      );
    }
  };

  const mailtoHref = `mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(
    form.subject ? `[cibik.dev] ${form.subject} — ${form.name}` : `Portfolio Inquiry from ${form.name}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}`
  )}`;

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Get In Touch"
        titlePrefix="Contact"
        titleHighlight="Cibi K"
        description="Reach out for software engineering internships, backend/cloud collaborations, or applied NLP research discussions."
        breadcrumbLabel="Contact"
      />

      <section className="page-container py-14 sm:py-16 space-y-8">
        <div>
          <div className="inline-flex items-center gap-2.5 rounded-full ios-glass px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold text-ink-primary">
              Open to Software Engineering &amp; Tech Opportunities
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Production Contact Form */}
          <div className="lg:col-span-7 ios-glass-card p-6 sm:p-9">
            <h2 className="font-display text-2xl font-bold text-ink-primary mb-2">
              Send a Direct Message
            </h2>
            <p className="text-sm text-ink-secondary mb-6">
              Delivered directly to{' '}
              <a href={`mailto:${SITE_PROFILE.email}`} className="underline text-ink-primary font-medium">
                {SITE_PROFILE.email}
              </a>
              .
            </p>

            {status === 'sent' ? (
              <div className="tech-card border-amber p-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-marigold">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-primary">
                  Message Sent to Cibi!
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Thank you, <span className="font-semibold text-ink-primary">{form.name}</span>.
                  Your message has been delivered to {SITE_PROFILE.email} with an acknowledgment
                  confirmation.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        subject: '',
                        message: '',
                        companyWebsite: '',
                      });
                    }}
                    className="inline-flex min-h-[42px] items-center rounded-full border border-hairline bg-surface px-4 py-2 font-mono text-xs font-semibold text-ink-primary hover:border-iris"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Hidden Honeypot Anti-Spam Field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-company-website">Company Website</label>
                  <input
                    id="contact-company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyWebsite}
                    onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block font-mono text-xs font-semibold text-ink-primary">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Recruiter or Engineer Name"
                      className="w-full rounded-xl border border-hairline bg-surface-inset px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-secondary/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block font-mono text-xs font-semibold text-ink-primary">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-hairline bg-surface-inset px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-secondary/60"
                    />
                    {form.email.trim().length > 0 && (() => {
                      const check = validateEmailClient(form.email);
                      return (
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className={check.valid ? 'text-iris' : 'text-amber'}>
                            {check.valid ? '✓ Valid email format (DNS MX checked on send)' : check.reason}
                          </span>
                          {check.suggestion && (
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, email: check.suggestion! })}
                              className="rounded-full border border-iris/40 bg-iris/10 px-2 py-0.5 text-[10px] font-bold text-iris hover:bg-iris hover:text-white transition-colors"
                            >
                              Use {check.suggestion}
                            </button>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block font-mono text-xs font-semibold text-ink-primary">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-hairline bg-surface-inset px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-secondary/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block font-mono text-xs font-semibold text-ink-primary">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Internship / Collaboration / Research"
                      className="w-full rounded-xl border border-hairline bg-surface-inset px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-secondary/60"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block font-mono text-xs font-semibold text-ink-primary">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share role details, project scope, or collaboration notes..."
                    className="w-full rounded-xl border border-hairline bg-surface-inset px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-secondary/60"
                  />
                </div>

                {status === 'error' && (
                  <div role="alert" className="rounded-xl border border-amber/50 bg-amber/10 p-4 space-y-2.5">
                    <p className="text-sm font-medium text-ink-primary">{statusMessage}</p>
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-espresso px-4 py-1.5 font-mono text-xs font-bold text-marigold"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>1-Click Email Backup (kcibiofficial@gmail.com)</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="pill-3d inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-espresso px-7 py-2.5 text-sm font-bold text-marigold transition-colors hover:bg-espresso-soft disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Channels + Stay Connected */}
          <div className="lg:col-span-5 space-y-6">
            <div className="chamfer-card !bg-espresso bg-blueprint-hatch !border-espresso p-7 text-cream space-y-5">
              <span className="font-mono text-xs uppercase tracking-widest text-marigold">
                Direct Channels
              </span>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-marigold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-cream/60">
                      Location
                    </span>
                    <span className="text-sm font-semibold">{SITE_PROFILE.location}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-marigold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase text-cream/60">
                        Phone
                      </span>
                      <a
                        href={SITE_PROFILE.phoneHref}
                        className="font-mono text-sm font-semibold hover:text-marigold transition-colors"
                      >
                        {SITE_PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cream/15 bg-espresso-charcoal text-cream hover:border-marigold"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-marigold" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="h-5 w-5 text-marigold shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase text-cream/60">
                        Email
                      </span>
                      <a
                        href={`mailto:${SITE_PROFILE.email}`}
                        className="text-sm font-semibold hover:text-marigold transition-colors break-all"
                      >
                        {SITE_PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cream/15 bg-espresso-charcoal text-cream hover:border-marigold shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-marigold" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="chamfer-card !bg-marigold !border-espresso p-7 text-espresso space-y-4">
              <h3 className="font-display text-2xl font-bold">Stay Connected</h3>
              <p className="text-sm text-espresso/85 leading-relaxed">
                Explore source repositories, verified coding metrics, and engineering updates.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={SITE_PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between rounded-xl bg-espresso px-3.5 py-2 font-mono text-xs font-bold text-cream hover:bg-espresso-soft"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandLogo name="github" className="h-4 w-4" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
                </a>
                <a
                  href={SITE_PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between rounded-xl bg-espresso px-3.5 py-2 font-mono text-xs font-bold text-cream hover:bg-espresso-soft"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandLogo name="linkedin" className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
                </a>
                <a
                  href={SITE_PROFILE.links.codolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between rounded-xl bg-espresso px-3.5 py-2 font-mono text-xs font-bold text-cream hover:bg-espresso-soft"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandLogo name="codolio" className="h-4 w-4" />
                    <span>Codolio</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
                </a>
                <a
                  href={SITE_PROFILE.links.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between rounded-xl bg-espresso px-3.5 py-2 font-mono text-xs font-bold text-cream hover:bg-espresso-soft"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandLogo name="portfolio" className="h-4 w-4" />
                    <span>cibik.dev</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
