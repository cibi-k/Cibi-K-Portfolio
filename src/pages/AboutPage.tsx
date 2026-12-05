import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { BrandLogo } from '@/components/BrandLogo';
import { DualToneButton } from '@/components/ui/DualToneButton';
import { SITE_PROFILE, TECH_STACK_CATEGORIES } from '@/data/portfolio';
import { ABOUT_STORY_BLOCKS, CODING_PROFILES_HUB } from '@/data/about';
import { ACADEMICS_RECORDS } from '@/data/academics';

const logoFilesGlob = import.meta.glob(
  '/public/images/logos/*.{png,jpg,jpeg,webp,svg}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

function resolveEducationLogos() {
  let kceLogo = '/images/logos/kce logo.png';
  let schoolLogo = '';

  for (const [rawPath, resolvedUrl] of Object.entries(logoFilesGlob)) {
    const cleanUrl =
      typeof resolvedUrl === 'string'
        ? resolvedUrl.replace(/^\/public/, '')
        : rawPath.replace(/^\/public/, '');
    const lower = rawPath.toLowerCase();

    if (lower.includes('kce')) {
      kceLogo = cleanUrl;
    } else if (lower.includes('bala') || lower.includes('school')) {
      schoolLogo = cleanUrl;
    }
  }

  if (!schoolLogo) {
    for (const [rawPath, resolvedUrl] of Object.entries(logoFilesGlob)) {
      const lower = rawPath.toLowerCase();
      if (
        !lower.includes('kce') &&
        !lower.includes('web') &&
        !lower.includes('ck-logo') &&
        !lower.includes('quantum')
      ) {
        schoolLogo =
          typeof resolvedUrl === 'string'
            ? resolvedUrl.replace(/^\/public/, '')
            : rawPath.replace(/^\/public/, '');
        break;
      }
    }
  }

  return { kceLogo, schoolLogo };
}

export const AboutPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { kceLogo, schoolLogo } = useMemo(() => resolveEducationLogos(), []);

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Academic Foundation & Engineering Story"
        titlePrefix="About"
        titleHighlight="Cibi K"
        description="B.Tech Information Technology undergraduate at Karpagam College of Engineering engineering full-stack platforms, zero-exposure security backends, and low-latency NLP systems."
        breadcrumbLabel="About"
      />

      {/* SECTION 1 (TOP OF /about): EDUCATION VERTICAL TIMELINE */}
      <section
        id="academics"
        className="page-container py-16 sm:py-20 scroll-mt-24"
        aria-labelledby="academics-heading"
      >
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-iris font-semibold mb-2">
                Section 01 · Academic Foundation
              </p>
              <h2 id="academics-heading" className="font-display text-3xl font-bold text-ink-primary">
                Education — <span className="text-amber">College &amp; Schooling</span>
              </h2>
            </div>
            <Link
              to="/certificates"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-iris hover:underline"
            >
              <span>View 50+ Verified Certificates</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative pl-6 sm:pl-9 border-l-2 border-iris/35 space-y-6">
            {ACADEMICS_RECORDS.map((item, idx) => {
              const isCollege = idx === 0;
              const logoSrc = isCollege ? kceLogo : schoolLogo;
              return (
                <motion.article
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="relative liquid-glass-card p-6 sm:p-8 space-y-5"
                >
                  {/* Vertical Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] sm:-left-[43px] top-8 h-3.5 w-3.5 rounded-full border-2 border-canvas shadow-sm ${
                      isCollege ? 'bg-amber ring-4 ring-amber/20' : 'bg-iris ring-4 ring-iris/15'
                    }`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-sm border border-hairline">
                        {logoSrc ? (
                          <img
                            src={logoSrc}
                            alt={`${item.institution} logo`}
                            className="h-full w-full object-contain rounded-lg"
                          />
                        ) : (
                          <BrandLogo name={item.logoKey} className="h-9 w-9" />
                        )}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <span className="block font-mono text-xs uppercase tracking-widest text-iris font-semibold">
                          {item.level}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                          <a
                            href={item.institutionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:underline"
                          >
                            <span>{item.institution}</span>
                            <ArrowUpRight className="h-4 w-4 text-amber shrink-0" aria-hidden="true" />
                          </a>
                        </h3>
                        <p className="text-sm text-ink-secondary">
                          {item.program} · {item.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                      <span
                        className={`rounded-full px-3.5 py-1 font-mono text-xs font-semibold ${
                          isCollege
                            ? 'bg-marigold text-espresso'
                            : 'border border-hairline bg-surface-inset text-ink-primary'
                        }`}
                      >
                        {item.timeline} · {item.status}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-bold tabular-nums text-iris">
                        {item.scoreLabel}: {item.scoreValue}
                      </span>
                    </div>
                  </div>

                  {item.highlights && (
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-hairline list-none m-0 p-0">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="rounded-2xl border border-hairline bg-surface-inset/75 p-4 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                        >
                          {hl}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2 (DIRECTLY BELOW EDUCATION): ABOUT ME (PASSIONATE & EXECUTIVE TONE) */}
      <section className="border-t border-hairline bg-surface-inset/45 py-16 sm:py-20" aria-labelledby="about-me-heading">
        <div className="page-container space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-iris font-semibold mb-2">
              Section 02 · Engineering Philosophy
            </p>
            <h2 id="about-me-heading" className="font-display text-3xl font-bold text-ink-primary">
              About <span className="text-amber">Me</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {ABOUT_STORY_BLOCKS.map((block) => (
              <div key={block.id} className="lg:col-span-6 ios-glass-card p-6 sm:p-8 space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                  {block.heading}
                </h3>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <DualToneButton
              label="Get Resume ↗"
              href={SITE_PROFILE.resumeUrl}
              external
              variant="light"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: TECH STACK & CORE CS */}
      <section className="page-container py-16 sm:py-20" aria-labelledby="stack-heading">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-iris font-semibold mb-2">
            Technical Capabilities
          </p>
          <h2 id="stack-heading" className="font-display text-3xl font-bold text-ink-primary">
            Tech Stack &amp; <span className="text-amber">Core CS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECH_STACK_CATEGORIES.map((group) => (
            <div key={group.category} className="tech-card p-6 space-y-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-primary border-b border-hairline pb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface-inset px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-iris"
                  >
                    <BrandLogo name={item} className="h-4 w-4 shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: CODING & TECHNICAL PROFILES HUB */}
      <section className="border-t border-hairline bg-surface-inset/45 py-16 sm:py-20" aria-labelledby="profiles-hub-heading">
        <div className="page-container">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-iris font-semibold mb-2">
              Verified Developer Profiles
            </p>
            <h2 id="profiles-hub-heading" className="font-display text-3xl font-bold text-ink-primary">
              Coding &amp; Technical <span className="text-amber">Profiles Hub</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CODING_PROFILES_HUB.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group tech-card p-5 flex flex-col justify-between gap-4 hover:border-iris"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-inset border border-hairline">
                    <BrandLogo name={profile.platformKey} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-secondary group-hover:text-iris transition-colors"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-ink-primary">
                    {profile.name}
                  </h3>
                  <p className="font-mono text-xs text-amber font-semibold mt-0.5">
                    {profile.handle}
                  </p>
                  <p className="text-xs text-ink-secondary mt-1.5 leading-relaxed">
                    {profile.metric}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
