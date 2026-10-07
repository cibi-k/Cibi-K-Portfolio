// src/pages/JourneyPage.tsx
import React from 'react';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { experiences } from '@/data/experience';
import { education } from '@/data/education';
import { GraduationCap, Briefcase, Calendar, MapPin, CheckCircle2, Milestone, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FloatingMediaPiece } from '@/components/media/FloatingMediaPiece';

export const JourneyPage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);

  return (
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-32 section-container">
        {/* Header */}
        <div className="space-y-4 mb-14 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 05 TRAJECTORY & CAREER</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Journey Timeline
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            Engineering Journey & Trajectory
          </h1>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed">
            Continuous development across academic computer science grounding, industry virtual internships, and high-stakes competitive hackathon timelines.
          </p>
        </div>

        {/* Floating Photographic Evidence */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          <FloatingMediaPiece
            src="/media/nit-trichy/nit-trichy-team-campus.jpg"
            alt="Campus Journey at NIT Trichy National Hackathon"
            caption="Academic Hackathon Journey — National Institute of Technology, Tiruchirappalli"
            tag="Academic Arena"
            motionVariant="slow"
          />
          <FloatingMediaPiece
            src="/media/hackp-cyberdome/hackp-google-guest-badge.jpg"
            alt="Google Guest Accreditation Badge for Cyberdome Session"
            caption="Google Guest Credential — Specialized Cyberdome Security Training"
            tag="Industry Accreditation"
            motionVariant="reverse"
          />
        </div>

        {/* Trajectory Timeline Split */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Industrial & Virtual Internships */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2 pb-3 border-b border-border/60">
              <Briefcase className="w-4 h-4 text-primary" />
              <h2 className="font-display text-2xl font-bold text-foreground">
                Industrial & Enterprise Internships
              </h2>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-7 rounded-2xl bg-[#060609] border border-border/80 hover:border-primary/50 transition-all duration-300 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs text-primary font-semibold mt-0.5">
                        {exp.company} • <span className="text-muted-foreground uppercase">{exp.mode}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {exp.isCurrent && (
                        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                          Active
                        </span>
                      )}
                      <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-primary" />
                        <span>{exp.startDate} — {exp.endDate}</span>
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                    {exp.description}
                  </p>

                  <div className="space-y-2 pt-1">
                    <p className="font-mono text-[11px] text-foreground font-semibold uppercase tracking-wider">
                      Key Engineering Responsibilities:
                    </p>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary font-bold">›</span>
                          <span className="leading-relaxed">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/40">
                    {exp.technologies.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-surface-2 text-muted-foreground border border-border/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Academic Foundation */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-2 pb-3 border-b border-border/60">
              <GraduationCap className="w-4 h-4 text-primary" />
              <h2 className="font-display text-2xl font-bold text-foreground">
                Academic Foundation
              </h2>
            </div>

            <div className="p-7 rounded-2xl bg-[#060609] border border-border/80 space-y-6">
              <div className="space-y-1.5">
                <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                  {education.field}
                </span>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {education.degree}
                </h3>
                <p className="font-mono text-sm text-muted-foreground">
                  {education.institution}
                </p>
                <p className="font-mono text-xs text-muted-foreground/80 flex items-center gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>{education.location} • {education.startYear}–{education.endYear}</span>
                </p>
              </div>

              {/* CGPA Score Box */}
              <div className="p-5 rounded-xl bg-black/80 border border-border/60 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider block">
                    Cumulative CGPA
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-display text-4xl font-bold text-foreground">
                      {education.cgpa}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      / {education.cgpaScale}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-xs text-primary font-semibold px-3 py-1 rounded bg-primary/10 border border-primary/20">
                  {education.currentStanding}
                </span>
              </div>

              {/* Highlights & Distinctions */}
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold block">
                  Academic Distinctions & Roles:
                </span>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  {education.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WorkshopShell>
  );
};
