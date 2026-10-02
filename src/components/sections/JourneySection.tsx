// src/components/sections/JourneySection.tsx
import React from 'react';
import { education } from '@/data/education';
import { experiences } from '@/data/experience';
import { GraduationCap, Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const JourneySection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);

  return (
    <section id="journey" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="flex items-center gap-3">
          <span className="section-number">07</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Professional Trajectory</span>
        </div>
        <h2 className="section-title">
          Experience & Academic Foundation
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          A trajectory shaped by structured computer science coursework and continuous enterprise and full-stack internships.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Professional Internships (7 cols) */}
        <div
          className={`lg:col-span-7 space-y-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-2 pb-2 border-b border-border/60">
            <Briefcase className="w-4 h-4 text-primary" />
            <h3 className="font-display text-xl font-bold text-foreground">
              Industrial Internships
            </h3>
          </div>

          <div className="space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-6 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 transition-all duration-300 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-bold text-foreground">
                      {exp.role}
                    </span>
                    {exp.isCurrent && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 font-semibold">
                        Current
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-primary" />
                    <span>{exp.startDate} — {exp.endDate}</span>
                  </span>
                </div>

                <p className="font-mono text-xs text-primary font-medium">
                  {exp.company} • <span className="text-muted-foreground uppercase">{exp.mode}</span>
                </p>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Contributions */}
                <ul className="space-y-1.5 pt-1 text-xs text-muted-foreground">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-0.5 font-bold">›</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1 pt-2">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-2 text-muted-foreground border border-border/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Academic Foundation (5 cols) */}
        <div
          className={`lg:col-span-5 space-y-6 transition-all duration-700 delay-150 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-2 pb-2 border-b border-border/60">
            <GraduationCap className="w-4 h-4 text-primary" />
            <h3 className="font-display text-xl font-bold text-foreground">
              Academic Foundation
            </h3>
          </div>

          <div className="p-6 rounded-xl bg-surface-1 border border-border/80 space-y-5">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                {education.field}
              </span>
              <h4 className="font-display text-xl font-bold text-foreground">
                {education.degree}
              </h4>
              <p className="font-mono text-xs text-muted-foreground">
                {education.institution}
              </p>
              <p className="font-mono text-[11px] text-muted-foreground/80 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-primary" />
                <span>{education.location} • {education.startYear}–{education.endYear}</span>
              </p>
            </div>

            {/* CGPA Score Card */}
            <div className="p-4 rounded-lg bg-black/60 border border-border/60 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider block">
                  Cumulative GPA
                </span>
                <span className="font-display text-3xl font-bold text-foreground">
                  {education.cgpa}
                </span>
                <span className="font-mono text-xs text-muted-foreground ml-1">
                  / {education.cgpaScale}
                </span>
              </div>
              <span className="font-mono text-xs text-primary font-semibold px-2.5 py-1 rounded bg-primary/10 border border-primary/20">
                {education.currentStanding}
              </span>
            </div>

            {/* Highlights */}
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                Academic Distinctions
              </span>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {education.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
