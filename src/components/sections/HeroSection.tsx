import React from 'react';
import { ArrowDownRight, ArrowUpRight, FileDown, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '@/data/personal';

const DOSSIER_ROWS = [
  {
    label: 'Positioning',
    value: 'Software Developer · Full-Stack · AI/ML',
  },
  {
    label: 'Current Role',
    value: 'Python Developer Intern, Infosys Springboard 7.0 (Oct 2026 – Present)',
  },
  {
    label: 'Education',
    value: 'B.Tech IT, Karpagam College of Engineering (8.48/10 CGPA)',
  },
  {
    label: 'Algorithms',
    value: '2,847 Problems Solved · CodeChef 2-Star (Peak 1570)',
  },
  {
    label: 'Focus Areas',
    value: 'Backend Systems, Application Security, Applied ML',
  },
];

const SECTION_INDEX = [
  { num: '01', label: 'About', href: '#about' },
  { num: '02', label: 'Experience', href: '#experience' },
  { num: '03', label: 'Projects', href: '#projects' },
  { num: '04', label: 'Research', href: '#research' },
  { num: '05', label: 'Achievements', href: '#achievements' },
  { num: '06', label: 'Contact', href: '#contact' },
];

export const HeroSection: React.FC = () => {
  const githubUrl =
    personalInfo.social.find((item) => item.platform === 'GitHub')?.url ?? 'https://github.com/cibi-k';
  const linkedinUrl =
    personalInfo.social.find((item) => item.platform === 'LinkedIn')?.url ??
    'https://www.linkedin.com/in/cibi-k/';

  return (
    <section
      id="top"
      className="relative border-b border-border bg-background"
      aria-labelledby="hero-heading"
    >
      <div className="editorial-container pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24">
        {/* Eyebrow Metadata Bar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-8 border-b border-border-subtle">
          <span className="eyebrow-label text-primary">Cibi K</span>
          <span className="text-border" aria-hidden="true">
            /
          </span>
          <span className="eyebrow-label">
            Software Developer · Full-Stack Engineer · AI/ML Enthusiast
          </span>
          <span className="hidden sm:inline text-border" aria-hidden="true">
            /
          </span>
          <span className="eyebrow-label">Coimbatore, Tamil Nadu</span>
        </div>

        {/* Main 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-10 lg:pt-14 items-start">
          {/* Left Column: Primary Statement & Actions */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5">
              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-foreground leading-[1.06] text-balance"
              >
                Engineering dependable software, backend systems, and applied AI.
              </h1>

              <p className="text-base sm:text-[17px] text-muted-foreground leading-[1.65] max-w-2xl">
                Information Technology undergraduate at Karpagam College of Engineering (8.48/10
                CGPA) and Python Developer Intern at Infosys Springboard. I design full-stack web
                applications, study application security, and apply machine learning and algorithmic
                problem solving—with 2,847 problems solved across competitive platforms—to real-world
                engineering problems.
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-surface-1 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-surface-2"
              >
                <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cibi K on GitHub"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border px-3.5 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cibi K on LinkedIn"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border px-3.5 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Engineering Dossier */}
          <aside className="lg:col-span-5" aria-label="Engineering summary">
            <div className="rounded-md border border-border bg-surface-1">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <span className="eyebrow-label text-foreground">Profile Specification</span>
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  2025 – 2029
                </span>
              </div>

              <dl className="divide-y divide-border-subtle m-0">
                {DOSSIER_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-12 gap-3 px-5 py-3.5 text-sm"
                  >
                    <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground pt-0.5">
                      {row.label}
                    </dt>
                    <dd className="col-span-8 text-foreground font-normal leading-snug m-0">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Bottom Architectural Section Index */}
        <div className="mt-16 pt-6 border-t border-border-subtle">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {SECTION_INDEX.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-2.5 py-1.5 text-xs transition-colors"
              >
                <span className="font-mono text-[11px] text-primary tabular-nums">
                  {item.num}
                </span>
                <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
