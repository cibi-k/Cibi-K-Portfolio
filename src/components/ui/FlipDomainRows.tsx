import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_DOMAINS } from '@/data/portfolio';

export const FlipDomainRows: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<string>('01.');
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-4">
      {ENGINEERING_DOMAINS.map((domain) => {
        const isActive = activeIndex === domain.index;
        return (
          <motion.div
            key={domain.index}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setActiveIndex(domain.index)}
            onClick={() => setActiveIndex(domain.index)}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveIndex(domain.index);
              }
            }}
            className={`chamfer-card transition-all duration-300 cursor-pointer ${
              isActive
                ? '!bg-espresso text-cream !border-espresso bg-blueprint-hatch'
                : 'text-ink-primary hover:border-marigold/80'
            }`}
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="font-mono text-lg sm:text-xl font-bold text-marigold tabular-nums shrink-0">
                    {domain.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                      {domain.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm ${
                        isActive ? 'text-cream/75' : 'text-ink-secondary'
                      }`}
                    >
                      {domain.subtitle}
                    </p>
                  </div>
                </div>

                <Link
                  to={domain.route}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${domain.title} — ${domain.ctaLabel}`}
                  className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full bg-marigold text-espresso transition-transform duration-200 hover:scale-105"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>

              {isActive && (
                <div className="mt-6 pt-5 border-t border-cream/15 sm:pl-14 space-y-4">
                  <p className="text-sm sm:text-base text-cream/85 leading-relaxed max-w-3xl">
                    {domain.summary}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {domain.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-cream/15 bg-espresso-charcoal px-3 py-1 font-mono text-xs text-cream/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={domain.route}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-marigold hover:underline"
                    >
                      <span>{domain.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
