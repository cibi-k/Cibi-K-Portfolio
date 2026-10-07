// src/pages/ProjectDetailPage.tsx
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { projects } from '@/data/projects';
import { hackathons } from '@/data/hackathons';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Presentation,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Wrench,
  Trophy,
} from 'lucide-react';
import { FloatingMediaPiece } from '@/components/media/FloatingMediaPiece';

export const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <WorkshopShell>
        <div className="section-container pt-36 pb-32 text-center space-y-4">
          <p className="font-mono text-xs text-primary uppercase tracking-widest">// 404 RECORD NOT FOUND</p>
          <h1 className="font-display text-4xl font-bold text-foreground">Project Case Study Unavailable</h1>
          <p className="text-muted-foreground text-sm font-sans max-w-md mx-auto">
            The project identifier "{projectId}" does not match any verified record in the workspace database.
          </p>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border font-mono text-xs text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Work Index</span>
          </Link>
        </div>
      </WorkshopShell>
    );
  }

  const relatedHackathon = hackathons.find((h) => h.id === project.relatedHackathonId);
  const otherProjects = projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <WorkshopShell>
      <article className="pt-28 pb-32 section-container">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-6 mb-12">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-primary" />
            <span>Back to Work Archive</span>
          </Link>

          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="text-primary font-semibold">{project.category.toUpperCase()}</span>
            <span>/</span>
            <span>{project.date}</span>
          </div>
        </div>

        {/* Hero Case Study Header */}
        <div className="space-y-6 max-w-4xl mb-14">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold px-2.5 py-0.5 rounded bg-primary/10 border border-primary/25">
              {project.status === 'deployed' ? '● Production Deployed' : '● Verified Prototype'}
            </span>
            {project.affiliation && (
              <span className="font-mono text-xs text-muted-foreground px-2 py-0.5 rounded bg-surface-1 border border-border/60">
                {project.affiliation}
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            {project.title}
          </h1>

          <p className="font-mono text-base sm:text-xl text-primary font-medium">
            {project.subtitle}
          </p>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-sans pt-2">
            {project.overview}
          </p>

          {/* Action links */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Launch Production System</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.links.presentation && (
              <a
                href={project.links.presentation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs transition-colors"
              >
                <Presentation className="w-3.5 h-3.5 text-primary" />
                <span>Presentation Slides</span>
                <ExternalLink className="w-3 h-3 ml-1 opacity-60" />
              </a>
            )}

            {project.links.github && project.links.github !== '#' && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Floating Media Composition (When related hackathon media exists) */}
        {relatedHackathon?.media.gallery && relatedHackathon.media.gallery.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {relatedHackathon.media.gallery.slice(0, 3).map((item, idx) => (
              <FloatingMediaPiece
                key={item.id}
                src={item.url}
                alt={item.altText}
                caption={item.label}
                tag="Field Evidence"
                motionVariant={idx === 0 ? 'slow' : idx === 1 ? 'reverse' : 'drift'}
              />
            ))}
          </div>
        )}

        {/* Metrics Grid */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-14 p-6 rounded-2xl bg-[#060609] border border-border/80">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-black/60 border border-border/50">
                <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider block">
                  {metric.label}
                </span>
                <span className="font-display text-2xl font-bold text-foreground block mt-1">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Narrative & Storytelling Sections */}
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-8 space-y-10">
            {/* Problem Statement */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>01 // The Problem & Operational Constraint</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Why this problem matters
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed font-sans">
                {project.problem}
              </p>
            </section>

            {/* Engineered Solution */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>02 // The Engineered Solution</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Technical Strategy & Delivery
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed font-sans">
                {project.solution}
              </p>
            </section>

            {/* Architecture Details */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
                <Layers className="w-4 h-4" />
                <span>03 // System Architecture & Data Flow</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                How the components interact
              </h2>
              <div className="p-6 rounded-xl bg-[#060609] border border-border/70 space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  {project.architecture}
                </p>
              </div>
            </section>

            {/* Key Capabilities */}
            {project.features && project.features.length > 0 && (
              <section className="space-y-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                  04 // Key Technical Capabilities
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-1 border border-border/60">
                      <span className="text-primary mt-0.5 font-bold">▪</span>
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Engineering Challenges */}
            {project.challenges && (
              <section className="space-y-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                  05 // Engineering Challenges Overcome
                </h3>
                <div className="p-5 rounded-xl bg-surface-1 border border-border/60 text-sm text-muted-foreground leading-relaxed">
                  {project.challenges}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar: Technology Ecosystem & Relationships */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Tech Stack */}
            <div className="p-6 rounded-2xl bg-[#060609] border border-border/80 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold uppercase tracking-wider pb-2 border-b border-border/40">
                <Wrench className="w-3.5 h-3.5" />
                <span>Applied Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded bg-surface-2 text-foreground border border-border/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Hackathon Arena link */}
            {relatedHackathon && (
              <div className="p-6 rounded-2xl bg-[#060609] border border-amber-500/30 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-amber-400 font-semibold uppercase tracking-wider pb-2 border-b border-border/40">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Competition Origin</span>
                </div>
                <h4 className="font-display text-lg font-bold text-foreground">
                  {relatedHackathon.name}
                </h4>
                <p className="font-mono text-xs text-muted-foreground">
                  {relatedHackathon.outcome.awardTitle || relatedHackathon.outcome.standing}
                </p>
                <Link
                  to={`/arena/${relatedHackathon.id}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline pt-1"
                >
                  <span>Open Hackathon Record</span>
                  <span>→</span>
                </Link>
              </div>
            )}

            {/* Other Projects Quick Switcher */}
            <div className="p-6 rounded-2xl bg-[#060609] border border-border/80 space-y-3">
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider pb-2 border-b border-border/40">
                Other Case Studies
              </p>
              <div className="space-y-2">
                {otherProjects.map((p) => (
                  <Link
                    key={p.id}
                    to={`/work/${p.id}`}
                    className="block p-3 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border/50 transition-colors group"
                  >
                    <p className="font-display text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {p.title}
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground truncate">
                      {p.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>
    </WorkshopShell>
  );
};
