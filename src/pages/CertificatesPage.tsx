import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, FileText, Maximize2, X } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { BrandLogo } from '@/components/BrandLogo';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { CERTIFICATE_GROUPS } from '@/data/certificates';
import extractedCertsRaw from '@/data/extractedCertificates.json';

type DomainName =
  | 'Data Structures & Algorithms (DSA)'
  | 'Full-Stack Web & Software Engineering'
  | 'Applied AI, Machine Learning & IoT'
  | 'Cybersecurity & Cloud Foundations'
  | 'Hackathons, Leadership & Community';

const DOMAIN_ORDER: DomainName[] = [
  'Data Structures & Algorithms (DSA)',
  'Full-Stack Web & Software Engineering',
  'Applied AI, Machine Learning & IoT',
  'Cybersecurity & Cloud Foundations',
  'Hackathons, Leadership & Community',
];

interface ExtractedCertItem {
  id: string;
  title: string;
  issuer: string;
  brandKey: string;
  domain: string;
  badge: string;
  url?: string;
  issued?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
  source?: string;
  isPdf: boolean;
}

const extractedCerts = extractedCertsRaw as ExtractedCertItem[];

function mapGroupCredentialToDomain(
  title: string,
  category: string,
  filterGroup: string
): DomainName {
  const combined = `${title} ${category} ${filterGroup}`.toLowerCase();
  if (
    filterGroup === 'Data Structures & Algorithms' ||
    combined.includes('dsa') ||
    combined.includes('algorithm') ||
    combined.includes('data structure')
  ) {
    return 'Data Structures & Algorithms (DSA)';
  }
  if (
    combined.includes('cyber') ||
    combined.includes('security') ||
    combined.includes('cloud') ||
    combined.includes('network')
  ) {
    return 'Cybersecurity & Cloud Foundations';
  }
  if (
    combined.includes('iot') ||
    combined.includes('ai') ||
    combined.includes('ml') ||
    combined.includes('machine learning') ||
    combined.includes('nlp')
  ) {
    return 'Applied AI, Machine Learning & IoT';
  }
  if (
    filterGroup === 'Hackathons & Community' ||
    combined.includes('ambassador') ||
    combined.includes('hackathon') ||
    combined.includes('nit') ||
    combined.includes('community')
  ) {
    return 'Hackathons, Leadership & Community';
  }
  return 'Full-Stack Web & Software Engineering';
}

type FilterOption = 'All' | DomainName;

