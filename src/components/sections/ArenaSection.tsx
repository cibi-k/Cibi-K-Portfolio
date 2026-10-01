// src/components/sections/ArenaSection.tsx
import React, { useState } from 'react';
import { hackathons } from '@/data/hackathons';
import { HackathonEntry } from '@/data/types';
import { MediaLightbox } from '@/components/modals/MediaLightbox';
import {
  Trophy,
  Calendar,
  Presentation,
  Award,
  Users,
  ArrowUpRight,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Image,
  ExternalLink,
} from 'lucide-react';

export const ArenaSection: React.FC = () => {
  const [selectedHackathon, setSelectedHackathon] = useState<HackathonEntry | null>(null);
  const [showArchive, setShowArchive] = useState(false);

  const majorAchievements = hackathons.filter((h) => h.isMajorAchievement);
  const participationArchive = hackathons.filter((h) => !h.isMajorAchievement);

  const getStatusBadge = (status: HackathonEntry['status']) => {
    switch (status) {
      case 'WINNER':
        return (
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/40 font-bold flex items-center gap-1.5 shadow-sm">
            <Trophy className="w-3.5 h-3.5" />
            <span>WINNER</span>
          </span>
        );
      case 'TOP PLACEMENT':
        return (
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30 font-semibold flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            <span>TOP PLACEMENT & FINALIST</span>
          </span>
        );
      case 'RESULT NEEDS CONFIRMATION':
        return (
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-surface-1 text-muted-foreground border border-border-subtle flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
            <span>RESULT NEEDS CONFIRMATION</span>
          </span>
        );
      default:
        return (
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-surface-1 text-muted-foreground border border-border-subtle">
            {status}
          </span>
        );
    }
  };

  return (
    <section id="arena" className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-2 mb-12">
        <div className="flex items-center gap-2">
          <span className="section-label">03 // Arena & Accolades</span>
          <span className="w-12 h-px bg-border" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          Major Achievements & Pressure Builds
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Conceiving, architecting, and defending working software against national competition under tight 24-hour and single-day deadlines.
        </p>
      </div>

      {/* ================================================== */}
      {/* 1. MAJOR ACHIEVEMENTS SHOWCASE */}
      {/* ================================================== */}
      <div className="space-y-6 mb-12">
        <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
            Featured Competitions & Laurels
          </h3>
          <span className="font-mono text-[11px] text-muted-foreground">
            Top Institutional Honors
          </span>
        </div>

        <div className="grid gap-6">
          {majorAchievements.map((h) => {
            const isWinner = h.status === 'WINNER';
            return (
              <div
                key={h.id}
                className={`workshop-card p-6 sm:p-8 hover-tier-3 flex flex-col lg:flex-row lg:items-start justify-between gap-6 transition-all duration-300 ${
                  isWinner
                    ? 'border-amber-500/30 bg-gradient-to-br from-surface-2 via-surface-2 to-amber-500/5 shadow-md'
                    : ''
                }`}
              >
                {/* Left: Event & Project Details */}
                <div className="space-y-4 max-w-3xl">
                  {/* Status & Metadata Bar */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {getStatusBadge(h.status)}

                    <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>{h.date}</span>
                    </span>

                    {h.duration && (
                      <span className="font-mono text-xs text-muted-foreground">
                        • {h.duration}
                      </span>
                    )}

                    {h.teamName && (
                      <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>{h.teamName}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Organization */}
                  <div className="space-y-1">
                    <h4 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                      {h.name}
                    </h4>
                    <p className="font-mono text-xs text-primary font-medium">
                      Host Institution: {h.institution}
                    </p>
                  </div>

                  {/* Narrative Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {h.description}
                  </p>

                  {/* Outcome / Result Box */}
                  <div className="p-3.5 rounded-lg bg-surface-1/80 border border-border-subtle text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase text-foreground font-semibold">
                        Challenge Focus: {h.theme}
                      </span>
                      {h.outcome.standing && (
                        <span className="font-mono text-[11px] font-bold text-primary">
                          {h.outcome.standing}
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {h.outcome.details}
                    </p>
                  </div>

                  {/* Applied Technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {h.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-1 text-muted-foreground border border-border-subtle"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Media & Presentation CTA */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 lg:min-w-[200px]">
                  {/* Presentation Link */}
                  {h.presentationUrl && (
                    <a
                      href={h.presentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-3 border border-border text-foreground font-mono text-xs font-medium transition-colors"
                    >
                      <Presentation className="w-3.5 h-3.5 text-primary" />
                      <span>View Slide Deck</span>
                      <ExternalLink className="w-3 h-3 ml-auto opacity-70" />
                    </a>
                  )}

                  {/* Media / Proof Trigger */}
                  <button
                    type="button"
                    onClick={() => setSelectedHackathon(h)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 font-mono text-xs font-semibold transition-colors"
                  >
                    <Image className="w-3.5 h-3.5" />
                    <span>Evidence & Media</span>
                  </button>

                  {/* Domain Rank Callout if available */}
                  {h.outcome.domainRank && (
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-center mt-1">
                      <span className="font-mono text-[10px] uppercase text-primary font-semibold block">
                        Category Award
                      </span>
                      <span className="font-serif text-sm font-bold text-foreground mt-0.5 block">
                        {h.outcome.domainRank}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================================================== */}
      {/* 2. HACKATHON PARTICIPATION ARCHIVE */}
      {/* ================================================== */}
      <div className="pt-2">
        <button
          onClick={() => setShowArchive(!showArchive)}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-1 hover:bg-surface-2 border border-border transition-colors group"
        >
          <div className="flex items-center gap-3 text-left">
            <span className="w-8 h-8 rounded-lg bg-surface-2 border border-border-subtle flex items-center justify-center font-mono text-xs text-primary font-bold">
              {participationArchive.length}
            </span>
            <div>
              <p className="font-serif text-base font-bold text-foreground group-hover:text-primary transition-colors">
                Extended Hackathon Participation Archive
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Additional competitive prototypes and national hackathon entries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <span>{showArchive ? 'Collapse Archive' : 'Expand Archive'}</span>
            {showArchive ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {showArchive && (
          <div className="mt-4 space-y-4 animate-fade-in">
            {participationArchive.map((h) => (
              <div
                key={h.id}
                className="workshop-card p-5 hover-tier-2 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-1 text-muted-foreground border border-border-subtle">
                      {h.status}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {h.date} • {h.institution}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-foreground">
                    {h.name}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                    {h.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start md:self-center">
                  <button
                    type="button"
                    onClick={() => setSelectedHackathon(h)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-3 border border-border font-mono text-xs text-foreground transition-colors"
                  >
                    <Image className="w-3.5 h-3.5 text-primary" />
                    <span>Evidence</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Media & Evidence Lightbox Modal */}
      <MediaLightbox
        open={Boolean(selectedHackathon)}
        onOpenChange={(open) => !open && setSelectedHackathon(null)}
        title={selectedHackathon?.name || ''}
        issuer={selectedHackathon?.institution}
        description={
          selectedHackathon?.media.mediaPlaceholderNote ||
          selectedHackathon?.outcome.details ||
          'Verified hackathon milestone documented in curriculum records.'
        }
        verificationUrl={selectedHackathon?.presentationUrl}
        mediaItems={selectedHackathon?.media.gallery}
      />
    </section>
  );
};
