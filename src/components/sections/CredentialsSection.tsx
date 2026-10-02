// src/components/sections/CredentialsSection.tsx
import React, { useState } from 'react';
import { certificates } from '@/data/certificates';
import { CertificateCategory, CertificateEntry } from '@/data/types';
import { MediaLightbox } from '@/components/modals/MediaLightbox';
import { Award, Search, ShieldCheck, CheckCircle2, ExternalLink, Eye } from 'lucide-react';

const categories: { id: CertificateCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'cloud', label: 'Cloud Architecture' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'ai-ml', label: 'AI & Machine Learning' },
  { id: 'programming', label: 'Programming' },
  { id: 'development', label: 'Software Development' },
  { id: 'hackathon', label: 'Hackathons' },
];

export const CredentialsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCert, setActiveCert] = useState<CertificateEntry | null>(null);

  const filteredCerts = certificates.filter((cert) => {
    const matchesCategory = selectedCategory === 'all' || cert.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="credentials" className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-2 mb-10">
        <div className="flex items-center gap-2">
          <span className="section-label">07 // Credential Vault</span>
          <span className="w-12 h-px bg-border" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          Verified Credentials & Proof
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Industry accreditations and national competition honors verified by institutions including IBM, NPTEL, GUVI/IIT-M, and NIT Trichy.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-8">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors border ${
                selectedCategory === c.id
                  ? 'bg-primary text-primary-foreground border-primary font-semibold'
                  : 'bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground border-border'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Instant Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search credentials..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs font-mono rounded-lg bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Credentials Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCerts.map((cert) => (
          <div
            key={cert.id}
            onClick={() => setActiveCert(cert)}
            className="workshop-card p-6 hover-tier-3 flex flex-col justify-between space-y-4 cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-2">
                <span className="font-mono text-xs text-primary font-semibold uppercase tracking-wider">
                  {cert.issuer}
                </span>
                {cert.achievementLevel && (
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-semibold flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    <span>{cert.achievementLevel}</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {cert.description}
              </p>
            </div>

            <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1.5 transition-colors">
                <Eye className="w-3.5 h-3.5" />
                <span>View Record</span>
              </span>
              <span className="font-mono text-xs text-primary">→</span>
            </div>
          </div>
        ))}
      </div>

      {filteredCerts.length === 0 && (
        <div className="p-12 text-center workshop-card border-dashed">
          <p className="font-mono text-xs text-muted-foreground">
            No credentials matched your search query in this category.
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
    </section>
  );
};