export const CertificatesPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [previewItem, setPreviewItem] = useState<{
    title: string;
    subtitle: string;
    url?: string;
    isPdf?: boolean;
    detail?: string;
  } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const domainSections = useMemo(() => {
    return DOMAIN_ORDER.map((domain) => {
      const visualCerts = extractedCerts.filter((c) => c.domain === domain && Boolean(c.url));
      const externalCerts = extractedCerts.filter((c) => c.domain === domain && !c.url);
      const textCreds = CERTIFICATE_GROUPS.flatMap((group) =>
        group.credentials
          .filter(
            (cred) => mapGroupCredentialToDomain(cred.title, cred.category, cred.filterGroup) === domain
          )
          .map((cred) => ({
            ...cred,
            issuer: group.issuer,
            brandKey: group.brandKey,
          }))
      );

      const totalInDomain = visualCerts.length + externalCerts.length + textCreds.length;

      return {
        domain,
        visualCerts,
        externalCerts,
        textCreds,
        displayCount:
          domain === 'Data Structures & Algorithms (DSA)'
            ? `${Math.max(24, totalInDomain)} Credentials`
            : `${totalInDomain} Credentials`,
      };
    });
  }, []);

  const visibleSections = useMemo(() => {
    if (filter === 'All') return domainSections;
    return domainSections.filter((s) => s.domain === filter);
  }, [domainSections, filter]);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Verified Credentials Vault"
        titlePrefix="Certificates &"
        titleHighlight="Qualifications"
        description="Domain-organized archive of 50+ verified credentials across Data Structures & Algorithms (24), Full-Stack Engineering, Applied AI & IoT, Cybersecurity, and Hackathons — with real titles extracted directly from PDFs."
        breadcrumbLabel="Certificates"
        pattern="research"
      />

      <section className="page-container py-14 sm:py-16 space-y-10">
        {/* Summary Counters: 50+ Total & 24 DSA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            className="liquid-glass-card p-6 sm:p-7 flex items-center justify-between gap-4"
          >
            <div>
              <span className="block font-display text-4xl font-bold text-iris tabular-nums">
                50+
              </span>
              <span className="mt-1 block font-mono text-xs uppercase tracking-wider text-ink-secondary">
                Total Verified Certificates &amp; Credentials
              </span>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-iris/15 text-iris">
              <Award className="h-6 w-6" aria-hidden="true" />
            </span>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.06 }}
            className="liquid-glass-card p-6 sm:p-7 flex items-center justify-between gap-4"
          >
            <div>
              <span className="block font-display text-4xl font-bold text-amber tabular-nums">
                24
              </span>
              <span className="mt-1 block font-mono text-xs uppercase tracking-wider text-ink-secondary">
                Data Structures &amp; Algorithms (DSA) Certificates
              </span>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber/15 text-amber">
              <BrandLogo name="dsa" className="h-6 w-6" />
            </span>
          </motion.div>
        </div>

        {/* Domain Filter Pills (Horizontally scrollable on mobile) */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
          role="tablist"
          aria-label="Filter certificates by domain"
        >
          {(['All', ...DOMAIN_ORDER] as FilterOption[]).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`shrink-0 min-h-[40px] rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-espresso text-marigold'
                    : 'border border-hairline bg-surface text-ink-secondary hover:border-iris hover:text-ink-primary'
                }`}
              >
                {tab === 'All'
                  ? 'All Domains (50+)'
                  : tab === 'Data Structures & Algorithms (DSA)'
                  ? `${tab} (24)`
                  : tab}
              </button>
            );
          })}
        </div>

        {/* Domain Sections */}
        <div className="space-y-8">
          {visibleSections.map((section, secIdx) => (
            <motion.section
              key={section.domain}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: secIdx * 0.04 }}
              className="liquid-glass-card p-5 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-hairline pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-iris font-semibold">
                    Domain {String(secIdx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                    {section.domain}
                  </h2>
                </div>
                <span className="self-start sm:self-auto rounded-full bg-espresso px-3.5 py-1 font-mono text-xs font-semibold text-marigold">
                  {section.displayCount}
                </span>
              </div>

              {/* Visual / PDF Certificates extracted for this domain */}
              {section.visualCerts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {section.visualCerts.map((cert) => (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() =>
                        setPreviewItem({
                          title: cert.title,
                          subtitle: cert.issuer,
                          url: cert.url,
                          isPdf: cert.isPdf,
                        })
                      }
                      className="group text-left liquid-glass rounded-2xl overflow-hidden hover:border-iris transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div className="relative h-44 bg-surface-inset flex items-center justify-center overflow-hidden border-b border-hairline">
                        {cert.isPdf ? (
                          <div className="flex flex-col items-center gap-2 text-ink-secondary p-4 text-center">
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-2 shadow-sm border border-hairline">
                              <BrandLogo name={cert.brandKey} className="h-8 w-8" />
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-iris">
                              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Official PDF Certificate</span>
                            </span>
                          </div>
                        ) : (
                          <img
                            src={cert.url}
                            alt={cert.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        )}
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-espresso/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-marigold">
                          {cert.badge}
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-ink-primary shadow">
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="p-4 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-white p-0.5 border border-hairline">
                            <BrandLogo name={cert.brandKey} className="h-3.5 w-3.5" />
                          </span>
                          <span className="font-mono text-[11px] text-ink-secondary truncate">
                            {cert.issuer}
                          </span>
                        </div>
                        <h3 className="font-display text-sm font-bold text-ink-primary line-clamp-2 leading-snug">
                          {cert.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* LinkedIn & CodeChef Extracted Credentials in this domain */}
              {section.externalCerts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.externalCerts.map((cert) => (
                    <article
                      key={cert.id}
                      className="rounded-2xl border border-hairline bg-surface-inset/75 p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-iris/60 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white p-1 border border-hairline">
                              <BrandLogo name={cert.brandKey} className="h-4 w-4" />
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-iris font-semibold truncate">
                              {cert.issuer}
                            </span>
                          </div>
                          <span className="rounded-full bg-amber/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink-primary shrink-0">
                            {cert.issued || cert.badge}
                          </span>
                        </div>

                        <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary leading-snug">
                          {cert.title}
                        </h3>

                        {cert.credentialId && (
                          <p className="font-mono text-[10px] text-ink-secondary truncate">
                            ID: {cert.credentialId}
                          </p>
                        )}

                        {cert.skills && cert.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {cert.skills.slice(0, 4).map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {cert.credentialUrl && (
                        <div className="pt-2 border-t border-hairline">
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-iris hover:underline"
                          >
                            <span>Verify Credential</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {/* Verified Text Credentials in this domain */}
              {section.textCreds.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.textCreds.map((cred) => (
                    <article
                      key={cred.id}
                      className="rounded-2xl border border-hairline bg-surface-inset/75 p-5 flex flex-col justify-between gap-4 hover:border-iris/60 transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white p-1 border border-hairline">
                              <BrandLogo name={cred.brandKey} className="h-4 w-4" />
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-iris font-semibold">
                              {cred.issuer} · {cred.category}
                            </span>
                          </div>
                          <span className="rounded-full bg-amber/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-primary">
                            {cred.dateOrScore}
                          </span>
                        </div>

                        <h3 className="font-display text-base sm:text-lg font-bold text-ink-primary leading-snug">
                          {cred.title}
                        </h3>
                        <p className="text-sm text-ink-secondary leading-relaxed">{cred.detail}</p>
                      </div>

                      {cred.verifyUrl && (
                        <div className="pt-2 border-t border-hairline">
                          <a
                            href={cred.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-iris hover:underline"
                          >
                            <span>Verify Credential</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </motion.section>
          ))}
        </div>
      </section>

      {/* Full-Screen Lightbox for Images & PDFs */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-4xl liquid-glass rounded-[28px] overflow-hidden shadow-studio-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-espresso px-5 py-4 text-cream">
              <div className="min-w-0 pr-3">
                <span className="font-mono text-[11px] text-marigold uppercase tracking-wider">
                  {previewItem.subtitle}
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold truncate">
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream hover:bg-espresso-charcoal"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-surface p-4 flex items-center justify-center">
              {previewItem.isPdf && previewItem.url ? (
                <iframe
                  src={previewItem.url}
                  title={previewItem.title}
                  className="w-full h-[70dvh] rounded-xl border border-hairline"
                />
              ) : previewItem.url ? (
                <img
                  src={previewItem.url}
                  alt={previewItem.title}
                  className="max-h-[72dvh] w-full object-contain rounded-xl"
                />
              ) : (
                <p className="p-8 text-sm text-ink-secondary">{previewItem.detail}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <DarkCtaBanner />
    </div>
  );
};
