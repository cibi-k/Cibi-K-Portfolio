import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, ExternalLink, FlaskConical, Github } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { TechLogo } from '@/components/ui/TechLogo';
import { RESEARCH } from '@/data/portfolio';

export const ResearchPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Applied NLP Research"
        titlePrefix="Tanglish Sentiment"
        titleHighlight="Classification"
        description={RESEARCH.title}
        breadcrumbLabel="Research"
        pattern="research"
      />

      <section className="page-container py-14 sm:py-16 space-y-12">
        {/* Top Summary + Links */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.38 }}
          className="liquid-glass-card optical-sheen relative overflow-hidden p-7 sm:p-9 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-espresso px-3.5 py-1.5 font-mono text-xs font-semibold text-marigold">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{RESEARCH.modelName} · {RESEARCH.corpusSize} Comments</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={RESEARCH.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-marigold px-5 py-2 font-mono text-xs font-bold text-espresso hover:bg-marigold-gold transition-colors"
              >
                <TechLogo name="Hugging Face" className="h-4 w-4" />
                <span>Hugging Face Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={RESEARCH.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-espresso px-5 py-2 font-mono text-xs font-bold text-cream hover:bg-espresso-soft transition-colors"
              >
                <Github className="h-4 w-4 text-marigold" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-primary">
            {RESEARCH.title}
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed max-w-4xl">{RESEARCH.summary}</p>
        </motion.div>

        {/* Animated Benchmark Comparison Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            {RESEARCH.metrics.map((metric) => (
              <div
                key={metric.label}
                className="liquid-glass-card optical-sheen relative overflow-hidden p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-extrabold text-ink-primary">
                    {metric.label}
                  </h3>
                  <span className="rounded-full bg-marigold/20 px-3 py-1 font-mono text-xs font-bold text-amber">
                    {metric.delta}
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Baseline Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-xs text-ink-secondary">
                      <span>Baseline</span>
                      <span className="font-semibold text-ink-primary tabular-nums">
                        {metric.before}
                      </span>
                    </div>
                    <div className="h-3.5 w-full rounded-full bg-surface-inset overflow-hidden border border-hairline">
                      <motion.div
                        initial={{ width: shouldReduceMotion ? `${metric.beforeNum}%` : 0 }}
                        whileInView={{ width: `${metric.beforeNum}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="h-full rounded-full bg-umber/50"
                      />
                    </div>
                  </div>

                  {/* ConG-MoE v2 Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-xs text-espresso">
                      <span className="font-semibold">{RESEARCH.modelName}</span>
                      <span className="font-bold text-espresso tabular-nums">{metric.after}</span>
                    </div>
                    <div className="h-3.5 w-full rounded-full bg-cream overflow-hidden border border-hairline">
                      <motion.div
                        initial={{ width: shouldReduceMotion ? `${metric.afterNum}%` : 0 }}
                        whileInView={{ width: `${metric.afterNum}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
                        className="h-full rounded-full bg-marigold"
                      />
                    </div>
                  </div>
                </div>

                <p className="text-sm text-umber">{metric.note}</p>
              </div>
            ))}
          </div>

          {/* Single-Core CPU Latency Callout */}
          <div className="lg:col-span-4 chamfer-card bg-espresso bg-blueprint-hatch border border-espresso p-7 text-cream flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-marigold">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Inference Efficiency</span>
              </span>
              <div className="font-display text-5xl font-extrabold text-marigold tabular-nums pt-2">
                {RESEARCH.latency}
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-cream/70">
                Single-Core CPU Latency
              </p>
            </div>

            <p className="text-sm text-cream/80 leading-relaxed">{RESEARCH.latencyNote}</p>

            <div className="rounded-lg border border-cream/15 bg-espresso-charcoal p-4 font-mono text-xs text-cream/85 space-y-1">
              <div>Architectures Evaluated: {RESEARCH.architecturesEvaluated}</div>
              <div>Dataset: {RESEARCH.corpusSize} Tanglish comments</div>
              <div>Deployment: GPU-free moderation</div>
            </div>
          </div>
        </div>

        {/* ConG-MoE v2 Three-Head Ensemble */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-espresso">
            {RESEARCH.modelName} Three-Head <span className="text-marigold">Architecture</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESEARCH.architectureHeads.map((head) => (
              <div
                key={head.head}
                className="chamfer-card border border-hairline bg-white p-6 space-y-2.5"
              >
                <h3 className="font-display text-base font-extrabold text-espresso">
                  {head.head}
                </h3>
                <p className="text-sm text-umber leading-relaxed">{head.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
