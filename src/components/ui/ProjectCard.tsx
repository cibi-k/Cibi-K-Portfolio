import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { FlagshipProject } from '@/data/projects';
import { BrandLogo } from '@/components/BrandLogo';

interface ProjectCardProps {
  project: FlagshipProject;
}

type PreviewTab = 'Visual' | 'Wireframe' | 'Specs';
const PREVIEW_TABS: PreviewTab[] = ['Visual', 'Wireframe', 'Specs'];

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('Visual');
  const shouldReduceMotion = useReducedMotion();
  const tabGroupId = useId();

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="ios-glass-card overflow-hidden flex flex-col justify-between hover:border-iris/60"
    >
      <div>
        {/* Browser / Segmented Preview Frame */}
        <div className="border-b border-hairline bg-espresso bg-blueprint-hatch p-5 text-cream">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-cream/10">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-marigold" />
              <span className="h-2.5 w-2.5 rounded-full bg-iris" />
              <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
            </div>

            {/* Interactive Segmented Control: Visual / Wireframe / Specs */}
            <div
              role="tablist"
              aria-label={`${project.title} preview mode`}
              className="inline-flex items-center rounded-full border border-cream/15 bg-espresso-charcoal p-0.5"
            >
              {PREVIEW_TABS.map((tab) => {
                const selected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold transition-colors ${
                      selected ? 'text-espresso' : 'text-cream/70 hover:text-cream'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`card-seg-${tabGroupId}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-marigold"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="pt-3.5 min-h-[76px]">
            {activeTab === 'Visual' && (
              <div className="grid grid-cols-3 gap-2">
                {project.previewMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-cream/10 bg-espresso-charcoal/85 px-2.5 py-2"
                  >
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-cream/60">
                      {metric.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] font-semibold text-cream truncate">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Wireframe' && (
              <div className="rounded-xl border border-dashed border-iris/50 bg-espresso-charcoal/70 p-3 flex items-center justify-between gap-2 font-mono text-[10px] text-cream/85">
                {project.architectureFlow.length > 0 ? (
                  project.architectureFlow.map((step, i) => (
                    <React.Fragment key={step.node}>
                      <span className="rounded border border-cream/20 px-2 py-1 truncate">
                        {step.node}
                      </span>
                      {i < project.architectureFlow.length - 1 && (
                        <span className="text-marigold shrink-0">→</span>
                      )}
                    </React.Fragment>
                  ))
                ) : (
                  <span className="text-cream/75">{project.previewLabel} · Modular UI Architecture</span>
                )}
              </div>
            )}

            {activeTab === 'Specs' && (
              <div className="rounded-xl border border-cream/10 bg-espresso-charcoal/85 px-3 py-2.5 font-mono text-[11px] text-cream/85 leading-relaxed">
                {project.highlights[0] || project.tagline}
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
              {project.category}
            </span>
            {project.badge && (
              <span className="rounded-full bg-amber/20 px-3 py-0.5 font-mono text-[11px] font-semibold text-ink-primary">
                {project.badge}
              </span>
            )}
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-ink-primary tracking-tight">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{project.summary}</p>
          </div>

          {/* Real Brand Vector Tech Stack */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-inset px-3 py-1 font-mono text-[11px] font-medium text-ink-primary"
              >
                <BrandLogo name={tech} className="w-3.5 h-3.5" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 border-t border-hairline px-6 py-4 bg-surface-inset/45">
        {project.hasCaseStudy && (
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-espresso px-4 py-1.5 font-mono text-xs font-semibold text-cream transition-colors hover:bg-iris hover:text-white"
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-ink-primary transition-colors hover:border-iris"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
          </a>
        )}

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-ink-secondary transition-colors hover:border-iris hover:text-ink-primary"
        >
          <BrandLogo name="GitHub" className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </motion.article>
  );
};
