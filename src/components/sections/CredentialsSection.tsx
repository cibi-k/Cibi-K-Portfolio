// src/components/sections/CredentialsSection.tsx
import React, { useState } from 'react';
import { certificates } from '@/data/certificates';
import { CertificateEntry, CertificateCategory } from '@/data/types';
import { MediaLightbox } from '@/components/modals/MediaLightbox';
import { ShieldCheck, Search, Award, ExternalLink, Eye, FileText } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const categoryPills: { id: CertificateCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'programming', label: 'Programming' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'development', label: 'Software Dev' },
];

export const CredentialsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCert, setActiveCert] = useState<CertificateEntry | null>(null);
  const { ref, isVisible } = useScrollReveal(0.08);

  const filteredCerts = certificates.filter((cert) => {
    const matchesCat = selectedCategory === 'all' || cert.category === selectedCategory;
    const matchesSearch =
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="credentials" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="flex items-center gap-3">
          <span className="section-number">08</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Institutional Evidence</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="section-title">
              Credential Vault & Verified Records
            </h2>
            <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans pt-1">
              Curriculum certifications, top-tier exam standings, and verified hackathon credentials backed by physical and digital documentation.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search records..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-surface-1 border border-border text-xs font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categoryPills.map((pill) => {
          const isActive = selectedCategory === pill.id;
          return (
            <button
              key={pill.id}
              onClick={() => setSelectedCategory(pill.id)}
              className={`px-3 py-1 rounded-full font-mono text-xs transition-colors border ${
                isActive
                  ? 'bg-primary text-black font-semibold border-primary'
                  : 'bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground border-border'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Vault Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCerts.map((cert, idx) => (
          <div
            key={cert.id}
            onClick={() => setActiveCert(cert)}
            className={`p-5 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: `${(idx % 9) * 50}ms` }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">
                  {cert.issuer}
                </span>

                {cert.achievementLevel && (
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold flex items-center gap-1">
                    <Award className="w-3 h-3 text-amber-400" />
                    <span>{cert.achievementLevel}</span>
                  </span>
                )}
              </div>

              <div>
                <h4 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {cert.title}
                </h4>
                {cert.date && (
                  <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
                    {cert.date}
                  </p>
                )}
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {cert.description}
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-border/40 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1.5 transition-colors">
                <Eye className="w-3.5 h-3.5 text-primary" />
                <span>{cert.hasScan ? 'Inspect Scan' : 'View Record'}</span>
              </span>
              <span className="font-mono text-xs text-primary group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredCerts.length === 0 && (
        <div className="p-12 text-center rounded-xl bg-surface-1 border border-dashed border-border">
          <p className="font-mono text-xs text-muted-foreground">
            No credentials matched your search query in this category.
          </p>
        </div>
      )}

      {/* Media Lightbox for Certificate Scan */}
      <MediaLightbox
        open={Boolean(activeCert)}
        onOpenChange={(open) => !open && setActiveCert(null)}
        title={activeCert?.title || ''}
        issuer={activeCert?.issuer}
        description={activeCert?.description}
        verificationUrl={activeCert?.verificationUrl}
        imageSrc={activeCert?.scanUrl}
      />
    </section>
  );
};
