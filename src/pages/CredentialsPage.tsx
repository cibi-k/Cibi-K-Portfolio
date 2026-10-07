// src/pages/CredentialsPage.tsx
import React, { useState } from 'react';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { certificates } from '@/data/certificates';
import { CertificateEntry, CertificateCategory } from '@/data/types';
import { MediaLightbox } from '@/components/modals/MediaLightbox';
import { Search, Award, Eye, ExternalLink, ShieldCheck, Filter } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FloatingMediaPiece } from '@/components/media/FloatingMediaPiece';

const categories: { id: CertificateCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'programming', label: 'Programming' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'development', label: 'Software Dev' },
];

export const CredentialsPage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);
  const [selectedCat, setSelectedCat] = useState<CertificateCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [activeCert, setActiveCert] = useState<CertificateEntry | null>(null);

  const filtered = certificates.filter((c) => {
    const matchCat = selectedCat === 'all' || c.category === selectedCat;
    const matchQuery =
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.issuer.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-32 section-container">
        {/* Header */}
        <div className="space-y-4 mb-14 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 06 CREDENTIAL VAULT</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Verified Documents
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
                Credential Vault & Documentation
              </h1>
              <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed pt-2">
                Certified industry examinations, top-rank credentials, and verified hackathon winner certificates backed by authenticated scans and institutional verification IDs.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72 shrink-0">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search credentials..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-1 border border-border text-xs font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3 py-1 rounded-full font-mono text-xs transition-colors border ${
                  selectedCat === cat.id
                    ? 'bg-primary text-white border-primary font-semibold'
                    : 'bg-surface-1 text-muted-foreground border-border hover:text-foreground'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Floating Asymmetric Certificate Scans */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          <FloatingMediaPiece
            src="/media/kpr-hackathon/winner-certificate.jpg"
            alt="KPR TechRaga Winner 1st Prize Certificate"
            caption="1st Prize Winner Certificate — KPR Hackathon TechRaga'26 (Sustainability)"
            tag="Hackathon Award"
            motionVariant="slow"
            onClick={() => setActiveCert(certificates.find((c) => c.id === 'cert-kpr-hackathon-winner') || null)}
          />
          <FloatingMediaPiece
            src="/media/nit-trichy/nit-trichy-certificate.jpg"
            alt="NIT Trichy AI For ALL Ideathon Finalist Certificate"
            caption="NIT Trichy AI For ALL Ideathon — Official Certificate of Participation"
            tag="National Finalist"
            motionVariant="reverse"
            onClick={() => setActiveCert(certificates.find((c) => c.id === 'cert-nit-trichy-ideathon') || null)}
          />
        </div>

        {/* Credentials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert, idx) => (
            <article
              key={cert.id}
              onClick={() => setActiveCert(cert)}
              className={`p-6 rounded-2xl bg-[#060609] border border-border/80 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${(idx % 9) * 50}ms` }}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                    {cert.issuer}
                  </span>

                  {cert.achievementLevel && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold flex items-center gap-1">
                      <Award className="w-3 h-3 text-amber-400" />
                      <span>{cert.achievementLevel}</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  {cert.date && (
                    <p className="font-mono text-[11px] text-muted-foreground mt-0.5">
                      {cert.date}
                    </p>
                  )}
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 font-sans">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1.5 transition-colors">
                  <Eye className="w-3.5 h-3.5 text-primary" />
                  <span>{cert.hasScan ? 'Inspect Original Scan' : 'View Record'}</span>
                </span>
                <span className="text-primary font-semibold group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="p-16 text-center rounded-2xl bg-surface-1 border border-dashed border-border">
            <p className="font-mono text-xs text-muted-foreground">
              No matching credentials found for query "{query}".
            </p>
          </div>
        )}

        {/* Media Lightbox */}
        <MediaLightbox
          open={Boolean(activeCert)}
          onOpenChange={(open) => !open && setActiveCert(null)}
          title={activeCert?.title || ''}
          issuer={activeCert?.issuer}
          description={activeCert?.description}
          verificationUrl={activeCert?.verificationUrl}
          imageSrc={activeCert?.scanUrl}
        />
      </div>
    </WorkshopShell>
  );
};
