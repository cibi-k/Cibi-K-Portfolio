import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { TechLogo } from '@/components/ui/TechLogo';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { FLAGSHIP_PROJECTS } from '@/data/projects';

export const ProjectCaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug && p.hasCaseStudy);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  if (!project) {
    return (
      <div className="page-container py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-extrabold text-espresso">
          Case Study Not Found
        </h1>
        <p className="text-umber">The requested project case study could not be located.</p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 font-mono text-xs font-semibold text-marigold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <BreadcrumbHeader
        eyebrow={project.category}
        titlePrefix={project.title}
        titleHighlight="Case Study"
        description={project.tagline}
        breadcrumbLabel={project.title}
        parentRoute={{ label: 'Projects', to: '/projects' }}
      />

      <section className="page-container py-14 sm:py-16 space-y-12">
        {/* Top Action & Stack Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-hairline">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-white px-3 py-1.5 font-mono text-xs font-semibold text-espresso"
              >
                <TechLogo name={tech} className="h-4 w-4" />
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-marigold px-5 py-2 font-mono text-xs font-bold text-espresso transition-colors hover:bg-marigold-gold"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-espresso px-5 py-2 font-mono text-xs font-bold text-cream transition-colors hover:bg-espresso-soft"
            >
              <Github className="h-4 w-4 text-marigold" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          </div>
        </div>

        {/* Interactive System Architecture Flow Diagram */}
        <div className="chamfer-card bg-espresso bg-blueprint-hatch border border-espresso p-6 sm:p-10 text-cream space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-marigold">
                Interactive System Architecture
              </span>
              <h2 className="font-display text-2xl font-extrabold text-cream mt-1">
                Data &amp; Control Flow
              </h2>
            </div>
            <span className="font-mono text-xs text-cream/65">
              Click any node to inspect stage details
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {project.architectureFlow.map((step, idx) => {
              const active = idx === activeNodeIndex;
              return (
                <button
                  key={step.node}
                  type="button"
                  onClick={() => setActiveNodeIndex(idx)}
                  className={`relative text-left chamfer-sm p-5 border transition-all ${
                    active
                      ? 'bg-marigold text-espresso border-marigold shadow-lg'
                      : 'bg-espresso-charcoal text-cream border-cream/15 hover:border-marigold/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-xs font-bold ${
                        active ? 'text-espresso' : 'text-marigold'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {idx < project.architectureFlow.length - 1 && (
                      <ArrowRight
                        className={`hidden md:block h-4 w-4 ${
                          active ? 'text-espresso' : 'text-cream/40'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="font-display text-lg font-extrabold">{step.node}</h3>
                  <p
                    className={`mt-1 font-mono text-xs ${
                      active ? 'text-espresso/80' : 'text-cream/70'
                    }`}
                  >
                    {step.role}
                  </p>
                </button>
              );
            })}
          </div>

          {project.architectureFlow[activeNodeIndex] && (
            <div className="rounded-lg border border-cream/15 bg-espresso-charcoal/90 p-5">
              <span className="font-mono text-xs uppercase tracking-wider text-marigold">
                Stage 0{activeNodeIndex + 1} · {project.architectureFlow[activeNodeIndex].node}
              </span>
              <p className="mt-1.5 text-sm sm:text-base text-cream/90 leading-relaxed">
                {project.architectureFlow[activeNodeIndex].detail}
              </p>
            </div>
          )}
        </div>

        {/* Problem & Implementation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="chamfer-card border border-hairline bg-white p-7 space-y-3">
            <h2 className="font-display text-xl font-extrabold text-espresso">
              Problem Addressed
            </h2>
            <p className="text-sm sm:text-base text-umber leading-relaxed">{project.problem}</p>
          </div>

          <div className="chamfer-card border border-hairline bg-white p-7 space-y-3">
            <h2 className="font-display text-xl font-extrabold text-espresso">
              Technical Implementation
            </h2>
            <p className="text-sm sm:text-base text-umber leading-relaxed">
              {project.implementation}
            </p>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="chamfer-card border border-hairline bg-white p-7 space-y-4">
          <h2 className="font-display text-xl font-extrabold text-espresso">
            Key Engineering Highlights
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none m-0 p-0">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-espresso">
                <CheckCircle2 className="h-4 w-4 text-marigold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-espresso hover:text-marigold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
