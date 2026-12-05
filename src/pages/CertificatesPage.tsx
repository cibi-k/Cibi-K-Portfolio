import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, FileText, Maximize2, X } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { BrandLogo } from '@/components/BrandLogo';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { CERTIFICATE_GROUPS, CertificateFilterCategory } from '@/data/certificates';

const globCertFiles = import.meta.glob(
  '/public/images/certificates/**/*.{png,jpg,jpeg,webp,pdf}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

interface DiscoveredCertFile {
  id: string;
  title: string;
  folder: string;
  url: string;
  isPdf: boolean;
  isDsa: boolean;
}

type FilterOption = 'All' | CertificateFilterCategory;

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

  const discoveredFiles = useMemo<DiscoveredCertFile[]>(() => {
    return Object.entries(globCertFiles)
      .map(([rawPath, resolvedUrl]) => {
        const relative = rawPath.replace(/^\/public\/images\/certificates\//, '');
        const parts = relative.split('/');
        const filename = parts.pop() ?? rawPath;
        const folder = parts.length > 0 ? parts.join(' / ') : 'General';
        const lower = relative.toLowerCase();
        const url =
          typeof resolvedUrl === 'string'
            ? resolvedUrl.replace(/^\/public/, '')
            : rawPath.replace(/^\/public/, '');
        const cleanTitle = filename
          .replace(/\.[^.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

        return {
          id: `file-${relative}`,
          title: cleanTitle,
          folder,
          url,
          isPdf: lower.endsWith('.pdf'),
          isDsa: lower.includes('dsa') || lower.includes('data-structure') || lower.includes('algorithm'),
        };
      })
      .sort((a, b) => a.folder.localeCompare(b.folder) || a.title.localeCompare(b.title));
  }, []);

  const filteredGroups = useMemo(() => {
    if (filter === 'All') return CERTIFICATE_GROUPS;
    return CERTIFICATE_GROUPS.map((g) => ({
      ...g,
      credentials: g.credentials.filter((c) => c.filterGroup === filter),
    })).filter((g) => g.credentials.length > 0);
  }, [filter]);

  const filteredFiles = useMemo(() => {
    if (filter === 'All') return discoveredFiles;
    if (filter === 'Data Structures & Algorithms') return discoveredFiles.filter((f) => f.isDsa);
    if (filter === 'Hackathons & Community') {
      return discoveredFiles.filter(
        (f) =>
          f.title.toLowerCase().includes('hack') ||
          f.title.toLowerCase().includes('google') ||
          f.title.toLowerCase().includes('gdg') ||
          f.title.toLowerCase().includes('nit')
      );
    }
    return discoveredFiles.filter((f) => !f.isDsa);
  }, [discoveredFiles, filter]);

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
        description="Recursive archive of 50+ verified certificates across Data Structures & Algorithms, Infosys Springboard, IIT NPTEL Elite honors, IIT Bombay 100/100 scores, and community leadership."
        breadcrumbLabel="Certificates"
        pattern="research"
      />

      <section className="page-container py-14 sm:py-16 space-y-10">
        {/* Summary Counters: 50+ Total & 24 DSA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="ios-glass-card p-6 sm:p-7 flex items-center justify-between gap-4">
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
          </div>

          <div className="ios-glass-card p-6 sm:p-7 flex items-center justify-between gap-4">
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
          </div>
        </div>

        {/* Filter Pills (Horizontally scrollable on mobile) */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
          role="tablist"
          aria-label="Filter certificates by category"
        >
          {(
            [
              { key: 'All', label: 'All Certificates (50+)' },
              { key: 'Data Structures & Algorithms', label: 'Data Structures & Algorithms (24)' },
              { key: 'Hackathons & Community', label: 'Hackathons & Community' },
              { key: 'Core Tech & Academic', label: 'Core Tech & Academic' },
            ] as { key: FilterOption; label: string }[]
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`shrink-0 min-h-[40px] rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-espresso text-marigold'
                    : 'border border-hairline bg-surface text-ink-secondary hover:border-iris hover:text-ink-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Recursively Auto-Discovered Certificate Files from public/images/certificates/** */}
        {filteredFiles.length > 0 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-ink-primary">
                Certificate Scans &amp; <span className="text-amber">Documents</span>
              </h2>
              <span className="font-mono text-xs text-ink-secondary">
                {filteredFiles.length} file{filteredFiles.length === 1 ? '' : 's'} loaded recursively
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFiles.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={() =>
                    setPreviewItem({
                      title: file.title,
                      subtitle: file.folder,
                      url: file.url,
                      isPdf: file.isPdf,
                    })
                  }
                  className="group text-left tech-card overflow-hidden hover:border-iris"
                >
                  <div className="relative h-48 bg-surface-inset flex items-center justify-center overflow-hidden border-b border-hairline">
                    {file.isPdf ? (
                      <div className="flex flex-col items-center gap-2 text-ink-secondary">
                        <FileText className="h-10 w-10 text-iris" aria-hidden="true" />
                        <span className="font-mono text-xs">PDF Certificate</span>
                      </div>
                    ) : (
                      <img
                        src={file.url}
                        alt={file.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-espresso/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-marigold">
                      {file.folder}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-ink-primary shadow">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-sm font-bold text-ink-primary truncate">
                      {file.title}
                    </h3>
                    <span className="mt-1 block font-mono text-[11px] text-iris">
                      Click to inspect
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Categorized Credential Groups */}
        <div className="space-y-8">
          {filteredGroups.map((group, groupIdx) => (
            <motion.div
              key={group.issuer}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: groupIdx * 0.04 }}
              className="ios-glass-card p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-5">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/95 p-2 shadow-sm border border-hairline">
                    <BrandLogo name={group.brandKey} className="h-8 w-8" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                      {group.issuer}
                    </h2>
                    <p className="font-mono text-xs text-ink-secondary mt-0.5">{group.tagline}</p>
                  </div>
                </div>

                <span className="self-start sm:self-auto rounded-full bg-espresso px-3.5 py-1 font-mono text-xs font-semibold text-marigold">
                  {group.credentials.length}{' '}
                  {group.credentials.length === 1 ? 'Credential' : 'Credentials'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {group.credentials.map((cred) => (
                  <article
                    key={cred.id}
                    className="tech-card p-5 flex flex-col justify-between gap-4 hover:border-iris/60"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-iris font-semibold">
                          {cred.category}
                        </span>
                        <span className="rounded-full bg-amber/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-primary">
                          {cred.dateOrScore}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-ink-primary leading-snug">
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
            </motion.div>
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
            className="w-full max-w-4xl ios-glass rounded-[28px] overflow-hidden shadow-studio-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-espresso px-5 py-4 text-cream">
              <div>
                <span className="font-mono text-[11px] text-marigold uppercase tracking-wider">
                  {previewItem.subtitle}
                </span>
                <h3 className="font-display text-lg font-bold">{previewItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream hover:bg-espresso-charcoal"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-surface p-4 flex items-center justify-center">
              {previewItem.isPdf && previewItem.url ? (
                <iframe
                  src={previewItem.url}
                  title={previewItem.title}
                  className="w-full h-[70vh] rounded-xl border border-hairline"
                />
              ) : previewItem.url ? (
                <img
                  src={previewItem.url}
                  alt={previewItem.title}
                  className="max-h-[72vh] w-full object-contain rounded-xl"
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
