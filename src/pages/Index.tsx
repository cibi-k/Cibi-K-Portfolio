import React from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { HeroSection } from '@/components/sections/HeroSection';

const PHASE_3_SECTIONS = [
  {
    id: 'about',
    num: '01',
    title: 'About',
    description: 'Engineering interests, academic background, and software design approach.',
  },
  {
    id: 'experience',
    num: '02',
    title: 'Experience',
    description:
      'Python Developer Intern at Infosys Springboard Virtual Internship 7.0 (Oct 2026 – Present) and Full Stack Developer Intern at Thiranex (May 2026 – Jun 2026).',
  },
  {
    id: 'projects',
    num: '03',
    title: 'Featured Projects',
    description: 'FoodBridge, TrustShare, LiFi Communication System, and Personal Developer Portfolio.',
  },
  {
    id: 'research',
    num: '04',
    title: 'Research',
    description:
      'Mitigating Majority-Class Bias in Code-Mixed Tanglish Sentiment Classification — 20,000 comments, mixed recall 20.55% → 74.49%, 0.33 ms CPU latency.',
  },
  {
    id: 'achievements',
    num: '05',
    title: 'Achievements & Leadership',
    description:
      '2,847 problems solved, CodeChef 2-Star (1570), TECHRAGA 2026 First Prize, HAC’KP 2026 Finalist, NIT Trichy Top 55/650+, SIH 2026 Nominee, and Google Student Ambassador / GDG / Quantum X.',
  },
  {
    id: 'contact',
    num: '06',
    title: 'Contact',
    description: 'Direct email, GitHub, LinkedIn, and verified developer profiles.',
  },
];

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="flex-1" tabIndex={-1}>
        <HeroSection />

        {/* Phase 1 Architectural Section Index (Pending Phase 3 Implementation) */}
        <section
          aria-label="Portfolio sections roadmap"
          className="editorial-container py-16 sm:py-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-border">
            <div>
              <p className="eyebrow-label text-primary">Phase 1 Prototype</p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground mt-2">
                Upcoming Portfolio Architecture
              </h2>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              Sections scheduled for Phase 3 build-out
            </p>
          </div>

          <div className="divide-y divide-border-subtle">
            {PHASE_3_SECTIONS.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 items-baseline scroll-mt-20"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-primary tabular-nums">
                    {section.num}
                  </span>
                  <h3 className="font-display text-base font-medium text-foreground">
                    {section.title}
                  </h3>
                </div>
                <p className="md:col-span-8 text-sm text-muted-foreground leading-relaxed">
                  {section.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="editorial-container py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
          <span>Cibi K · Coimbatore, India</span>
          <span>Phase 1 Visual Exploration</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
