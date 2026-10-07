// src/pages/ArenaIndexPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { hackathons } from '@/data/hackathons';
import { HackathonEntry } from '@/data/types';
import { MediaLightbox } from '@/components/modals/MediaLightbox';
import { Trophy, ExternalLink, Image, Presentation, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FloatingMediaPiece } from '@/components/media/FloatingMediaPiece';

export const ArenaIndexPage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);
  const [selectedHackathon, setSelectedHackathon] = useState<HackathonEntry | null>(null);

  const majorAchievements = hackathons.filter((h) => h.isMajorAchievement);
  const participationArchive = hackathons.filter((h) => !h.isMajorAchievement);

  return (
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-32 section-container">
        {/* Header */}
        <div className="space-y-4 mb-14 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 02 COMPETITIVE ARENA</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              National Hackathons
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            Competitive Arenas & Hackathon Milestones
          </h1>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed">
            High-intensity 24-hour sprint engineering, national ideathons, and technical defense sessions before university panels, tech researchers, and cyber law enforcement.
          </p>
        </div>

        {/* Floating Real Photographic Evidence Cluster */}
        <div className="grid sm:grid-cols-3 gap-5 mb-16">
          <FloatingMediaPiece
            src="/media/kpr-hackathon/winner-certificate.jpg"
            alt="KPR TechRaga 1st Prize Winner Certificate"
            caption="KPR Hackathon 1st Prize Winner Certificate"
            tag="1st Prize Winner"
            motionVariant="slow"
            onClick={() => setSelectedHackathon(majorAchievements[0])}
          />
          <FloatingMediaPiece
            src="/media/kpr-hackathon/team-award-photo.jpg"
            alt="KPR Winning Team with Certificate"
            caption="KPR Winning Team Felicitation Photo"
            tag="Team Trophy"
            motionVariant="reverse"
            onClick={() => setSelectedHackathon(majorAchievements[0])}
          />
          <FloatingMediaPiece
            src="/media/nit-trichy/nit-trichy-certificate.jpg"
            alt="NIT Trichy AI For ALL Ideathon Finalist Certificate"
            caption="NIT Trichy Official Finalist Certificate"
            tag="Top 55 Finals"
            motionVariant="drift"
            onClick={() => setSelectedHackathon(majorAchievements[2])}
          />
        </div>

        {/* Featured Arena Honors Cards */}
        <div className="space-y-8 mb-16">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Major Hackathon Milestones
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">
            {majorAchievements.map((h, idx) => {
              const isWinner = h.status === 'WINNER';
              const isTopPlacement = h.status === 'TOP PLACEMENT';

              return (
                <article
                  key={h.id}
                  className={`p-7 rounded-2xl bg-[#060609] border flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                    isWinner
                      ? 'border-amber-500/40 bg-gradient-to-b from-amber-500/[0.04] to-[#060609]'
                      : 'border-border/80 hover:border-primary/50'
                  } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-0.5 ${
                      isWinner ? 'bg-amber-400' : isTopPlacement ? 'bg-primary' : 'bg-border'
                    }`}
                  />

                  <div className="space-y-4">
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

                    <div className="space-y-1">
                      <Link
                        to={`/arena/${h.id}`}
                        className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between"
                      >
                        <span>{h.name}</span>
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                      <p className="font-mono text-xs text-muted-foreground">
                        {h.institution}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-black/60 border border-border/60 space-y-1">
                      <span className="font-mono text-[10px] uppercase text-primary font-semibold block">
                        Verified Standing
                      </span>
                      <p className="font-display text-sm font-bold text-foreground">
                        {h.outcome.awardTitle || h.outcome.standing}
                      </p>
                      {h.outcome.domainRank && (
                        <p className="font-mono text-xs text-primary font-medium">
                          {h.outcome.domainRank}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {h.description}
                    </p>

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

                  <div className="pt-6 mt-4 border-t border-border/40 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to={`/arena/${h.id}`}
                        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border text-foreground font-mono text-xs transition-colors"
                      >
                        <span>Full Record</span>
                        <span>→</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelectedHackathon(h)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 font-mono text-xs font-semibold transition-colors"
                      >
                        <Image className="w-3.5 h-3.5" />
                        <span>Media ({h.media.gallery?.length || 0})</span>
                      </button>
                    </div>

                    {h.presentationUrl && (
                      <a
                        href={h.presentationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-black/40 hover:bg-surface-2 border border-border text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
                      >
                        <Presentation className="w-3.5 h-3.5 text-primary" />
                        <span>Pitch Deck</span>
                        <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Participation Archive */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Extended Participation Archive
          </h2>

          <div className="space-y-4">
            {participationArchive.map((h) => (
              <div
                key={h.id}
                className="p-6 rounded-2xl bg-surface-1 border border-border/70 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface-2 text-muted-foreground border border-border/60">
                      {h.status}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {h.date} • {h.institution}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {h.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl font-sans">
                    {h.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    to={`/arena/${h.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border font-mono text-xs text-foreground transition-colors"
                  >
                    <span>View Record</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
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
      </div>
    </WorkshopShell>
  );
};
