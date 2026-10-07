// src/pages/ContactPage.tsx
import React, { useState } from 'react';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { personalInfo } from '@/data/personal';
import { contactDestinations } from '@/data/contact-destinations';
import { CopyButton } from '@/components/ui/CopyButton';
import { Mail, Phone, MapPin, Github, Linkedin, FileDown, ExternalLink, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const ContactPage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);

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
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-32 section-container">
        {/* Header */}
        <div className="space-y-4 mb-16 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 09 DIRECT DISPATCH</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Initiate Dialogue
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[0.98]">
            LET’S BUILD SOMETHING.
          </h1>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed pt-2">
            Always open to discussing software engineering internships, hackathon collaborations, full-stack systems, or high-throughput algorithmic architectures.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct channels and build destinations */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary border-b border-border/60 pb-2">
                Direct Channels & Coordinates
              </h2>

              <div className="space-y-3">
                {directContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="p-5 rounded-2xl bg-[#060609] border border-border/80 hover:border-primary/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-black/80 border border-border flex items-center justify-center shrink-0">
                        {contact.iconName === 'Phone' ? (
                          <Phone className="w-4 h-4 text-primary" />
                        ) : contact.iconName === 'MapPin' ? (
                          <MapPin className="w-4 h-4 text-primary" />
                        ) : (
                          <Mail className="w-4 h-4 text-primary" />
                        )}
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
                        className="px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-3 h-3 text-muted-foreground" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Build platforms */}
            <div className="space-y-4 pt-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/60 pb-2">
                Developer Registries & Socials
              </h2>

              <div className="grid sm:grid-cols-2 gap-3">
                {buildContacts.map((contact) => (
                  <a
                    key={contact.id}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/50 hover:-translate-y-0.5 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-display font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors">
                        {contact.label}
                      </p>
                      <p className="font-mono text-[11px] text-muted-foreground truncate">
                        {contact.value}
                      </p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </a>
                ))}
              </div>
            </div>

            {/* Resume button */}
            <div className="p-5 rounded-2xl bg-[#060609] border border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-sm text-foreground">
                  Official Academic & Professional Résumé
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  Updated 2026 Curriculum Vitae (PDF)
                </p>
              </div>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity shrink-0"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Résumé</span>
              </a>
            </div>
          </div>

          {/* Right Column: Direct Dispatch Transmission Terminal */}
          <div className="lg:col-span-5 p-7 sm:p-8 rounded-2xl bg-[#060609] border border-border/80 space-y-5">
            <div className="border-b border-border/60 pb-3">
              <h2 className="font-display text-xl font-bold text-foreground">
                Direct Dispatch Terminal
              </h2>
              <p className="font-mono text-xs text-muted-foreground">
                Secure message dispatch directly to primary inbox
              </p>
            </div>

            {formStatus === 'success' ? (
              <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-fade-in">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <h3 className="font-display text-lg font-bold text-foreground">
                  Transmission Dispatched Successfully
                </h3>
                <p className="text-xs text-muted-foreground font-sans">
                  Thank you for reaching out. Your transmission has been routed to Cibi's primary email. Expect a response shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setFormStatus('idle')}
                  className="px-4 py-2 rounded-lg bg-surface-1 border border-border text-xs font-mono text-foreground hover:bg-surface-2 transition-colors"
                >
                  Send Another Transmission
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                {formStatus === 'error' && (
                  <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-muted-foreground uppercase tracking-wider block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Engineering Lead / Recruiter"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-muted-foreground uppercase tracking-wider block">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="contact@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-muted-foreground uppercase tracking-wider block">
                    Subject / Discussion Scope
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Internship / Collaboration / Architecture Query"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-muted-foreground uppercase tracking-wider block">
                    Message Body *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project, team opportunity, or inquiry..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-3 rounded-xl bg-primary text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-primary/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{formStatus === 'submitting' ? 'Dispatching Message...' : 'Transmit Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </WorkshopShell>
  );
};
