import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ThreeRaySparkle } from './SparkleAccent';
import { TechPatternOverlay, TechPatternVariant } from './TechPatternOverlay';

interface BreadcrumbHeaderProps {
  eyebrow?: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  breadcrumbLabel: string;
  parentRoute?: { label: string; to: string };
  pattern?: TechPatternVariant;
}

export const BreadcrumbHeader: React.FC<BreadcrumbHeaderProps> = ({
  eyebrow,
  titlePrefix,
  titleHighlight,
  description,
  breadcrumbLabel,
  parentRoute,
  pattern = 'hero',
}) => {
  return (
    <section className="relative overflow-hidden bg-tech-dot-grid border-b border-hairline">
      <TechPatternOverlay variant={pattern} accentColor="#FBA918" />

      <div className="page-container relative z-10 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-secondary">
          <Link to="/" className="hover:text-ink-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
          {parentRoute && (
            <>
              <Link to={parentRoute.to} className="hover:text-ink-primary transition-colors">
                {parentRoute.label}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
            </>
          )}
          <span className="rounded-full bg-espresso px-3 py-0.5 font-semibold text-marigold">
            {breadcrumbLabel}
          </span>
        </nav>

        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.18em] font-semibold text-marigold mb-3">
            {eyebrow}
          </p>
        )}

        <div className="relative inline-block max-w-4xl">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-ink-primary leading-[1.08] text-balance">
            {titlePrefix} <span className="text-marigold">{titleHighlight}</span>
          </h1>
          <ThreeRaySparkle className="hidden sm:block absolute -top-5 -right-8 h-7 w-7 text-marigold" />
        </div>

        <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
};
