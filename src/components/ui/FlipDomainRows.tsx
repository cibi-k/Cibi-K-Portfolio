import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Cpu, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { ENGINEERING_DOMAINS } from '@/data/portfolio';
import { BrandLogo } from '@/components/BrandLogo';

const BENTO_META: Record<
  string,
  {
    spanClass: string;
    metric: string;
    badge: string;
    icon: React.ReactNode;
    accent: 'iris' | 'amber';
  }
> = {
  '01.': {
    spanClass: 'lg:col-span-7',
    metric: 'Real-Time Socket.IO • PostgreSQL',
    badge: "TECHRAGA '26 1st Prize",
    icon: <Layers className="h-4 w-4 text-iris" aria-hidden="true" />,
    accent: 'iris',
  },
  '02.': {
    spanClass: 'lg:col-span-5',
    metric: 'AES-256 Zero-Exposure • JWT/RBAC',
    badge: 'Infosys Springboard 7.0',
    icon: <ShieldCheck className="h-4 w-4 text-amber" aria-hidden="true" />,
    accent: 'amber',
  },
  '03.': {
    spanClass: 'lg:col-span-5',
    metric: '74.49% Recall • 0.33 ms CPU',
    badge: '20,000 Comments Benchmarked',
    icon: <Cpu className="h-4 w-4 text-amber" aria-hidden="true" />,
    accent: 'amber',
  },
  '04.': {
    spanClass: 'lg:col-span-7',
    metric: '2,847+ Solved • 214-Day Streak',
    badge: 'CodeChef 2★ (1570)',
    icon: <Terminal className="h-4 w-4 text-iris" aria-hidden="true" />,
    accent: 'iris',
  },
};

export const FlipDomainRows: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<string>('01.');
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {ENGINEERING_DOMAINS.map((domain, idx) => {
        const meta = BENTO_META[domain.index] ?? {
          spanClass: 'lg:col-span-6',
          metric: domain.subtitle,
          badge: domain.index,
          icon: <Layers className="h-4 w-4 text-iris" aria-hidden="true" />,
          accent: 'iris',
        };
        const isExpanded = expandedIndex === domain.index;

        return (
          <motion.article
            key={domain.index}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.008 }}
            onClick={() => setExpandedIndex(domain.index)}
            className={`${meta.spanClass} liquid-glass-card group relative overflow-hidden p-6 sm:p-7 cursor-pointer flex flex-col justify-between gap-5 ${
              isExpanded
                ? 'ring-1 ring-iris/45'
                : 'hover:border-iris/40'
            }`}
          >
            {/* Specular Ambient Corner Glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl transition-opacity duration-300 ${
                isExpanded ? 'opacity-65' : 'opacity-25 group-hover:opacity-50'
              }`}
              style={{
                background:
                  meta.accent === 'amber'
                    ? 'radial-gradient(circle, rgba(245,158,11,0.35), transparent 70%)'
                    : 'radial-gradient(circle, rgba(88,86,214,0.35), transparent 70%)',
              }}
            />

            <div className="relative z-10 space-y-4">
              {/* Top Row: Index + Live Metric Pill + Route Arrow */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-surface-inset border border-hairline shadow-sm">
                    {meta.icon}
                  </span>
                  <span className="font-mono text-xs font-bold text-iris">{domain.index}</span>
                  <span className="rounded-full border border-hairline bg-surface-inset/90 px-3 py-1 font-mono text-[11px] font-semibold text-ink-primary">
                    {meta.badge}
                  </span>
                </div>

                <Link
                  to={domain.route}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${domain.title} — ${domain.ctaLabel}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-marigold transition-transform duration-200 hover:scale-105 shadow-sm"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-primary tracking-tight">
                  {domain.title}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary leading-relaxed">
                  {domain.subtitle}
                </p>
              </div>

              {/* Live Telemetry Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-iris/25 bg-iris/10 px-3 py-1 font-mono text-[11px] font-semibold text-iris">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                <span>{meta.metric}</span>
              </div>

              {/* Interactive Expansion Detail */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.26 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-2 text-sm text-ink-secondary leading-relaxed border-t border-hairline">
                      {domain.summary}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Subsystem Tags + Expand Toggle */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-hairline/70">
              <div className="flex flex-wrap gap-1.5">
                {domain.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-inset/80 px-2.5 py-1 font-mono text-[11px] text-ink-primary"
                  >
                    <BrandLogo name={tech} className="h-3.5 w-3.5" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-iris">
                <span>{isExpanded ? 'Focused' : 'Inspect'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </span>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
};
