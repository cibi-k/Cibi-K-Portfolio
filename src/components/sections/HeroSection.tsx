import React, { lazy, Suspense } from 'react';
import { personalInfo } from '@/data/personal';
import { LatticeFallback } from '@/components/canvas/LatticeFallback';
import { ArrowDown, FileDown, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';

const WorkshopLattice = lazy(() =>
  import('@/components/canvas/WorkshopLattice').then((m) => ({ default: m.WorkshopLattice }))
);

interface HeroSectionProps {
  isDark: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="identity"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden border-b border-border-subtle"
    >
      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Identity, Narrative & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status & Event Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-primary/10 border border-primary/25 text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Undergraduate Engineer
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-surface-1 border border-border text-muted-foreground">
                <MapPin className="w-3 h-3 text-primary" />
                {personalInfo.location}, {personalInfo.locationState.split(',')[0]}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-surface-1 border border-border text-muted-foreground" title={personalInfo.googleCloudEvent.context}>
                <Sparkles className="w-3 h-3 text-amber-500" />
                Google Cloud Guest
              </span>
            </div>

            {/* Display Title */}
            <div className="space-y-2">
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
                {personalInfo.name}
              </h1>
              <p className="font-mono text-sm sm:text-base text-primary font-medium tracking-tight">
                {personalInfo.headline}
              </p>
            </div>

            {/* Editorial Bio */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-sans">
              {personalInfo.bio.editorial}
            </p>

            {/* Key Verified Competency Indicators */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="p-3 rounded-xl bg-surface-1/70 border border-border-subtle">
                <span className="font-serif text-2xl font-bold text-foreground block">1,000+</span>
                <span className="font-mono text-[11px] text-muted-foreground uppercase">Problems Solved</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-1/70 border border-border-subtle">
                <span className="font-serif text-2xl font-bold text-foreground block">Winner</span>
                <span className="font-mono text-[11px] text-muted-foreground uppercase">KPR Hackathon</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-1/70 border border-border-subtle">
                <span className="font-serif text-2xl font-bold text-foreground block">8.69</span>
                <span className="font-mono text-[11px] text-muted-foreground uppercase">B.Tech CGPA</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={() => scrollTo('work')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-mono text-xs font-medium hover:opacity-90 transition-opacity shadow-sm"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => scrollTo('connect')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs font-medium transition-colors"
              >
                <span>Communication Hub</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
                title="Download Official Résumé"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Résumé</span>
              </a>

              <CopyButton
                textToCopy={personalInfo.email}
                label="Copy Email"
                successLabel="Email Copied"
                className="py-2"
              />
            </div>
          </div>

          {/* Right Column: 3D Relationship Lattice */}
          <div className="lg:col-span-5 h-[380px] sm:h-[450px] lg:h-[500px] relative flex items-center justify-center">
            {/* Subtle background glow effect */}
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <Suspense fallback={<LatticeFallback className="relative z-10 w-full h-full" />}>
              <WorkshopLattice isDark={isDark} className="relative z-10 w-full h-full" />
            </Suspense>
            
            {/* Context tag for 3D element */}
            <div className="absolute bottom-2 right-2 z-20 pointer-events-none">
              <span className="font-mono text-[10px] text-muted-foreground/70 bg-surface-1/80 backdrop-blur-sm px-2 py-0.5 rounded border border-border-subtle">
                Lattice: Projects • Skills • Competitions
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
