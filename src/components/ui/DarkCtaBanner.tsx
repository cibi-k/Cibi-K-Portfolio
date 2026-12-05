import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_PROFILE } from '@/data/portfolio';
import { DualToneButton } from './DualToneButton';
import { ThreeRaySparkle } from './SparkleAccent';

const FLOATING_TECH_PILLS = [
  { label: 'React.js', rotate: -5, tone: 'amber' as const, duration: 7.5 },
  { label: 'FastAPI', rotate: 4, tone: 'dark' as const, duration: 8.5 },
  { label: 'AES-256', rotate: -3, tone: 'amber' as const, duration: 9.2 },
  { label: 'ConG-MoE v2', rotate: 5, tone: 'dark' as const, duration: 7.8 },
  { label: 'PostgreSQL', rotate: -4, tone: 'amber' as const, duration: 8.8 },
  { label: 'AWS Cloud', rotate: 3, tone: 'dark' as const, duration: 9.5 },
  { label: 'C++ / DSA', rotate: -5, tone: 'amber' as const, duration: 8.1 },
];

export const DarkCtaBanner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="page-container py-14 sm:py-20" aria-labelledby="cta-banner-heading">
      <div className="relative overflow-hidden chamfer-card !bg-espresso bg-blueprint-hatch !border-espresso-charcoal px-6 pt-12 pb-16 sm:px-12 sm:pt-16 sm:pb-20 text-cream shadow-studio-dark">
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-espresso-charcoal px-4 py-1.5 font-mono text-xs text-marigold">
            <span>{SITE_PROFILE.availability}</span>
          </div>

          <div className="relative inline-block">
            <h2
              id="cta-banner-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] text-balance"
            >
              Got a Challenging Engineering Problem?{' '}
              <span className="text-marigold">Let&apos;s Build It Together!</span>
            </h2>
            <ThreeRaySparkle className="hidden sm:block absolute -top-5 -right-7 h-6 w-6 text-marigold" />
          </div>

          <p className="text-sm sm:text-base text-cream/75 max-w-xl mx-auto leading-relaxed">
            Open to software engineering internships, full-stack &amp; cloud security roles, and
            applied AI/NLP research collaborations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <DualToneButton label="Contact Me" to="/contact" variant="dark" />
          </div>
        </div>

        {/* Slowly Floating Tilted Tech Pills */}
        <div className="relative z-10 mt-12 pt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {FLOATING_TECH_PILLS.map((pill, idx) => (
            <motion.span
              key={pill.label}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
              }
              transition={{
                duration: pill.duration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ rotate: `${pill.rotate}deg` }}
              className={`inline-block rounded-full px-4 py-1.5 font-mono text-xs font-semibold shadow-sm ${
                pill.tone === 'amber'
                  ? 'bg-marigold text-espresso'
                  : 'bg-espresso-charcoal text-cream border border-cream/15'
              }`}
            >
              {pill.label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};
