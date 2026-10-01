// src/components/sections/JourneySection.tsx
import React from 'react';
import { education } from '@/data/education';
import { experiences } from '@/data/experience';
import { GraduationCap, Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-2 mb-12">
        <div className="flex items-center gap-2">
          <span className="section-label">06 // Professional Trajectory</span>
          <span className="w-12 h-px bg-border" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          Education & Experience
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          A trajectory shaped by structured academic grounding and continuous industry internships.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Professional Internships (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 pb-1 border-b border-border-subtle">
            <Briefcase className="w-4 h-4 text-primary" />
            <h3 className="font-serif text-xl font-bold text-foreground">
              Industrial & Virtual Internships
            </h3>
          </div>

          <div className="space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="workshop-card p-6 space-y-3 hover-tier-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-lg font-bold text-foreground">
                      {exp.role}
                    </span>
                    {exp.isCurrent && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 font-semibold">
                        Current
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{exp.startDate} — {exp.endDate}</span>
                  </span>
                </div>

                <p className="font-mono text-xs text-primary font-medium">
                  {exp.company} • <span className="text-muted-foreground uppercase">{exp.mode}</span>
                </p>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                {/* Bulleted Key Contributions */}
                <ul className="space-y-1.5 pt-1 text-xs text-muted-foreground">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">▪</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1 pt-2">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-1 text-muted-foreground border border-border-subtle"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Formal Education (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2 pb-1 border-b border-border-subtle">
            <GraduationCap className="w-4 h-4 text-primary" />
            <h3 className="font-serif text-xl font-bold text-foreground">
              Academic Foundation
            </h3>
          </div>

          <div className="workshop-card p-6 space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-xs text-primary uppercase tracking-wider block font-semibold">
                {education.currentStanding}
              </span>
              <h4 className="font-serif text-2xl font-bold text-foreground">
                {education.degree}
              </h4>
              <p className="font-mono text-xs text-muted-foreground">
                Specialization in {education.field}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-1 border border-border-subtle flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] text-muted-foreground uppercase block">
                  Cumulative Score
                </span>
                <span className="font-serif text-3xl font-bold text-foreground">
                  {education.cgpa}
                </span>
                <span className="font-mono text-xs text-muted-foreground"> / {education.cgpaScale}</span>
              </div>
              <div className="text-right">
                <span className="font-mono text-[11px] text-muted-foreground uppercase block">
                  Tenure
                </span>
                <span className="font-mono text-sm font-semibold text-foreground">
                  {education.startYear} – {education.endYear}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-serif font-bold text-base text-foreground">
                {education.institution}
              </p>
              <p className="font-mono text-xs text-muted-foreground flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>{education.location}</span>
              </p>
            </div>

            {/* Highlights */}
            <div className="pt-2 border-t border-border-subtle space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block font-semibold">
                Academic Distinction & Activities
              </span>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {education.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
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
