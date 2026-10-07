// src/pages/AboutPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { personalInfo } from '@/data/personal';
import { education } from '@/data/education';
import { Terminal, MapPin, GraduationCap, Code2, Brain, ArrowDown, FileDown } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FloatingMediaPiece } from '@/components/media/FloatingMediaPiece';

export const AboutPage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);

  return (
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-32 section-container">
        {/* Header */}
        <div className="space-y-4 mb-14 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 08 ENGINEERING ETHOS</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Personal Narrative
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            About Cibi K & How I Engineer Systems
          </h1>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed">
            Second-year Information Technology undergraduate, competitive problem solver, and builder of intelligent software based in Coimbatore, Tamil Nadu.
          </p>
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-7 space-y-8 font-sans">
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-foreground">
                Who I Am
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                I am an undergraduate software engineer studying Information Technology at Karpagam College of Engineering (CGPA 8.69 / 10.0). I focus primarily on high-performance algorithms in C++, modern full-stack web applications with React and TypeScript, and applied AI systems utilizing retrieval-augmented generation (RAG) and vector databases.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Rather than treating software as abstract syntax, I test my abilities under strict external pressure: sprint engineering in 24-hour national hackathons, maintaining consistent daily submissions on competitive platforms like LeetCode and CodeChef, and deploying operational software for hundreds of campus students.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-foreground">
                What I Build
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                My work spans three core categories:
              </p>
              <ul className="space-y-2.5 text-sm text-muted-foreground pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span><strong>Applied AI & Vector Architectures:</strong> Systems like ACPIA (forensic child protection assistant for Kerala Police Cyberdome) and EduPulse (curriculum-grounded AI mentor at NIT Trichy).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span><strong>Production Full-Stack Systems:</strong> Multi-tenant, role-segregated applications like the KCE Smart Bus Management System deployed with PostgreSQL and Row-Level Security.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span><strong>Predictive Machine Learning Prototypes:</strong> Temporal telematics and sensor stream modeling like Road Memory AI developed for highway safety at IIT Madras.</span>
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-foreground">
                My Approach to Software Engineering
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                I believe in truthfulness, cryptographic chain-of-custody, minimal dependencies, and clean domain boundaries. Every architecture should have a clear justification, and every claim must be backed by verifiable code and working software.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-foreground">
                What I Am Currently Focusing On
              </h2>
              <div className="flex flex-wrap gap-2 pt-1">
                {personalInfo.bio.currentFocus.map((focus) => (
                  <span
                    key={focus}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-surface-1 border border-border/80 text-foreground"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Floating Media and Identity Details */}
          <aside className="lg:col-span-5 space-y-6">
            <FloatingMediaPiece
              src="/profile.jpg"
              alt="Cibi K Official Portrait with Google Guest Accreditation"
              caption="Cibi K — Google Cloud Session & Hackathon Representation"
              tag="Identity"
              motionVariant="slow"
              aspect="aspect-[4/5]"
            />

            <div className="p-6 rounded-2xl bg-[#060609] border border-border/80 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold pb-2 border-b border-border/40">
                Core Coordinates
              </h3>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between py-1 border-b border-border/20">
                  <span className="text-muted-foreground">Location</span>
                  <span className="text-foreground">{personalInfo.location}, {personalInfo.locationState}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/20">
                  <span className="text-muted-foreground">Academic Status</span>
                  <span className="text-foreground">B.Tech IT (2025–2029)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/20">
                  <span className="text-muted-foreground">Institution</span>
                  <span className="text-foreground">Karpagam College of Engineering</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-muted-foreground">Official Email</span>
                  <span className="text-primary">{personalInfo.email}</span>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-primary text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download Résumé (PDF)</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </WorkshopShell>
  );
};
