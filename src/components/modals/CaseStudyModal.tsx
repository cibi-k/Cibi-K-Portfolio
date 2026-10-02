// src/components/modals/CaseStudyModal.tsx
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ProjectCaseStudy } from '@/data/types';
import { ExternalLink, Github, Presentation, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  open,
  onOpenChange,
}) => {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto p-6 md:p-8 bg-black/95 border border-border/80 shadow-2xl">
        <DialogHeader className="space-y-2 border-b border-border/60 pb-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20 font-semibold">
              {project.category}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {project.date} {project.affiliation ? `• ${project.affiliation}` : ''}
            </span>
          </div>

          <DialogTitle className="font-display text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            {project.title}
          </DialogTitle>

          <DialogDescription className="text-sm md:text-base text-muted-foreground leading-relaxed">
            {project.overview}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-4 text-sm">
          {/* Metrics bar if available */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-surface-1 border border-border/60">
              {project.metrics.map((m, idx) => (
                <div key={idx}>
                  <p className="font-mono text-[11px] text-muted-foreground uppercase">{m.label}</p>
                  <p className="font-display text-base font-bold text-foreground mt-0.5">{m.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Problem vs Solution Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-surface-1/60 border border-border/60 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                {project.problem}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-1/60 border border-border/60 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>The Engineered Solution</span>
              </div>
              <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture Breakdown */}
          <div className="p-4 rounded-xl bg-surface-1/40 border border-border/60 space-y-2">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>System Architecture & Data Flow</span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
              {project.architecture}
            </p>
          </div>

          {/* Key Features */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Key Technical Capabilities
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 p-2 rounded-lg bg-surface-1/50 border border-border/40">
                    <span className="text-primary mt-0.5">▪</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Challenges */}
          {project.challenges && (
            <div className="space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Engineering Challenges Overcome
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed p-3 rounded-lg bg-surface-1 border border-border/40">
                {project.challenges}
              </p>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="space-y-2">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Applied Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-surface-1 text-foreground border border-border/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* External Links / CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Launch Live System</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.links.presentation && (
              <a
                href={project.links.presentation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs font-medium transition-colors"
              >
                <Presentation className="w-3.5 h-3.5 text-primary" />
                <span>Presentation Slides</span>
              </a>
            )}

            {project.links.github && project.links.github !== '#' && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs font-medium transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
