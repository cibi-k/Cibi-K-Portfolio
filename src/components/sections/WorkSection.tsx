// src/components/sections/WorkSection.tsx
import React, { useState } from 'react';
import { projects } from '@/data/projects';
import { ProjectCaseStudy } from '@/data/types';
import { CaseStudyModal } from '@/components/modals/CaseStudyModal';
import { ExternalLink, ArrowUpRight, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const WorkSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const { ref, isVisible } = useScrollReveal(0.08);

  // Divide into featured hero project and grid projects
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section id="work" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-14">
        <div className="flex items-center gap-3">
          <span className="section-number">02</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Selected Work & Case Studies</span>
        </div>
        <h2 className="section-title">
          Production Systems & Engineered Workpieces
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Production systems deployed on campus, national hackathon finalist architectures, and predictive machine learning models built under strict constraints.
        </p>
      </div>

      {/* Featured Primary Workpiece (Asymmetrical Hero Card) */}
      {featuredProject && (
        <article
          onClick={() => setActiveProject(featuredProject)}
          className={`group mb-8 p-6 sm:p-8 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 transition-all duration-500 cursor-pointer relative overflow-hidden ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Subtle hover gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                  Featured Case Study
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {featuredProject.status === 'deployed' ? '● Production Deployed' : '● Hackathon Prototype'}
                </span>
                {featuredProject.affiliation && (
                  <span className="font-mono text-xs text-muted-foreground/80">
                    • {featuredProject.affiliation}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                  <span>{featuredProject.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </h3>
                <p className="font-mono text-xs sm:text-sm text-primary/80 font-medium">
                  {featuredProject.subtitle}
                </p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {featuredProject.overview}
              </p>

              {/* Problem / Solution quick preview */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-lg bg-black/40 border border-border/60">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-rose-400 font-semibold mb-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Constraint</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {featuredProject.problem}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-black/40 border border-border/60">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Engineered Solution</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {featuredProject.solution}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {featuredProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-2 text-muted-foreground border border-border/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Architectural Highlights & Metrics */}
            <div className="lg:col-span-5 space-y-4 bg-black/40 p-5 rounded-lg border border-border/60">
              <div className="flex items-center gap-2 pb-2 border-b border-border/40 font-mono text-xs text-foreground font-semibold">
                <Layers className="w-4 h-4 text-primary" />
                <span>Architectural Overview</span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {featuredProject.architecture}
              </p>

              {featuredProject.metrics && featuredProject.metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {featuredProject.metrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded bg-surface-1/80 border border-border/60">
                      <span className="font-display text-lg font-bold text-foreground block">
                        {m.value}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider block">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between">
                <span className="font-mono text-xs text-primary font-semibold group-hover:underline inline-flex items-center gap-1">
                  <span>Read Full Case Study</span>
                  <span>→</span>
                </span>

                {featuredProject.links.live && (
                  <a
                    href={featuredProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                  >
                    <span>Live Deployment</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Grid of Other Systems */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {otherProjects.map((project, idx) => (
          <article
            key={project.id}
            onClick={() => setActiveProject(project)}
            className={`group p-6 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: `${(idx + 1) * 80}ms` }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {project.date}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </h4>
                <p className="font-mono text-xs text-muted-foreground line-clamp-1">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {project.overview}
              </p>

              {/* Tagline / Key Result callout */}
              <div className="p-2.5 rounded bg-black/40 border border-border/40">
                <span className="font-mono text-[10px] text-primary uppercase font-bold block mb-0.5">
                  Key Capability
                </span>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  {project.tagline}
                </p>
              </div>

              {/* Tech stack badges */}
              <div className="flex flex-wrap gap-1 pt-1">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-2 text-muted-foreground border border-border/40"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="font-mono text-[10px] px-1.5 py-0.5 text-muted-foreground/60">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-border/40 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-primary inline-flex items-center gap-1 group-hover:underline">
                <span>Case Study</span>
                <span>→</span>
              </span>

              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-mono text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>Live</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeProject}
        open={Boolean(activeProject)}
        onOpenChange={(open) => !open && setActiveProject(null)}
      />
    </section>
  );
};
