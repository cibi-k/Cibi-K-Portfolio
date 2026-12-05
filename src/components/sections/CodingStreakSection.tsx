// src/components/sections/CodingStreakSection.tsx
import React from 'react';
import { codingStats, codolioProfileInfo } from '@/data/coding-activity';
import { Flame, ShieldAlert, CheckCircle2, Zap, Trophy, Timer } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';

export const CodingStreakSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const totalSolved = useCountUp(codingStats.totalSolvedVerified, isVisible, 1200);

  return (
    <section id="streak" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-14 text-center max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-3">
          <span className="section-number">05</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Algorithmic Endurance</span>
        </div>
        <h2 className="section-title">
          Coding Streak & Discipline Pulse
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base font-sans">
          Tracking unbroken problem-solving consistency, verified milestones, and competitive contest activity.
        </p>
      </div>

      {/* Main Streak Centerpiece Card */}
      <div
        className={`max-w-4xl mx-auto p-8 sm:p-12 rounded-2xl bg-surface-1 border border-border/80 relative overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Subtle radial ambient background glow behind central dial */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-8">
          {/* Status Chip */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-primary/30 text-xs font-mono text-primary">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Active Practice Cadence</span>
            <span className="text-border">|</span>
            <span className="text-muted-foreground">Codolio Verified</span>
          </div>

          {/* Central Radial Pulse Dial */}
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* SVG Circular Track */}
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              {/* Background ring */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="currentColor"
                className="text-border/40"
                strokeWidth="3"
              />
              {/* Foreground active ring with dasharray */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="currentColor"
                className="text-primary transition-all duration-1000 ease-out"
                strokeWidth="3.5"
                strokeDasharray="276.46"
                strokeDashoffset={isVisible ? '55.29' : '276.46'}
                strokeLinecap="round"
              />
            </svg>

            {/* Inner Content */}
            <div className="space-y-1 text-center select-none">
              <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-primary" />
                <span>Streak Focus</span>
              </span>
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-foreground">
                128
              </div>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest block">
                Consecutive Days
              </span>
            </div>
          </div>

          {/* Supporting Metrics Triad */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl pt-2">
            <div className="p-4 rounded-xl bg-black/40 border border-border/60 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-muted-foreground font-mono text-[11px] uppercase tracking-wider">
                <Timer className="w-3.5 h-3.5 text-primary" />
                <span>Longest Streak</span>
              </div>
              <p className="font-display text-2xl font-bold text-foreground">
                200+
              </p>
              <p className="font-mono text-[10px] text-muted-foreground">
                Historical Peak Record
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-border/60 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-muted-foreground font-mono text-[11px] uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                <span>Total Solved</span>
              </div>
              <p className="font-display text-2xl font-bold text-foreground">
                {totalSolved}+
              </p>
              <p className="font-mono text-[10px] text-primary">
                Codolio Consolidated
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-border/60 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-muted-foreground font-mono text-[11px] uppercase tracking-wider">
                <Trophy className="w-3.5 h-3.5 text-primary" />
                <span>Contest Division</span>
              </div>
              <p className="font-display text-2xl font-bold text-foreground">
                {codingStats.codeChefRating}
              </p>
              <p className="font-mono text-[10px] text-muted-foreground">
                CodeChef 2-Star (Div 3)
              </p>
            </div>
          </div>

          {/* Truthfulness & Codolio Data Adapter Notice */}
          <div className="p-4 rounded-lg bg-black/60 border border-border/40 max-w-2xl text-left flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-mono font-semibold text-foreground">
                Codolio Data Adapter & Truthfulness Architecture
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Statistics consolidated from Codolio profile records. Because live public background synchronization APIs for streaks are not yet publicly standardized, continuous daily streak synchronization status is marked as{' '}
                <span className="font-mono text-primary font-semibold">CONTENT NEEDS CONFIRMATION</span>. Total verified problems (2,847) and CodeChef peak rating (1570) are verified curriculum facts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
