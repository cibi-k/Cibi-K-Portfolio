// src/components/sections/HeroSection.tsx
import React from 'react';
import { personalInfo } from '@/data/personal';
import { ArrowDown, FileDown, ArrowUpRight, Terminal, MapPin } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';

interface HeroSectionProps {
  isDark: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const solvedCount = useCountUp(1000, isVisible, 1200);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="identity"
      ref={ref}
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 border-b border-border-subtle overflow-hidden"
    >
      <div className="section-container relative z-10 w-full">
        {/* Subtle grid background accent - strictly restrained */}
        <div className="space-y-10 max-w-4xl">
          {/* Top Technical Metadata Bar */}
          <div
            className={`flex flex-wrap items-center gap-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-1 border border-border text-xs font-mono text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span>Undergraduate Engineer</span>
              <span className="text-border">|</span>
              <span className="text-foreground">Karpagam College of Eng.</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-1/60 border border-border-subtle text-xs font-mono text-muted-foreground">
              <MapPin className="w-3 h-3 text-primary" />
              <span>{personalInfo.location}, India</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-1/60 border border-border-subtle text-xs font-mono text-muted-foreground">
              <Terminal className="w-3 h-3 text-primary" />
              <span>C++ • Java • Python • TypeScript</span>
            </div>
          </div>

          {/* Primary Statement & Display Headline */}
          <div className="space-y-4">
            <h1
              className={`font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[0.98] transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {personalInfo.name}
            </h1>

            <p
              className={`font-mono text-base sm:text-xl text-primary font-medium tracking-tight transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {personalInfo.headline}
            </p>

            <p
              className={`text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed font-sans max-w-3xl pt-2 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {personalInfo.bio.editorial}
            </p>
          </div>

          {/* Core Competency Metric Strip - Clean & Non-Cluttered */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-3xl transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="p-4 rounded-lg bg-surface-1 border border-border/80 hover:border-primary/40 transition-colors group">
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                {solvedCount}+
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                Problems Solved
              </span>
            </div>

            <div className="p-4 rounded-lg bg-surface-1 border border-border/80 hover:border-primary/40 transition-colors group">
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                Winner
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                KPR Hackathon
              </span>
            </div>

            <div className="p-4 rounded-lg bg-surface-1 border border-border/80 hover:border-primary/40 transition-colors group">
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                8.69
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                B.Tech CGPA
              </span>
            </div>

            <div className="p-4 rounded-lg bg-surface-1 border border-border/80 hover:border-primary/40 transition-colors group">
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                PR #18161
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                Notepad++ Upstream
              </span>
            </div>
          </div>

          {/* Action Row */}
          <div
            className={`flex flex-wrap items-center gap-3 pt-2 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <button
              onClick={() => scrollTo('work')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background font-mono text-xs font-semibold hover:bg-primary hover:text-black transition-all shadow-sm"
            >
              <span>Explore Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => scrollTo('arena')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs font-medium transition-colors"
            >
              <span>Competitive Arenas</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
              title="Download Official Résumé"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Résumé (PDF)</span>
            </a>

            <CopyButton
              textToCopy={personalInfo.email}
              label="Copy Email"
              successLabel="Email Copied"
              className="py-2.5 px-4 bg-surface-1 hover:bg-surface-2 border border-border font-mono text-xs text-muted-foreground hover:text-foreground"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
