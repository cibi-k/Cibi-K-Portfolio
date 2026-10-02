// src/components/sections/ArenaSection.tsx
import React, { useState } from 'react';
import { hackathons } from '@/data/hackathons';
import { HackathonEntry } from '@/data/types';
import { MediaLightbox } from '@/components/modals/MediaLightbox';
import { Trophy, ExternalLink, Image, ChevronDown, ChevronUp, ShieldCheck, Presentation, Users } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const ArenaSection: React.FC = () => {
  const [selectedHackathon, setSelectedHackathon] = useState<HackathonEntry | null>(null);
  const [showArchive, setShowArchive] = useState(false);
  const { ref, isVisible } = useScrollReveal(0.08);

  const majorAchievements = hackathons.filter((h) => h.isMajorAchievement);
  const participationArchive = hackathons.filter((h) => !h.isMajorAchievement);

  return (
    <section id="arena" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-14">
        <div className="flex items-center gap-3">
          <span className="section-number">03</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Competitive Arenas & Hackathons</span>
        </div>
        <h2 className="section-title">
          National Hackathon Milestones & Evidence
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Intensive 24-hour sprint engineering and national ideathon finals evaluated by industry judges, academic researchers, and law enforcement agencies.
        </p>
      </div>

      {/* Primary Featured Honors Grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        {majorAchievements.map((h, idx) => {
          const isWinner = h.status === 'WINNER';
          const isTopPlacement = h.status === 'TOP PLACEMENT';

          return (
            <div
              key={h.id}
              className={`p-6 sm:p-7 rounded-xl bg-surface-1 border flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                isWinner
                  ? 'border-amber-500/40 bg-gradient-to-b from-amber-500/[0.03] to-surface-1'
                  : 'border-border/80 hover:border-primary/40'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Subtle top indicator bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-0.5 ${
                  isWinner ? 'bg-amber-400' : isTopPlacement ? 'bg-primary' : 'bg-border'
                }`}
              />

              <div className="space-y-4">
                {/* Status Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1.5 ${
                      isWinner
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : isTopPlacement
                        ? 'bg-primary/15 text-primary border border-primary/30'
                        : 'bg-surface-2 text-muted-foreground border border-border'
                    }`}
                  >
                    {isWinner && <Trophy className="w-3 h-3 text-amber-400" />}
                    <span>{h.status}</span>
                  </span>

                  <span className="font-mono text-xs text-muted-foreground">
                    {h.date}
                  </span>
                </div>

                {/* Event Name & Institution */}
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {h.name}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {h.institution}
                  </p>
                </div>

                {/* Verified Standing / Award Title */}
                <div className="p-3 rounded-lg bg-black/40 border border-border/60 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-primary font-semibold block">
                    Verified Standing
                  </span>
                  <p className="font-display text-sm font-bold text-foreground">
                    {h.outcome.awardTitle || h.outcome.standing}
                  </p>
                  {h.outcome.domainRank && (
                    <p className="font-mono text-xs text-primary/90 font-medium">
                      {h.outcome.domainRank}
                    </p>
                  )}
                </div>

                {/* Narrative Description */}
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {h.description}
                </p>

                {/* Applied Technologies */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {h.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-2 text-muted-foreground border border-border/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-4 border-t border-border/40 space-y-2">
                {h.presentationUrl && (
                  <a
                    href={h.presentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border text-foreground font-mono text-xs transition-colors"
                  >
                    <Presentation className="w-3.5 h-3.5 text-primary" />
                    <span>View Pitch Deck</span>
                    <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedHackathon(h)}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 font-mono text-xs font-semibold transition-colors"
                >
                  <Image className="w-3.5 h-3.5" />
                  <span>Evidence & Media ({h.media.gallery?.length || 0})</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Extended Participation Archive */}
      <div className="pt-2">
        <button
          onClick={() => setShowArchive(!showArchive)}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-1 hover:bg-surface-2 border border-border transition-colors group"
        >
          <div className="flex items-center gap-3 text-left">
            <span className="w-7 h-7 rounded-lg bg-surface-2 border border-border flex items-center justify-center font-mono text-xs text-primary font-bold">
              {participationArchive.length}
            </span>
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors">
                Extended Hackathon Participation Archive
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Additional competitive prototypes and national hackathon entries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <span>{showArchive ? 'Collapse' : 'Expand'}</span>
            {showArchive ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {showArchive && (
          <div className="mt-3 space-y-3 animate-fade-in">
            {participationArchive.map((h) => (
              <div
                key={h.id}
                className="p-5 rounded-xl bg-surface-1/60 border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-2 text-muted-foreground border border-border/60">
                      {h.status}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {h.date} • {h.institution}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-foreground">
                    {h.name}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                    {h.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedHackathon(h)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border font-mono text-xs text-foreground transition-colors"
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

      {/* Media Lightbox */}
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
