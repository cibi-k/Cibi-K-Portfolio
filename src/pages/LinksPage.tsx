import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Flame,
  Loader2,
  Send,
  Trophy,
} from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { BrandLogo } from '@/components/BrandLogo';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import liveStats from '@/data/liveStats.json';
import { validateEmailClient } from '@/lib/emailValidation';

interface DirectoryLink {
  label: string;
  sublabel: string;
  url: string;
  copyValue: string;
  brand: string;
}

const TECHNICAL_PROFILES: DirectoryLink[] = [
  {
    label: 'Codolio',
    sublabel: 'codolio.com/profile/cibi-k',
    url: 'https://codolio.com/profile/cibi-k',
    copyValue: 'https://codolio.com/profile/cibi-k',
    brand: 'codolio',
  },
  {
    label: 'GitHub',
    sublabel: 'github.com/cibi-k',
    url: 'https://github.com/cibi-k',
    copyValue: 'https://github.com/cibi-k',
    brand: 'github',
  },
  {
    label: 'LeetCode',
    sublabel: 'leetcode.com/u/CibiK319',
    url: 'https://leetcode.com/u/CibiK319/',
    copyValue: 'https://leetcode.com/u/CibiK319/',
    brand: 'leetcode',
  },
  {
    label: 'GeeksforGeeks',
    sublabel: 'geeksforgeeks.org/profile/cibik',
    url: 'https://www.geeksforgeeks.org/profile/cibik',
    copyValue: 'https://www.geeksforgeeks.org/profile/cibik',
    brand: 'geeksforgeeks',
  },
  {
    label: 'CodeChef',
    sublabel: 'codechef.com/users/cibi_k',
    url: 'https://www.codechef.com/users/cibi_k',
    copyValue: 'https://www.codechef.com/users/cibi_k',
    brand: 'codechef',
  },
  {
    label: 'Codeforces',
    sublabel: 'codeforces.com/profile/cibik',
    url: 'https://codeforces.com/profile/cibik',
    copyValue: 'https://codeforces.com/profile/cibik',
    brand: 'codeforces',
  },
  {
    label: 'HackerRank',
    sublabel: 'hackerrank.com/profile/cibik',
    url: 'https://www.hackerrank.com/profile/cibik',
    copyValue: 'https://www.hackerrank.com/profile/cibik',
    brand: 'hackerrank',
  },
  {
    label: 'Naukri Code360',
    sublabel: 'naukri.com/code360/profile/cibik',
    url: 'https://www.naukri.com/code360/profile/cibik',
    copyValue: 'https://www.naukri.com/code360/profile/cibik',
    brand: 'naukri',
  },
  {
    label: 'AtCoder',
    sublabel: 'atcoder.jp/users/cibi_k',
    url: 'https://atcoder.jp/users/cibi_k',
    copyValue: 'https://atcoder.jp/users/cibi_k',
    brand: 'atcoder',
  },
  {
    label: 'InterviewBit',
    sublabel: 'interviewbit.com/profile/cibi-k',
    url: 'https://www.interviewbit.com/profile/cibi-k',
    copyValue: 'https://www.interviewbit.com/profile/cibi-k',
    brand: 'interviewbit',
  },
  {
    label: 'Unstop',
    sublabel: 'unstop.com/u/cibik23674',
    url: 'https://unstop.com/u/cibik23674',
    copyValue: 'https://unstop.com/u/cibik23674',
    brand: 'unstop',
  },
  {
    label: 'ResearchGate',
    sublabel: 'researchgate.net/profile/Cibi-K',
    url: 'https://www.researchgate.net/profile/Cibi-K',
    copyValue: 'https://www.researchgate.net/profile/Cibi-K',
    brand: 'researchgate',
  },
];

