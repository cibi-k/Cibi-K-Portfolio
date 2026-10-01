// src/components/sections/PracticeSection.tsx
import React from 'react';
import { codingStats, codingProfiles, codolioSyncInfo } from '@/data/coding-activity';
import { CodingHeatmap } from '@/components/practice/CodingHeatmap';
import { Code2, ExternalLink, Terminal, Flame, Award, CheckCircle, RefreshCw, ShieldAlert } from 'lucide-react';

export const PracticeSection: React.FC = () => {
  return (
    <section id="practice" className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-10">
        <div className="flex items-center gap-2">
          <span className="section-label">04 // Practice & Discipline</span>
          <span className="w-12 h-px bg-border" />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Algorithmic Craft & Volume
          </h2>
          {/* Codolio Data Source Attribution Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-1 border border-border font-mono text-xs text-muted-foreground self-start sm:self-auto">
            <RefreshCw className="w-3 h-3 text-primary animate-spin-slow" />
            <span>Source: <strong className="text-foreground">{codolioSyncInfo.source}</strong></span>
            <span>• Synced {codolioSyncInfo.lastSynced}</span>
          </div>
        </div>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Software engineering grounded in daily problem-solving rigor. Practicing data structures, algorithmic complexity, and mathematical optimization across global competitive platforms.
        </p>
      </div>

      {/* Aggregate Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Primary 1000+ Metric */}
        <div className="workshop-card p-5 space-y-1 border-primary/30 bg-gradient-to-br from-surface-2 to-primary/5">
          <span className="font-mono text-[11px] text-primary uppercase font-bold flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-primary" />
            Total Solved (Codolio)
          </span>
          <span className="font-serif text-3xl sm:text-4xl font-bold text-foreground block">
            {codingStats.totalSolvedVerified}+
          </span>
          <span className="font-mono text-[11px] text-muted-foreground block">
            Verified across competitive engines
          </span>
        </div>

        {/* CodeChef Rating */}
        <div className="workshop-card p-5 space-y-1">
          <span className="font-mono text-[11px] text-muted-foreground uppercase flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            CodeChef Division
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              {codingStats.codeChefRating}
            </span>
            <span className="font-mono text-sm text-primary font-bold">
              {codingStats.codeChefStars}
            </span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground block">
            Division 3 Contender
          </span>
        </div>

        {/* LeetCode Active */}
        <div className="workshop-card p-5 space-y-1">
          <span className="font-mono text-[11px] text-muted-foreground uppercase flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-primary" />
            LeetCode Practice
          </span>
          <span className="font-serif text-3xl sm:text-4xl font-bold text-foreground block">
            {codingStats.leetCodeSolved}+
          </span>
          <span className="font-mono text-[11px] text-muted-foreground block">
            Contest Active (1539 Rating)
          </span>
        </div>

        {/* Streak with Confirmation Notice */}
        <div className="workshop-card p-5 space-y-1">
          <span className="font-mono text-[11px] text-muted-foreground uppercase flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-rose-500" />
            Practice Streak
          </span>
          <div className="pt-1">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface-1 text-muted-foreground border border-border-subtle inline-flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-amber-500" />
              <span>CONTENT NEEDS CONFIRMATION</span>
            </span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground block pt-1">
            Awaiting exact live streak sync
          </span>
        </div>
      </div>

      {/* Workshop Heatmap Log */}
      <div className="mb-10">
        <CodingHeatmap />
      </div>

      {/* Language Breakdown & Platform Profiles Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Language Practice Distribution */}
        {codingStats.languages && (
          <div className="lg:col-span-4 workshop-card p-6 space-y-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                Language Allocation
              </h3>
              <p className="font-mono text-xs text-muted-foreground">
                Primary implementation languages for problem solving
              </p>
            </div>

            <div className="space-y-3 pt-1">
              {codingStats.languages.map((lang) => (
                <div key={lang.language} className="space-y-1">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-foreground font-medium">{lang.language}</span>
                    <span className="text-muted-foreground">{lang.percentage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-1 rounded-full overflow-hidden border border-border-subtle">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${lang.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-surface-1 text-xs text-muted-foreground font-mono">
              C++ dominates algorithmic competitions due to STL cache efficiency and sub-second execution speed.
            </div>
          </div>
        )}

        {/* Verified Platform Cards Grid */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <h3 className="font-serif text-lg font-bold text-foreground">
              Verified Practice Profiles
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              Official Competitive Records
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {codingProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="workshop-card p-4 hover-tier-3 flex items-center justify-between group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-base text-foreground group-hover:text-primary transition-colors">
                      {profile.platform}
                    </span>
                    {profile.badge && (
                      <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-surface-1 text-primary border border-border-subtle">
                        {profile.badge}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    <span>@{profile.handle}</span>
                    {profile.rating && <span> • {profile.rating} Rating</span>}
                    {profile.solvedCount && <span> • {profile.solvedCount}</span>}
                  </div>
                </div>

                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
