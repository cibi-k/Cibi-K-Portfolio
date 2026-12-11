import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Copy,
  FileText,
  Folder,
  FolderOpen,
  Maximize2,
  X,
} from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { BrandLogo } from '@/components/BrandLogo';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import {
  LiquidGlassTabs,
  OpticalGlassSheenCard,
  SplitConfirmButton,
} from '@/components/ui/OpticalGlassPrimitives';
import { CERTIFICATE_GROUPS } from '@/data/certificates';
import extractedCertsRaw from '@/data/extractedCertificates.json';

type DomainName =
  | 'Data Visualization & Analytics'
  | 'Data Structures & Algorithms (DSA)'
  | 'Full-Stack Web & Software Engineering'
  | 'Applied AI, Machine Learning & IoT'
  | 'Cybersecurity & Cloud Foundations'
  | 'Hackathons, Leadership & Community';

const DOMAIN_ORDER: DomainName[] = [
  'Data Structures & Algorithms (DSA)',
  'Full-Stack Web & Software Engineering',
  'Applied AI, Machine Learning & IoT',
  'Data Visualization & Analytics',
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

interface UnifiedCertRecord {
  id: string;
  title: string;
  issuer: string;
  brandKey: string;
  domain: DomainName;
  sourceFolder: string;
  badge: string;
  url?: string;
  issued?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
  detail?: string;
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
    combined.includes('looker') ||
    combined.includes('excelerate') ||
    combined.includes('visualization') ||
    combined.includes('analytics')
  ) {
    return 'Data Visualization & Analytics';
  }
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

function resolveSourceFolder(cert: ExtractedCertItem): string {
  if (cert.source === 'codechef-html') return 'CodeChef';
  if (cert.source === 'linkedin-html') return 'LinkedIn';
  if (cert.issuer.toLowerCase().includes('infosys')) return 'Infosys Springboard';
  if (cert.issuer.toLowerCase().includes('iit bombay')) return 'IIT Bombay Spoken Tutorial';
  if (cert.issuer.toLowerCase().includes('nptel')) return 'NPTEL (IIT)';
  if (cert.issuer.toLowerCase().includes('nit')) return 'NIT Tiruchirappalli';
  return cert.issuer || 'Local Archive';
}

export const CertificatesPage: React.FC = () => {
  const [groupMode, setGroupMode] = useState<'domain' | 'source'>('domain');
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [viewerItem, setViewerItem] = useState<UnifiedCertRecord | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const allRecords = useMemo<UnifiedCertRecord[]>(() => {
    const fromExtracted: UnifiedCertRecord[] = extractedCerts.map((c) => ({
      id: c.id,
      title: c.title,
      issuer: c.issuer,
      brandKey: c.brandKey,
      domain: (DOMAIN_ORDER.includes(c.domain as DomainName)
        ? c.domain
        : 'Full-Stack Web & Software Engineering') as DomainName,
      sourceFolder: resolveSourceFolder(c),
      badge: c.issued || c.badge,
      url: c.url,
      issued: c.issued,
      credentialId: c.credentialId,
      credentialUrl: c.credentialUrl,
      skills: c.skills,
      isPdf: c.isPdf,
    }));

    const fromManualGroups: UnifiedCertRecord[] = CERTIFICATE_GROUPS.flatMap((group) =>
      group.credentials.map((cred) => ({
        id: cred.id,
        title: cred.title,
        issuer: group.issuer,
        brandKey: group.brandKey,
        domain: mapGroupCredentialToDomain(cred.title, cred.category, cred.filterGroup),
        sourceFolder: group.issuer,
        badge: cred.dateOrScore,
        credentialUrl: cred.verifyUrl,
        detail: cred.detail,
        isPdf: false,
      }))
    );

    return [...fromExtracted, ...fromManualGroups];
  }, []);

  const folders = useMemo(() => {
    const map = new Map<string, UnifiedCertRecord[]>();

    if (groupMode === 'domain') {
      for (const d of DOMAIN_ORDER) {
        map.set(d, []);
      }
      for (const rec of allRecords) {
        const list = map.get(rec.domain) || [];
        list.push(rec);
        map.set(rec.domain, list);
      }
    } else {
      for (const rec of allRecords) {
        const list = map.get(rec.sourceFolder) || [];
        list.push(rec);
        map.set(rec.sourceFolder, list);
      }
    }

    return Array.from(map.entries())
      .filter(([, items]) => items.length > 0)
      .map(([name, items]) => ({
        name,
        items,
        leadBrand: items[0]?.brandKey || 'certificate',
        hasScans: items.some((i) => Boolean(i.url)),
      }));
  }, [allRecords, groupMode]);

  const openedFolder = useMemo(
    () => (activeFolder ? folders.find((f) => f.name === activeFolder) ?? null : null),
    [folders, activeFolder]
  );

  useEffect(() => {
    setActiveFolder(null);
  }, [groupMode]);

  useEffect(() => {
    if (!viewerItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewerItem]);

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Generalized Certificate Pipeline"
        titlePrefix="Certificates &"
        titleHighlight="Credentials"
        description="Automated multi-source ingestion pipeline unifying LinkedIn HTML exports, CodeChef certificates, and local PDF/image scans into browsable folders with in-app viewer inspection."
        breadcrumbLabel="Certificates"
        pattern="research"
      />

      <section className="page-container py-14 sm:py-16 space-y-10">
        {/* 3-Step Pipeline Visualization */}
        <div className="liquid-glass-card p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="rounded-2xl border border-hairline bg-surface-inset/70 p-4 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-iris/15 font-mono text-xs font-bold text-iris">
                01
              </span>
              <div className="min-w-0">
                <span className="block font-display text-sm font-bold text-ink-primary">
                  Ingest Sources
                </span>
                <span className="block font-mono text-[11px] text-ink-secondary truncate">
                  LinkedIn · CodeChef · Local PDFs &amp; Scans
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-inset/70 p-4 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber/20 font-mono text-xs font-bold text-amber">
                02
              </span>
              <div className="min-w-0">
                <span className="block font-display text-sm font-bold text-ink-primary">
                  Generalized Folders
                </span>
                <span className="block font-mono text-[11px] text-ink-secondary truncate">
                  {folders.length} Active Folders · {allRecords.length} Records
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-inset/70 p-4 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-iris/15 font-mono text-xs font-bold text-iris">
                03
              </span>
              <div className="min-w-0">
                <span className="block font-display text-sm font-bold text-ink-primary">
                  In-Viewer Inspection
                </span>
                <span className="block font-mono text-[11px] text-ink-secondary truncate">
                  Live PDF / Image Preview + Metadata
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Counters + Grouping Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="smoked-optical-glass rounded-2xl px-5 py-3 flex items-center gap-3">
              <Award className="h-5 w-5 text-iris" aria-hidden="true" />
              <div>
                <span className="font-display text-2xl font-bold text-iris tabular-nums">
                  {allRecords.length}+
                </span>
                <span className="ml-2 font-mono text-xs text-ink-secondary">
                  Total Verified Credentials
                </span>
              </div>
            </div>

            <div className="smoked-optical-glass rounded-2xl px-5 py-3 flex items-center gap-3">
              <BrandLogo name="dsa" className="h-5 w-5" />
              <div>
                <span className="font-display text-2xl font-bold text-amber tabular-nums">24+</span>
                <span className="ml-2 font-mono text-xs text-ink-secondary">
                  DSA &amp; Algorithms
                </span>
              </div>
            </div>
          </div>

          <LiquidGlassTabs
            layoutId="cert-folder-grouping"
            ariaLabel="Group certificate folders"
            value={groupMode}
            onChange={setGroupMode}
            options={[
              { id: 'domain', label: 'By Domain', count: DOMAIN_ORDER.length },
              { id: 'source', label: 'By Source / Issuer', count: folders.length },
            ]}
          />
        </div>

        {/* Folder Explorer OR Opened Folder Contents */}
        {!openedFolder ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {folders.map((folder, idx) => (
              <motion.button
                key={folder.name}
                type="button"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                onClick={() => setActiveFolder(folder.name)}
                className="text-left group"
              >
                <OpticalGlassSheenCard className="p-6 h-full flex flex-col justify-between gap-5 hover:border-iris/50">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-iris/12 text-iris border border-iris/25">
                        <Folder className="h-6 w-6 group-hover:hidden" aria-hidden="true" />
                        <FolderOpen className="h-6 w-6 hidden group-hover:block" aria-hidden="true" />
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 border border-hairline shadow-sm">
                        <BrandLogo name={folder.leadBrand} className="h-6 w-6" />
                      </span>
                    </div>

                    <span className="rounded-full bg-espresso px-3 py-1 font-mono text-xs font-bold text-marigold">
                      {folder.items.length}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-ink-primary group-hover:text-iris transition-colors">
                      {folder.name}
                    </h2>
                    <p className="font-mono text-[11px] text-ink-secondary">
                      {folder.hasScans ? 'Includes PDF / Image Scans · ' : ''}Click to open folder
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-hairline font-mono text-xs font-semibold text-iris">
                    <span>Open Folder</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </OpticalGlassSheenCard>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Folder Breadcrumb Header */}
            <div className="liquid-glass-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveFolder(null)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 font-mono text-xs font-semibold text-ink-primary hover:border-iris transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Folders</span>
                </button>
                <span className="font-mono text-xs text-ink-secondary">/</span>
                <h2 className="font-display text-lg sm:text-xl font-bold text-ink-primary truncate">
                  {openedFolder.name}
                </h2>
              </div>

              <span className="rounded-full bg-espresso px-3.5 py-1 font-mono text-xs font-bold text-marigold">
                {openedFolder.items.length} Certificates
              </span>
            </div>

            {/* Inside Folder Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {openedFolder.items.map((cert) => (
                <article
                  key={cert.id}
                  onClick={() => setViewerItem(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setViewerItem(cert);
                    }
                  }}
                  className="group cursor-pointer liquid-glass-card optical-sheen relative overflow-hidden flex flex-col justify-between hover:border-iris/60"
                >
                  {cert.url && (
                    <div className="relative h-40 bg-surface-inset flex items-center justify-center overflow-hidden border-b border-hairline">
                      {cert.isPdf ? (
                        <div className="flex flex-col items-center gap-2 text-ink-secondary p-4 text-center">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white p-2 shadow-sm border border-hairline">
                            <BrandLogo name={cert.brandKey} className="h-7 w-7" />
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-iris">
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Official PDF Scan</span>
                          </span>
                        </div>
                      ) : (
                        <img
                          src={cert.url}
                          alt={cert.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-ink-primary shadow">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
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
                          {cert.badge}
                        </span>
                      </div>

                      <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary leading-snug line-clamp-2">
                        {cert.title}
                      </h3>

                      {cert.credentialId && (
                        <p className="font-mono text-[10px] text-ink-secondary truncate">
                          ID: {cert.credentialId}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-hairline">
                      <span className="font-mono text-[11px] font-semibold text-iris">
                        Inspect in Viewer ↗
                      </span>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-secondary hover:text-iris"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Rich In-App Certificate Viewer Modal */}
      {viewerItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={viewerItem.title}
          onClick={() => setViewerItem(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[88dvh] flex flex-col liquid-glass rounded-[28px] overflow-hidden shadow-studio-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-espresso px-5 py-4 text-cream shrink-0">
              <div className="min-w-0 pr-3 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                  <BrandLogo name={viewerItem.brandKey} className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-marigold uppercase tracking-wider truncate">
                    {viewerItem.issuer} · {viewerItem.domain}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold truncate">
                    {viewerItem.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewerItem(null)}
                aria-label="Close certificate viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream hover:bg-espresso-charcoal"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 bg-surface/90">
              {viewerItem.url && (
                <div className="rounded-2xl overflow-hidden border border-hairline bg-surface-inset flex items-center justify-center">
                  {viewerItem.isPdf ? (
                    <iframe
                      src={viewerItem.url}
                      title={viewerItem.title}
                      className="w-full h-[55dvh]"
                    />
                  ) : (
                    <img
                      src={viewerItem.url}
                      alt={viewerItem.title}
                      className="max-h-[55dvh] w-full object-contain"
                    />
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="rounded-xl border border-hairline bg-surface-inset p-3">
                  <span className="block text-[10px] uppercase text-ink-secondary">Issuer</span>
                  <span className="font-bold text-ink-primary">{viewerItem.issuer}</span>
                </div>
                <div className="rounded-xl border border-hairline bg-surface-inset p-3">
                  <span className="block text-[10px] uppercase text-ink-secondary">
                    Issued / Honor
                  </span>
                  <span className="font-bold text-ink-primary">
                    {viewerItem.issued || viewerItem.badge}
                  </span>
                </div>
                <div className="rounded-xl border border-hairline bg-surface-inset p-3">
                  <span className="block text-[10px] uppercase text-ink-secondary">
                    Credential ID
                  </span>
                  <span className="font-bold text-ink-primary truncate block">
                    {viewerItem.credentialId || 'Verified Archive'}
                  </span>
                </div>
              </div>

              {viewerItem.detail && (
                <p className="text-sm text-ink-secondary leading-relaxed">{viewerItem.detail}</p>
              )}

              {viewerItem.skills && viewerItem.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {viewerItem.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-hairline bg-surface-inset px-3 py-1 font-mono text-[11px] text-ink-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-hairline">
                <div className="flex flex-wrap gap-2">
                  {viewerItem.credentialId && (
                    <SplitConfirmButton
                      idleLabel="Copy ID"
                      confirmedLabel="Copied ID"
                      icon={<Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                      onAction={() => navigator.clipboard.writeText(viewerItem.credentialId!)}
                    />
                  )}
                  {(viewerItem.credentialUrl || viewerItem.url) && (
                    <a
                      href={viewerItem.credentialUrl || viewerItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-espresso px-4 font-mono text-xs font-bold text-marigold hover:bg-espresso-charcoal"
                    >
                      <span>{viewerItem.credentialUrl ? 'Verify Online' : 'Open File'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <DarkCtaBanner />
    </div>
  );
};
