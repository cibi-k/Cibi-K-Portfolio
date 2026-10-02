// src/components/sections/CommunicationHub.tsx
import React, { useState } from 'react';
import { contactDestinations } from '@/data/contact-destinations';
import { personalInfo } from '@/data/personal';
import { CopyButton } from '@/components/ui/CopyButton';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  FileText,
  Code2,
  Award,
  Cpu,
  BookOpen,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  FileDown,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  FileText,
  Code2,
  Award,
  Cpu,
  BookOpen,
};

export const CommunicationHub: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const directContacts = contactDestinations.filter((c) => c.category === 'direct');
  const buildContacts = contactDestinations.filter((c) => c.category === 'build');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setFormStatus('submitting');
    try {
      const res = await fetch('https://formspree.io/f/mlgodwob', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = await res.json().catch(() => ({}));
        setFormStatus('error');
        setErrorMessage(data.error || 'Failed to dispatch transmission. Please email directly.');
      }
    } catch {
      setFormStatus('error');
      setErrorMessage('Network connection error. Please email directly at kcibiofficial@gmail.com.');
    }
  };

  return (
    <section id="connect" className="section-container">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="flex items-center gap-3">
          <span className="section-number">10</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Communication Hub</span>
        </div>
        <h2 className="section-title">
          Initiate Dialogue & Transmission
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Always open to discussing software engineering internships, hackathon collaborations, high-throughput architectures, or algorithmic challenges.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Grouped Directory (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* DIRECT CATEGORY */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-border/60">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Direct Channels
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">Immediate Inquiries</span>
            </div>

            <div className="space-y-2">
              {directContacts.map((contact) => {
                const Icon = iconMap[contact.iconName] || Mail;
                return (
                  <div
                    key={contact.id}
                    className="p-4 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-black/60 border border-border flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-sm text-foreground">
                          {contact.label}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {contact.value}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center">
                      {contact.copyable && contact.copyValue && (
                        <CopyButton
                          textToCopy={contact.copyValue}
                          label="Copy"
                          successLabel="Copied"
                        />
                      )}
                      <a
                        href={contact.href}
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-md bg-surface-1 hover:bg-surface-3 text-foreground border border-border transition-colors"
                      >
                        <span>{contact.actionLabel}</span>
                        <ExternalLink className="w-3 h-3 text-muted-foreground" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* BUILD & DEVELOPER PLATFORMS CATEGORY */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between pb-1 border-b border-border-subtle">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Build & Professional Records
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">Code & Communities</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-2">
              {buildContacts.map((contact) => {
                const Icon = iconMap[contact.iconName] || Code2;
                return (
                  <a
                    key={contact.id}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 hover:-translate-y-0.5 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded bg-black/60 border border-border flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-bold text-xs sm:text-sm text-foreground truncate group-hover:text-primary transition-colors">
                          {contact.label}
                        </p>
                        <p className="font-mono text-[11px] text-muted-foreground truncate">
                          {contact.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Dedicated Resume Download Banner */}
          <div className="p-4 rounded-xl bg-surface-1 border border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="font-display font-bold text-sm text-foreground">
                  Complete Curriculum Vitae
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  Updated 2026 Academic & Professional Résumé (PDF)
                </p>
              </div>
            </div>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-mono font-semibold rounded-lg bg-primary text-black hover:opacity-90 transition-opacity shrink-0"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Right Column: Dispatch Form Terminal (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-7 rounded-xl bg-surface-1 border border-border/80 space-y-4">
          <div className="border-b border-border/60 pb-3">
            <h3 className="font-display text-xl font-bold text-foreground">
              Direct Transmission
            </h3>
            <p className="font-mono text-xs text-muted-foreground">
              Delivered immediately to personal inbox via Formspree
            </p>
          </div>

          {formStatus === 'success' ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl font-bold text-foreground">
                Transmission Received
              </h4>
              <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                Thank you for reaching out. I usually review and respond to incoming engineering inquiries within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setFormStatus('idle')}
                className="mt-2 px-4 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-3 border border-border font-mono text-xs text-foreground transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
              {formStatus === 'error' && (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="space-y-1">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-xs text-muted-foreground block"
                >
                  Name <span className="text-primary">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-sans rounded-lg bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-email"
                  className="font-mono text-xs text-muted-foreground block"
                >
                  Email Address <span className="text-primary">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="your.email@organization.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-sans rounded-lg bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-xs text-muted-foreground block"
                >
                  Subject / Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Internship / Collaboration / Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-sans rounded-lg bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs text-muted-foreground block"
                >
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Outline your project scope, inquiry, or question..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-sans rounded-lg bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full py-2.5 px-4 rounded-lg bg-primary text-primary-foreground font-mono text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-opacity shadow-sm"
              >
                {formStatus === 'submitting' ? (
                  <span>Dispatching Transmission...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Dispatch Transmission</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
