import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { BrandLogo } from '@/components/BrandLogo';
import { LiquidGlassTabs } from '@/components/ui/OpticalGlassPrimitives';
import { ExperienceCategory, MERGED_EXPERIENCE_TIMELINE } from '@/data/experience';

const FILTER_TABS: ('All' | ExperienceCategory)[] = [
  'All',
  'Internships',
  'Leadership & Communities',
];

export const ExperiencePage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ExperienceCategory>('All');
  const shouldReduceMotion = useReducedMotion();

  const filtered =
    filter === 'All'
      ? MERGED_EXPERIENCE_TIMELINE
      : MERGED_EXPERIENCE_TIMELINE.filter((item) => item.category === filter);

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Engineering & Leadership Timeline"
        titlePrefix="Experience &"
        titleHighlight="Leadership"
        description="Chronological timeline of software engineering internships, campus ambassador programs, and technical community leadership."
        breadcrumbLabel="Experience"
        pattern="engineering"
      />

      <section className="page-container py-14 sm:py-16">
        {/* Smoked Optical Glass Filter Tabs */}
        <div className="mb-10">
          <LiquidGlassTabs
            layoutId="exp-filter-pill"
            ariaLabel="Filter experience timeline"
            value={filter}
            onChange={setFilter}
            options={FILTER_TABS.map((t) => ({ id: t, label: t }))}
          />
        </div>

        {/* Chronological Timeline */}
        <div className="relative space-y-8 border-l-2 border-iris/35 pl-6 sm:pl-10">
          {filtered.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative"
            >
              <span
                className={`absolute -left-[33px] sm:-left-[49px] top-6 h-4 w-4 rounded-full border-2 ${
                  idx === 0 ? 'border-espresso bg-marigold ring-4 ring-marigold/20' : 'border-iris bg-surface'
                }`}
                aria-hidden="true"
              />

              <div className="liquid-glass-card optical-sheen relative overflow-hidden p-6 sm:p-8 space-y-5 hover:border-iris/60">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-hairline pb-5">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/95 p-2 shadow-sm border border-hairline">
                      <BrandLogo name={exp.brandKey} className="h-8 w-8" />
                    </span>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-iris uppercase tracking-wider">
                          {exp.organization}
                        </span>
                        <span className="rounded-full border border-hairline bg-surface-inset px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink-secondary">
                          {exp.employmentType}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl font-bold text-ink-primary">
                        {exp.role}
                      </h2>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 font-mono text-xs text-ink-secondary shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-iris" aria-hidden="true" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                <p className="text-base text-ink-secondary leading-relaxed">{exp.summary}</p>

                <ul className="space-y-2 text-sm sm:text-base text-ink-primary list-disc pl-5">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-inset px-3 py-1.5 font-mono text-xs font-medium text-ink-primary"
                    >
                      <BrandLogo name={tech} className="h-3.5 w-3.5" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
