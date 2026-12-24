import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-tech-dot-grid border-b border-hairline">
      <TechPatternOverlay variant={pattern} accentColor="#5856D6" />

      <div className="page-container relative z-10 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <motion.div
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
        >
          <motion.nav
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
            }}
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-secondary"
          >
            <Link to="/" className="hover:text-ink-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            {parentRoute && (
              <>
                <Link to={parentRoute.to} className="hover:text-ink-primary transition-colors">
                  {parentRoute.label}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              </>
            )}
            <span className="rounded-full bg-espresso px-3 py-0.5 font-semibold text-marigold">
              {breadcrumbLabel}
            </span>
          </motion.nav>

          {eyebrow && (
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
              }}
              className="font-mono text-xs uppercase tracking-[0.18em] font-semibold text-iris mb-3"
            >
              {eyebrow}
            </motion.p>
          )}

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.42 } },
            }}
            className="relative inline-block max-w-4xl"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-ink-primary leading-[1.08] text-balance">
              {titlePrefix}{' '}
              <span className="relative inline-block px-2 py-0.5 rounded-lg border border-iris/40 bg-iris/10 text-amber">
                {titleHighlight}
                <span className="absolute -top-1 -left-1 h-1.5 w-1.5 border border-iris bg-white" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 h-1.5 w-1.5 border border-iris bg-white" aria-hidden="true" />
                <span className="absolute -bottom-1 -left-1 h-1.5 w-1.5 border border-iris bg-white" aria-hidden="true" />
                <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 border border-iris bg-white" aria-hidden="true" />
              </span>
            </h1>
            <ThreeRaySparkle className="hidden sm:block absolute -top-5 -right-8 h-7 w-7 text-marigold" />
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl"
          >
            {description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
