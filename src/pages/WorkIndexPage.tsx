// src/pages/WorkIndexPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { projects } from '@/data/projects';
import { ArrowUpRight, CheckCircle2, AlertTriangle, Layers, ExternalLink, Filter } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FloatingMediaPiece } from '@/components/media/FloatingMediaPiece';

export const WorkIndexPage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);
  const [filter, setFilter] = useState<'all' | 'ai-ml' | 'fullstack'>('all');

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-24 section-container">
        {/* Header Section */}
        <div className="space-y-4 mb-16 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 01 ARCHITECTURE DIRECTORY</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Digital Workspace
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            Selected Work & Production Systems
          </h1>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed">
            Detailed case studies across production deployments, high-intensity hackathon prototypes, and predictive algorithmic models. Built for real constraints, grounded truth, and verifiable outcomes.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="font-mono text-xs text-muted-foreground flex items-center gap-1.5 mr-2">
              <Filter className="w-3 h-3 text-primary" />
              <span>Filter Domain:</span>
            </span>
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-full font-mono text-xs transition-colors border ${
                filter === 'all'
                  ? 'bg-primary text-white border-primary font-semibold'
                  : 'bg-surface-1 text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              All Projects ({projects.length})
            </button>
            <button
              onClick={() => setFilter('ai-ml')}
              className={`px-3 py-1 rounded-full font-mono text-xs transition-colors border ${
                filter === 'ai-ml'
                  ? 'bg-primary text-white border-primary font-semibold'
                  : 'bg-surface-1 text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              AI & Machine Learning (5)
            </button>
            <button
              onClick={() => setFilter('fullstack')}
              className={`px-3 py-1 rounded-full font-mono text-xs transition-colors border ${
                filter === 'fullstack'
                  ? 'bg-primary text-white border-primary font-semibold'
                  : 'bg-surface-1 text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              Full-Stack & Systems (1)
            </button>
          </div>
        </div>

        {/* Floating Media Composition Accent */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          <FloatingMediaPiece
            src="/media/hackp-cyberdome/hackp-google-cloud-event.jpg"
            alt="ACPIA Multi-Agent Child Protection System at Google Cloud Event"
            caption="ACPIA Multi-Agent Child Protection System — Google Cloud Bengaluru Session"
            tag="AI Architecture"
            motionVariant="slow"
          />
          <FloatingMediaPiece
            src="/media/nit-trichy/nit-trichy-presentation.jpg"
            alt="EduPulse Defense at NIT Trichy Ideathon"
            caption="EduPulse AI RAG Mentorship Platform — Live Technical Evaluation at NIT Trichy"
            tag="Hackathon Finals"
            motionVariant="reverse"
          />
        </div>

        {/* Editorial Project Index List */}
        <div className="space-y-12">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`group p-8 sm:p-10 rounded-2xl bg-[#060609] border border-border/80 hover:border-primary/50 transition-all duration-500 relative overflow-hidden ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-bold text-primary">
                      0{index + 1} // {project.category.toUpperCase()}
                    </span>
                    <span className="text-border">|</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.status === 'deployed' ? '● Production Deployed' : '● Verified Prototype'}
                    </span>
                    {project.affiliation && (
                      <>
                        <span className="text-border">|</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {project.affiliation}
                        </span>
                      </>
                    )}
                  </div>

                  <Link
                    to={`/work/${project.id}`}
                    className="font-display text-2xl sm:text-4xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-3"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>

                  <p className="font-mono text-xs sm:text-sm text-primary/80 font-medium">
                    {project.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {project.overview}
                  </p>

                  {/* Problem / Solution Grid */}
                  <div className="grid sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-black/60 border border-border/60">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-rose-400 font-semibold mb-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Core Problem</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-black/60 border border-border/60">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Engineered Solution</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-surface-2 text-muted-foreground border border-border/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Architectural Highlights & CTAs */}
                <div className="lg:col-span-4 space-y-4 bg-black/60 p-6 rounded-xl border border-border/70 flex flex-col justify-between h-full">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-border/40 font-mono text-xs text-foreground font-semibold">
                      <Layers className="w-4 h-4 text-primary" />
                      <span>System Architecture</span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {project.architecture}
                    </p>

                    {project.metrics && project.metrics.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {project.metrics.map((m, idx) => (
                          <div key={idx} className="p-2.5 rounded bg-surface-1 border border-border/60">
                            <span className="font-display text-base font-bold text-foreground block">
                              {m.value}
                            </span>
                            <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider block">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-border/40 space-y-2">
                    <Link
                      to={`/work/${project.id}`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <span>Read Deep Case Study</span>
                      <span>→</span>
                    </Link>

                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs transition-colors"
                      >
                        <span>Open Live Deployment</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </WorkshopShell>
  );
};
