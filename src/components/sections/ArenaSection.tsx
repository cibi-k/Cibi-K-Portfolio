// src/components/sections/ArenaSection.tsx
import React from 'react';
import { hackathons } from '@/data/hackathons';
import { Trophy, Calendar, Presentation, Award, Users, ArrowUpRight } from 'lucide-react';

export const ArenaSection: React.FC = () => {
  return (
    <section id="arena" className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-2 mb-12">
        <div className="flex items-center gap-2">
          <span className="section-label">03 // Competitive Arenas</span>
          <span className="w-12 h-px bg-border" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          Hackathons & Pressure Builds
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Conceiving, architecting, and defending working software against national competition under tight 24-hour and single-day deadlines.
        </p>
      </div>

      {/* Hackathons Timeline / Grid */}
      <div className="space-y-6">
        {hackathons.map((h) => (
          <div
            key={h.id}
            className="workshop-card p-6 sm:p-8 hover-tier-3 flex flex-col md:flex-row md:items-start justify-between gap-6"
          >
            {/* Left: Event Details */}
            <div className="space-y-4 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 font-semibold flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{h.outcome.standing}</span>
                </span>

                <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{h.date}</span>
                </span>

                {h.teamName && (
                  <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{h.teamName}</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {h.name}
                </h3>
                <p className="font-mono text-xs text-primary font-medium mt-0.5">
                  {h.institution}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {h.description}
              </p>

              {/* Theme & Details Callout */}
              <div className="p-3 rounded-lg bg-surface-1/70 border border-border-subtle text-xs space-y-1">
                <p className="font-mono text-[11px] uppercase text-foreground font-semibold">
                  Challenge Theme: {h.theme}
                </p>
                <p className="text-muted-foreground">
                  {h.outcome.details}
                </p>
              </div>

              {/* Applied Technologies */}
              <div className="flex flex-wrap gap-1.5">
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

            {/* Right: Actions & Links */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0 md:min-w-[180px]">
              {h.presentationUrl && (
                <a
                  href={h.presentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-3 border border-border text-foreground font-mono text-xs font-medium transition-colors"
                >
                  <Presentation className="w-3.5 h-3.5 text-primary" />
                  <span>View Slide Deck</span>
                  <ArrowUpRight className="w-3 h-3 ml-auto opacity-70" />
                </a>
              )}

              {h.outcome.domainRank && (
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-center">
                  <span className="font-mono text-[10px] uppercase text-primary font-semibold block">
                    Domain Distinction
                  </span>
                  <span className="font-serif text-sm font-bold text-foreground mt-0.5 block">
                    {h.outcome.domainRank}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
