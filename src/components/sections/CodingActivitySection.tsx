// src/components/sections/CodingActivitySection.tsx
import React, { useState, useMemo } from 'react';
import { codingStats, codingProfiles, codolioProfileInfo, generateCodingHeatmapData } from '@/data/coding-activity';
import { HeatmapDay } from '@/data/types';
import { ExternalLink, Calendar, CheckCircle2, Terminal } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';

export const CodingActivitySection: React.FC = () => {
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);
  const [selectedYear, setSelectedYear] = useState<'2026' | '2025'>('2026');
  const { ref, isVisible } = useScrollReveal(0.08);

  const rawData = useMemo(() => generateCodingHeatmapData(), []);
  const solvedCount = useCountUp(codingStats.totalSolvedVerified, isVisible, 1200);

  // Group into weeks of 7 days
  const weeks = useMemo(() => {
    const res: HeatmapDay[][] = [];
    for (let i = 0; i < rawData.length; i += 7) {
      res.push(rawData.slice(i, i + 7));
    }
    return res;
  }, [rawData]);

  // Color intensities: cyan palette on pure black
  const getCellClass = (count: number) => {
    if (count === 0) return 'bg-[#121212] border border-[#1e1e1e]';
    if (count <= 2) return 'bg-cyan-950/70 border border-cyan-800/40';
    if (count <= 4) return 'bg-cyan-700/80 border border-cyan-600/60';
    return 'bg-cyan-400 border border-cyan-300 text-black';
  };

  const totalContributions = useMemo(() => {
    return rawData.reduce((acc, curr) => acc + curr.count, 0);
  }, [rawData]);

  return (
    <section id="activity" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="flex items-center gap-3">
          <span className="section-number">04</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Coding Activity</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="section-title">
              Algorithmic Practice & Contribution Matrix
            </h2>
            <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans pt-1">
              Documenting ongoing technical discipline across LeetCode, CodeChef, Codeforces, and competitive platforms.
            </p>
          </div>

          {/* Year selector & attribution */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-surface-1 border border-border text-muted-foreground">
              {codolioProfileInfo.source} Sourced
            </span>
            <div className="flex rounded-lg bg-surface-1 border border-border p-0.5 font-mono text-xs">
              <button
                type="button"
                onClick={() => setSelectedYear('2026')}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedYear === '2026'
                    ? 'bg-primary text-black font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                2026
              </button>
              <button
                type="button"
                onClick={() => setSelectedYear('2025')}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedYear === '2025'
                    ? 'bg-primary text-black font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                2025
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Heatmap Canvas */}
      <div
        className={`p-6 sm:p-8 rounded-xl bg-surface-1 border border-border/80 space-y-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Heatmap Meta Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="font-display text-base font-bold text-foreground">
              16-Week Consistency Timeline ({selectedYear})
            </span>
            <span className="font-mono text-xs text-primary font-semibold px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
              {totalContributions} logged events
            </span>
          </div>

          {/* Intensity Legend */}
          <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span>Less</span>
            <span className="w-3 h-3 rounded-[2px] bg-[#121212] border border-[#1e1e1e]" />
            <span className="w-3 h-3 rounded-[2px] bg-cyan-950/70 border border-cyan-800/40" />
            <span className="w-3 h-3 rounded-[2px] bg-cyan-700/80 border border-cyan-600/60" />
            <span className="w-3 h-3 rounded-[2px] bg-cyan-400 border border-cyan-300" />
            <span>More</span>
          </div>
        </div>

        {/* Heatmap Cells Canvas */}
        <div className="overflow-x-auto pb-3">
          <div className="min-w-[660px]">
            {/* Week Columns */}
            <div className="flex gap-1.5 justify-between">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5 flex-1">
                  {week.map((day, dIdx) => (
                    <button
                      key={day.date}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      onClick={() => setHoveredDay(day)}
                      aria-label={`${day.date}: ${day.count} problems solved`}
                      className={`h-4 w-full rounded-[3px] transition-all duration-150 hover:scale-125 hover:z-10 focus:outline-none focus:ring-1 focus:ring-primary ${getCellClass(
                        day.count
                      )}`}
                      style={{
                        animationDelay: `${(wIdx * 7 + dIdx) * 6}ms`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Time labels below */}
            <div className="flex justify-between items-center mt-3 font-mono text-[10px] text-muted-foreground px-1 border-t border-border/40 pt-2">
              <span>Past Quarter</span>
              <span>Mid-Cycle Verification</span>
              <span className="text-primary font-semibold">Current Week</span>
            </div>
          </div>
        </div>

        {/* Dynamic Detail Dock */}
        <div className="min-h-[38px] p-3 rounded-lg bg-black/60 border border-border/60 flex items-center justify-between text-xs font-mono">
          {hoveredDay ? (
            <div className="flex items-center justify-between w-full">
              <span className="text-foreground font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {new Date(hoveredDay.date).toLocaleDateString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="text-primary font-semibold">
                {hoveredDay.count} problems ({hoveredDay.details})
              </span>
            </div>
          ) : (
            <span className="text-muted-foreground text-[11px]">
              Hover over any cell in the matrix to inspect daily algorithmic submissions and platform distribution.
            </span>
          )}
        </div>
      </div>

      {/* Language Distribution & Verified Profiles Sub-Grid */}
      <div className="grid lg:grid-cols-12 gap-6 mt-6">
        {/* Language Breakdown */}
        <div className="lg:col-span-5 p-6 rounded-xl bg-surface-1 border border-border/80 space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="font-display text-base font-bold text-foreground">
              Applied Languages
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              1,000+ Total Problems
            </span>
          </div>

          <div className="space-y-3">
            {codingStats.languages?.map((lang) => (
              <div key={lang.language} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-foreground font-medium">{lang.language}</span>
                  <span className="text-muted-foreground">{lang.percentage}%</span>
                </div>
                <div className="h-1.5 w-full bg-black/60 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-700"
                    style={{ width: `${lang.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Coding Profiles */}
        <div className="lg:col-span-7 p-6 rounded-xl bg-surface-1 border border-border/80 space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="font-display text-base font-bold text-foreground">
              Verified Profiles & Platforms
            </span>
            <span className="font-mono text-xs text-primary">
              6 Active Registries
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {codingProfiles.map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-black/40 border border-border/60 hover:border-primary/40 hover:-translate-y-0.5 transition-all group"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-display text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                    {p.platform}
                  </span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors opacity-70" />
                </div>
                <p className="font-mono text-[11px] text-muted-foreground truncate">
                  {p.handle}
                </p>
                {p.rating && (
                  <p className="font-mono text-[10px] text-primary mt-1 font-semibold">
                    Rating: {p.rating}
                  </p>
                )}
                {p.solvedCount && (
                  <p className="font-mono text-[10px] text-muted-foreground/80">
                    Solved: {p.solvedCount}
                  </p>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
