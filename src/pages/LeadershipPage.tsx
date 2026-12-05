import React from 'react';
import { Calendar } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { BrandLogo } from '@/components/BrandLogo';
import { LEADERSHIP } from '@/data/portfolio';

export const LeadershipPage: React.FC = () => {
  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Campus & Developer Communities"
        titlePrefix="Technical"
        titleHighlight="Leadership"
        description="Driving developer workshops, peer coding sessions, and emerging technology initiatives across Karpagam College of Engineering."
        breadcrumbLabel="Leadership"
      />

      <section className="page-container py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP.map((item) => (
            <article
              key={item.organization}
              className="chamfer-card p-7 flex flex-col justify-between space-y-6 hover:border-marigold/70"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-espresso px-3.5 py-1.5 font-mono text-[11px] font-bold text-cream">
                    <BrandLogo name={item.organization} className="h-4 w-4 shrink-0" />
                    <span>{item.organization}</span>
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-xl font-extrabold text-ink-primary leading-snug">
                    {item.role}
                  </h2>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                    <Calendar className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
                    <span>{item.period}</span>
                  </p>
                </div>

                <p className="text-sm text-ink-secondary leading-relaxed">{item.summary}</p>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-hairline">
                {item.focus.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-hairline bg-surface-inset px-3 py-1 font-mono text-[11px] font-medium text-ink-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