const SOCIAL_AND_CONTACT: DirectoryLink[] = [
  {
    label: 'LinkedIn',
    sublabel: 'linkedin.com/in/cibi-k',
    url: 'https://www.linkedin.com/in/cibi-k',
    copyValue: 'https://www.linkedin.com/in/cibi-k',
    brand: 'linkedin',
  },
  {
    label: 'X (Twitter)',
    sublabel: 'x.com/cibikdev',
    url: 'https://x.com/cibikdev',
    copyValue: 'https://x.com/cibikdev',
    brand: 'x',
  },
  {
    label: 'YouTube',
    sublabel: 'youtube.com/@cibi-k_',
    url: 'https://www.youtube.com/@cibi-k_',
    copyValue: 'https://www.youtube.com/@cibi-k_',
    brand: 'youtube',
  },
  {
    label: 'Topmate',
    sublabel: 'topmate.io/cibik',
    url: 'https://topmate.io/cibik',
    copyValue: 'https://topmate.io/cibik',
    brand: 'topmate',
  },
  {
    label: 'Medium',
    sublabel: 'medium.com/@kcibiofficial',
    url: 'https://medium.com/@kcibiofficial',
    copyValue: 'https://medium.com/@kcibiofficial',
    brand: 'medium',
  },
  {
    label: 'Blogspot',
    sublabel: 'cibi-k.blogspot.com',
    url: 'https://cibi-k.blogspot.com',
    copyValue: 'https://cibi-k.blogspot.com',
    brand: 'blogspot',
  },
  {
    label: 'Portfolio',
    sublabel: 'cibik.dev',
    url: 'https://cibik.dev',
    copyValue: 'https://cibik.dev',
    brand: 'portfolio',
  },
  {
    label: 'Email',
    sublabel: 'Click to reveal or copy',
    url: 'mailto:' + ['kcibiofficial', 'gmail.com'].join('@'),
    copyValue: ['kcibiofficial', 'gmail.com'].join('@'),
    brand: 'email',
  },
  {
    label: 'Phone / WhatsApp',
    sublabel: 'Click to reveal or open WhatsApp',
    url: 'https://wa.me/' + ['91', '74183', '58758'].join(''),
    copyValue: ['+91', '74183', '58758'].join(' '),
    brand: 'whatsapp',
  },
];

