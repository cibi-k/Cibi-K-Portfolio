// src/components/sections/WorkSection.tsx
import React, { useState } from 'react';
import { projects } from '@/data/projects';
import { ProjectCaseStudy } from '@/data/types';
import { CaseStudyModal } from '@/components/modals/CaseStudyModal';
import { ExternalLink, Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const WorkSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <section id="work" className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-2 mb-12">
        <div className="flex items-center gap-2">
          <span className="section-label">02 // Selected Systems</span>
          <span className="w-12 h-px bg-border" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          Engineered Workpieces
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Production campus systems, national hackathon finalists, and predictive machine learning models built under real architectural constraints.
        </p>
      </div>

      {/* Case Studies Grid */}
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project) => (
          <article
            key={project.id}
            className="workshop-card hover-tier-4 flex flex-col justify-between p-6 sm:p-8 cursor-pointer group"
            onClick={() => setActiveProject(project)}
          >
            <div className="space-y-4">
              {/* Metadata row */}
              <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {project.status === 'deployed' ? '● Production Deployed' : '● Hackathon Prototype'}
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="space-y-1.5">
                <h3 className="font-serif text-2xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  {project.subtitle}
                </p>
              </div>

              {/* Narrative Summary */}
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {project.overview}
              </p>

              {/* Problem/Solution Highlight */}
              <div className="p-3 rounded-lg bg-surface-1/60 border border-border-subtle space-y-1">
                <div className="flex items-center gap-1.5 text-foreground font-mono text-[11px] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  <span>Key Result</span>
                </div>
                <p className="text-[11px] sm:text-xs text-muted-foreground">
                  {project.tagline}
                </p>
              </div>

              {/* Applied Stack Badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-1 text-muted-foreground border border-border-subtle"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 mt-4 border-t border-border-subtle flex items-center justify-between">
              <button
                type="button"
                className="font-mono text-xs font-semibold text-primary inline-flex items-center gap-1 hover:underline"
              >
                <span>Read Full Case Study</span>
                <span>→</span>
              </button>

              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-mono text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Case Study Modal Trigger */}
      <CaseStudyModal
        project={activeProject}
        open={Boolean(activeProject)}
        onOpenChange={(open) => !open && setActiveProject(null)}
      />
    </section>
  );
};
