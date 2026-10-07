// src/components/sections/HeroSection.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { personalInfo } from '@/data/personal';
import { ArrowDown, FileDown, ArrowUpRight, Terminal, MapPin, Sparkles } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';
import { HeroEcosystemField } from '@/components/canvas/HeroEcosystemField';

interface HeroSectionProps {
  isDark: boolean;
}

const DESCRIPTORS = [
  'SOFTWARE ENGINEER',
  'AI / ML BUILDER',
  'ALGORITHMIC PROBLEM SOLVER',
  'COMPETITIVE PROGRAMMER',
  'DISTRIBUTED SYSTEMS EXPLORER',
];

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const solvedCount = useCountUp(1000, isVisible, 1200);

  const [descriptorIndex, setDescriptorIndex] = useState(0);
  const [fadeState, setFadeState] = useState<'in' | 'out'>('in');

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState('out');
      setTimeout(() => {
        setDescriptorIndex((prev) => (prev + 1) % DESCRIPTORS.length);
        setFadeState('in');
      }, 400);
    }, 3600);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="identity"
      ref={ref}
      className="relative min-h-[95vh] flex items-center pt-28 pb-20 border-b border-border/80 overflow-hidden bg-[#000000]"
    >
      {/* Abstract Responsive Technical Ecosystem Field */}
      <HeroEcosystemField />

      {/* Subtle ambient ultraviolet radial glow */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-primary/[0.045] rounded-full blur-[140px] pointer-events-none" />

      <div className="section-container relative z-10 w-full">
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

          {/* Primary Statement & Editorial Headline */}
          <div className="space-y-4">
            <h1
              className={`font-display text-6xl sm:text-8xl lg:text-9xl font-bold tracking-tight text-foreground leading-[0.92] transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              CIBI
              <span className="block text-primary">K.</span>
            </h1>

            {/* Changing Descriptor with Morphing Typography */}
            <div className="h-8 flex items-center overflow-hidden">
              <p
                className={`font-mono text-sm sm:text-base text-primary font-semibold tracking-wider transition-all duration-300 ${
                  fadeState === 'in' ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
                }`}
              >
                // {DESCRIPTORS[descriptorIndex]}
              </p>
            </div>

            <p
              className={`text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed font-sans max-w-2xl pt-2 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              "I build intelligent software, solve hard algorithmic constraints, and turn experimental ideas into validated, production-grade systems."
            </p>
          </div>

          {/* Core Competency Metric Strip */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-3xl transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Link
              to="/coding"
              className="p-4 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/50 transition-colors group block"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                {solvedCount}+
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                Problems Solved ↗
              </span>
            </Link>

            <Link
              to="/arena"
              className="p-4 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/50 transition-colors group block"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                Winner
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                KPR Hackathon ↗
              </span>
            </Link>

            <Link
              to="/journey"
              className="p-4 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/50 transition-colors group block"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                8.69
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                B.Tech CGPA ↗
              </span>
            </Link>

            <Link
              to="/open-source"
              className="p-4 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/50 transition-colors group block"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold text-foreground block tracking-tight group-hover:text-primary transition-colors">
                PR #18161
              </span>
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block mt-1">
                Notepad++ Upstream ↗
              </span>
            </Link>
          </div>

          {/* Action Row */}
          <div
            className={`flex flex-wrap items-center gap-3 pt-2 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background font-mono text-xs font-semibold hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              <span>Explore Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </Link>

            <Link
              to="/arena"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs font-medium transition-colors"
            >
              <span>Competitive Arenas</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
            </Link>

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
