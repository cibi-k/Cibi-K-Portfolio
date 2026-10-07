// src/pages/CodingPage.tsx
import React from 'react';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { CodingActivitySection } from '@/components/sections/CodingActivitySection';
import { CodingStreakSection } from '@/components/sections/CodingStreakSection';
import { codingStats, codingProfiles, codolioProfileInfo } from '@/data/coding-activity';
import { ExternalLink, Terminal, ShieldAlert, Award } from 'lucide-react';

export const CodingPage: React.FC = () => {
  return (
    <WorkshopShell>
      <div className="pt-28 pb-32">
        {/* Page Header */}
        <div className="section-container border-b border-border/70 pb-12">
          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-primary font-semibold">// 03 ALGORITHMIC DISCIPLINE</span>
              <span className="w-10 h-px bg-border" />
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                Data & Activity
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
              Continuous Problem Solving & Coding Matrix
            </h1>

            <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed">
              Tracking over 1,000+ problems solved across competitive registries including LeetCode, CodeChef, Codeforces, and HackerRank. Rigorous algorithmic consistency built over years of daily practice.
            </p>
          </div>
        </div>

        {/* 1. SEPARATE CODING STREAK COMPONENT (Dominant Central Dial) */}
        <CodingStreakSection />

        {/* 2. SEPARATE CONTRIBUTION HEATMAP COMPONENT */}
        <CodingActivitySection />

        {/* 3. VERIFIED CODING PROFILES DIRECTORY */}
        <div className="section-container pt-16">
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Verified Platform Registries
                </h2>
                <p className="font-mono text-xs text-muted-foreground pt-1">
                  Source attribution: {codolioProfileInfo.source} Consolidated Record ({codolioProfileInfo.lastUpdated})
                </p>
              </div>
              <span className="font-mono text-xs text-primary font-semibold px-2.5 py-1 rounded bg-primary/10 border border-primary/20">
                1,000+ Total Problems Verified
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {codingProfiles.map((p) => (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-[#060609] border border-border/80 hover:border-primary/50 hover:-translate-y-1 transition-all group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors">
                        {p.platform}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">
                      @{p.handle}
                    </p>
                    {p.badge && (
                      <span className="inline-block font-mono text-[10px] px-2 py-0.5 rounded bg-surface-2 text-primary border border-border/60 font-semibold">
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <div className="pt-4 mt-3 border-t border-border/40 flex items-center justify-between text-xs font-mono">
                    {p.rating ? (
                      <span className="text-foreground font-semibold">
                        Rating: {p.rating}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">Active Solver</span>
                    )}
                    {p.solvedCount && (
                      <span className="text-muted-foreground">
                        {p.solvedCount}
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WorkshopShell>
  );
};