export const LinksPage: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = async (val: string, key: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSmtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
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
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: `Portfolio /links Message from ${form.name}`,
          message: form.message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await res.json().catch(() => ({}))
        : {};

      if (res.ok && data.ok) {
        setStatus('sent');
        setStatusMessage('Message Sent to Cibi!');
        setForm({ name: '', email: '', message: '' });
      } else if (isLocalhost && (!contentType.includes('application/json') || res.status === 404)) {
        setStatus('error');
        setStatusMessage("Local preview mode — live SMTP runs on cibik.dev or via 'vercel dev'.");
      } else {
        setStatus('error');
        setStatusMessage(data.error || 'Unable to send right now. Use Email above.');
      }
    } catch {
      setStatus('error');
      setStatusMessage(
        isLocalhost
          ? "Local preview mode — live SMTP runs on cibik.dev or via 'vercel dev'."
          : 'Unable to reach /api/contact right now.'
      );
    }
  };

  const renderLinkRow = (item: DirectoryLink, keyPrefix: string, idx: number) => {
    const key = `${keyPrefix}-${item.label}`;
    return (
      <motion.div
        key={key}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.25, delay: idx * 0.025 }}
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        className="group flex items-center justify-between gap-2.5 rounded-2xl border border-hairline bg-surface-inset/80 px-3.5 sm:px-4 py-3 transition-all duration-200 hover:border-iris hover:shadow-studio"
      >
        <a
          href={item.url}
          target={item.url.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="flex items-center gap-3 min-w-0 flex-1"
        >
          <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-white p-2 border border-hairline shadow-sm">
            <BrandLogo name={item.brand} className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-sm sm:text-base font-bold text-ink-primary truncate group-hover:text-iris transition-colors">
                {item.label}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-secondary opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                aria-hidden="true"
              />
            </div>
            <span className="block font-mono text-[11px] sm:text-xs text-ink-secondary truncate">
              {item.sublabel}
            </span>
          </div>
        </a>

        <button
          type="button"
          onClick={() => handleCopy(item.copyValue, key)}
          aria-label={`Copy ${item.label}`}
          className="shrink-0 inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 font-mono text-[11px] font-semibold text-ink-primary hover:border-iris transition-colors"
        >
          {copiedKey === key ? (
            <>
              <Check className="h-3.5 w-3.5 text-iris" aria-hidden="true" />
              <span className="text-iris">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </motion.div>
    );
  };

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Verified Developer Profiles & Contact"
        titlePrefix="Technical Profiles &"
        titleHighlight="Links"
        description="Dedicated directory of verified competitive programming profiles synced with Codolio, social/writing channels, and direct SMTP messaging."
        breadcrumbLabel="Links"
      />

      <section className="page-container py-14 sm:py-20 space-y-10 max-w-5xl mx-auto">
        {/* SECTION A: TECHNICAL & COMPETITIVE CODING PROFILES */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35 }}
          className="liquid-glass-card p-4 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-hairline pb-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-iris font-semibold">
                Section A · Synced with Codolio Auto-Bot
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                Technical &amp; Competitive Coding Profiles
              </h2>
            </div>
            <span className="self-start sm:self-auto rounded-full bg-iris/12 px-3.5 py-1 font-mono text-xs font-semibold text-iris">
              {TECHNICAL_PROFILES.length} Verified Platforms
            </span>
          </div>

          {/* Live Codolio Synced Stats Banner */}
          <div className="rounded-2xl border border-iris/25 bg-gradient-to-r from-iris/10 via-surface-inset to-amber/10 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white p-0.5 shadow-sm">
                  <BrandLogo name="codolio" className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-bold text-ink-primary">
                  Codolio Live Synced Snapshot
                </span>
              </div>
              <span className="font-mono text-[11px] text-ink-secondary">
                Last Synced: {new Date(liveStats.lastSyncedAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-surface/80 border border-hairline px-3 py-2.5">
                <span className="block font-display text-xl sm:text-2xl font-bold text-iris tabular-nums">
                  {liveStats.codolio.totalSolved.toLocaleString()}+
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                  Total Solved
                </span>
              </div>
              <div className="rounded-xl bg-surface/80 border border-hairline px-3 py-2.5">
                <span className="inline-flex items-center gap-1 font-display text-xl sm:text-2xl font-bold text-amber tabular-nums">
                  <Flame className="h-4 w-4" aria-hidden="true" />
                  {liveStats.codolio.maxStreak}d
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                  Max Streak ({liveStats.codolio.activeDays}d Active)
                </span>
              </div>
              <div className="rounded-xl bg-surface/80 border border-hairline px-3 py-2.5">
                <span className="block font-display text-xl sm:text-2xl font-bold text-ink-primary tabular-nums">
                  {liveStats.codolio.curatedDsa}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                  DSA ({liveStats.codolio.mediumSolved}M · {liveStats.codolio.hardSolved}H)
                </span>
              </div>
              <div className="rounded-xl bg-surface/80 border border-hairline px-3 py-2.5">
                <span className="inline-flex items-center gap-1 font-display text-xl sm:text-2xl font-bold text-iris tabular-nums">
                  <Trophy className="h-4 w-4 text-amber" aria-hidden="true" />
                  {liveStats.codolio.codechefPeakRating}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                  CodeChef {liveStats.codolio.codechefStars}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {TECHNICAL_PROFILES.map((item, idx) => renderLinkRow(item, 'tech', idx))}
          </div>
        </motion.div>

        {/* SECTION B: SOCIAL, WRITING & DIRECT CONTACT + SMTP FORM */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="liquid-glass-card p-4 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-hairline pb-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-amber font-semibold">
                Section B · Writing, Social &amp; Direct Inbox
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                Social, Writing &amp; Direct Contact
              </h2>
            </div>
            <span className="self-start sm:self-auto rounded-full bg-amber/15 px-3.5 py-1 font-mono text-xs font-semibold text-ink-primary">
              {SOCIAL_AND_CONTACT.length} Channels + SMTP
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 gap-3">
              {SOCIAL_AND_CONTACT.map((item, idx) => renderLinkRow(item, 'social', idx))}
            </div>

            {/* Embedded SMTP Direct Message Form */}
            <div className="lg:col-span-5 rounded-2xl border border-hairline bg-surface-inset/80 p-5 space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold text-ink-primary">
                  Direct SMTP Message
                </h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Sends directly to <span className="font-mono text-iris">kcibiofficial@gmail.com</span>
                </p>
              </div>

              {status === 'sent' ? (
                <div className="rounded-xl border border-iris/30 bg-iris/10 p-4 text-center space-y-2">
                  <CheckCircle2 className="h-8 w-8 text-iris mx-auto" aria-hidden="true" />
                  <p className="font-display text-base font-bold text-ink-primary">{statusMessage}</p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="rounded-full bg-espresso px-4 py-1.5 font-mono text-xs font-semibold text-marigold"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSmtpSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="links-name" className="block font-mono text-[11px] text-ink-secondary mb-1">
                      Name
                    </label>
                    <input
                      id="links-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink-primary focus:border-iris focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="links-email" className="block font-mono text-[11px] text-ink-secondary mb-1">
                      Email
                    </label>
                    <input
                      id="links-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink-primary focus:border-iris focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="links-message" className="block font-mono text-[11px] text-ink-secondary mb-1">
                      Message
                    </label>
                    <textarea
                      id="links-message"
                      required
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write a message..."
                      className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink-primary focus:border-iris focus:outline-none resize-none"
                    />
                  </div>

                  {status === 'error' && statusMessage && (
                    <p className="rounded-xl border border-amber/40 bg-amber/10 px-3 py-2 font-mono text-[11px] text-ink-primary">
                      {statusMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-espresso px-5 font-mono text-xs font-bold text-marigold hover:bg-espresso-charcoal transition-colors disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Email</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
