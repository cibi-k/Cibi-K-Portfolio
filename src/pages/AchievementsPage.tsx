import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, FlaskConical, Maximize2, X } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { BrandLogo } from '@/components/BrandLogo';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { COMPETITIVE_STATS, RESEARCH } from '@/data/portfolio';
import { AchievementItem, MULTI_IMAGE_ACHIEVEMENTS } from '@/data/achievements';

const AchievementMediaFrame: React.FC<{
  src: string;
  alt: string;
  brandKey: string;
  event: string;
  outcome: string;
  kenBurns?: boolean;
  className?: string;
}> = ({
  src,
  alt,
  brandKey,
  event,
  outcome,
  kenBurns = false,
  className = 'h-64 w-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="h-64 w-full bg-espresso bg-blueprint-hatch flex flex-col items-center justify-center p-6 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/95 p-2 shadow-md mb-3">
          <BrandLogo name={brandKey} className="h-10 w-10" />
        </span>
        <span className="font-display text-base font-bold text-cream">{event}</span>
        <span className="mt-1 font-mono text-xs text-marigold">{outcome}</span>
      </div>
    );
  }

  return (
    <motion.img
      key={src}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      initial={kenBurns && !shouldReduceMotion ? { opacity: 0.35, scale: 1 } : false}
      animate={kenBurns && !shouldReduceMotion ? { opacity: 1, scale: 1.05 } : { opacity: 1 }}
      transition={{ duration: 4.2, ease: 'easeOut' }}
      className={className}
    />
  );
};

const AchievementGalleryCard: React.FC<{
  item: AchievementItem;
  onExpand: (item: AchievementItem, index: number) => void;
}> = ({ item, onExpand }) => {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const current = item.images[idx] ?? item.images[0];
  const hasMultiple = item.images.length > 1;

  useEffect(() => {
    if (!hasMultiple || paused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setIdx((p) => (p + 1) % item.images.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [hasMultiple, paused, shouldReduceMotion, item.images.length]);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((p) => (p - 1 + item.images.length) % item.images.length);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((p) => (p + 1) % item.images.length);
  };

  return (
    <article
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="chamfer-card overflow-hidden flex flex-col justify-between hover:border-iris/60"
    >
      <div>
        <div
          onClick={() => onExpand(item, idx)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onExpand(item, idx);
            }
          }}
          aria-label={`Inspect ${item.title} gallery`}
          className="group relative overflow-hidden border-b border-hairline cursor-pointer bg-espresso-charcoal"
        >
          <AnimatePresence mode="wait">
            <AchievementMediaFrame
              key={current.src}
              src={current.src}
              alt={current.caption}
              brandKey={item.brandKey}
              event={item.event}
              outcome={item.outcome}
              kenBurns={hasMultiple}
              className="aspect-[16/10] sm:aspect-auto sm:h-64 w-full object-cover"
            />
          </AnimatePresence>

          <span className="absolute top-3 left-3 rounded-full bg-espresso/90 px-3 py-1 font-mono text-[11px] font-bold text-marigold">
            {item.outcome} · {item.year}
          </span>

          {hasMultiple && (
            <span className="absolute top-3 right-3 rounded-full bg-espresso/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-cream tabular-nums">
              {idx + 1} / {item.images.length}
            </span>
          )}

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-espresso/85 text-cream hover:bg-marigold hover:text-espresso transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-espresso/85 text-cream hover:bg-marigold hover:text-espresso transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}

          <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-ink-primary shadow-md">
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        {/* Thumbnail Strip for Multi-Image Cards */}
        {hasMultiple && (
          <div className="flex items-center gap-2 px-6 pt-3 overflow-x-auto">
            {item.images.map((img, tIdx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setIdx(tIdx)}
                aria-label={`View slide ${tIdx + 1}`}
                className={`h-10 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  tIdx === idx ? 'border-amber scale-105' : 'border-hairline opacity-65 hover:opacity-100'
                }`}
              >
                <img src={img.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="p-6 space-y-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/95 p-0.5 border border-hairline">
              <BrandLogo name={item.brandKey} className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-ink-secondary">
              {item.event}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold text-ink-primary">{item.title}</h3>
          <p className="text-xs font-mono text-iris">{current.caption}</p>
          <p className="text-sm text-ink-secondary leading-relaxed">{item.summary}</p>
        </div>
      </div>

      <div className="px-6 pb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-hairline bg-surface-inset px-3 py-1 font-mono text-[11px] font-medium text-ink-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        {item.linkUrl && (
          <a
            href={item.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-iris hover:underline"
          >
            <span>{item.linkLabel || 'View'}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};

export const AchievementsPage: React.FC = () => {
  const [lightbox, setLightbox] = useState<{ item: AchievementItem; index: number } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.item.images.length) % prev.item.images.length,
              }
            : null
        );
      }
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.item.images.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Honors & Competitive Programming"
        titlePrefix="Achievements &"
        titleHighlight="Credentials"
        description="Auto-advancing hackathon & selection slideshows, open-source contributions, NLP benchmarks, and 2,847+ algorithmic problems solved."
        breadcrumbLabel="Achievements"
        pattern="research"
      />

      {/* Competitive Programming Highlight Strip */}
      <section className="page-container pt-14 pb-8" aria-labelledby="cp-heading">
        <div className="chamfer-card !bg-espresso bg-blueprint-hatch !border-espresso p-7 sm:p-9 text-cream space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cream/15 pb-5">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-marigold">
                <BrandLogo name="codolio" className="h-4 w-4" />
                <span>Competitive Programming</span>
              </span>
              <h2 id="cp-heading" className="font-display text-2xl sm:text-3xl font-bold">
                {COMPETITIVE_STATS.totalSolved} Problems Solved
              </h2>
            </div>

            <a
              href={COMPETITIVE_STATS.codolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-marigold px-5 py-2 font-mono text-xs font-bold text-espresso hover:bg-marigold-gold transition-colors"
            >
              <span>View Codolio Profile</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="rounded-xl border border-cream/15 bg-espresso-charcoal p-4">
              <span className="block font-display text-2xl font-bold text-marigold tabular-nums">
                {COMPETITIVE_STATS.totalSolved}
              </span>
              <span className="font-mono text-[11px] text-cream/75">Total Solved</span>
            </div>
            <div className="rounded-xl border border-cream/15 bg-espresso-charcoal p-4">
              <span className="block font-display text-2xl font-bold text-cream tabular-nums">
                {COMPETITIVE_STATS.curatedDsa}
              </span>
              <span className="font-mono text-[11px] text-cream/75">
                Curated DSA ({COMPETITIVE_STATS.mediumSolved}M / {COMPETITIVE_STATS.hardSolved}H)
              </span>
            </div>
            <div className="rounded-xl border border-cream/15 bg-espresso-charcoal p-4">
              <span className="block font-display text-2xl font-bold text-cream tabular-nums">
                {COMPETITIVE_STATS.maxStreak}
              </span>
              <span className="font-mono text-[11px] text-cream/75">Max Streak</span>
            </div>
            <div className="rounded-xl border border-cream/15 bg-espresso-charcoal p-4">
              <span className="block font-display text-2xl font-bold text-cream tabular-nums">
                {COMPETITIVE_STATS.activeDays}
              </span>
              <span className="font-mono text-[11px] text-cream/75">Active Days</span>
            </div>
            <div className="rounded-xl border border-cream/15 bg-espresso-charcoal p-4">
              <span className="block font-display text-2xl font-bold text-cream tabular-nums">
                {COMPETITIVE_STATS.contests}
              </span>
              <span className="font-mono text-[11px] text-cream/75">Contests Attended</span>
            </div>
            <div className="rounded-xl border border-cream/15 bg-espresso-charcoal p-4">
              <span className="block font-display text-2xl font-bold text-marigold tabular-nums">
                {COMPETITIVE_STATS.codechefRating}
              </span>
              <span className="font-mono text-[11px] text-cream/75">
                {COMPETITIVE_STATS.codechefBadge}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Image Animated Slideshow Gallery */}
      <section className="page-container py-10 sm:py-14" aria-labelledby="gallery-heading">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 id="gallery-heading" className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
              Hackathons, Selections &amp; <span className="text-amber">Proof Gallery</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-secondary">
            Hover to pause slideshow · Click to open Lightbox
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {MULTI_IMAGE_ACHIEVEMENTS.map((item) => (
            <AchievementGalleryCard
              key={item.id}
              item={item}
              onExpand={(selectedItem, index) => setLightbox({ item: selectedItem, index })}
            />
          ))}
        </div>

        {/* ConG-MoE v2 Research Benchmark Callout */}
        <div className="mt-8 tech-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-iris uppercase tracking-wider">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>{RESEARCH.modelName} NLP Research Benchmark</span>
            </span>
            <h3 className="font-display text-xl font-bold text-ink-primary">{RESEARCH.title}</h3>
            <p className="text-sm text-ink-secondary">
              20.55% → 74.49% mixed-sentiment recall (+31.0% macro-F1), 75.00% → 14.04%
              misclassification drop, and 0.33 ms single-core CPU latency.
            </p>
          </div>
          <Link
            to="/research"
            className="shrink-0 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-espresso px-5 py-2 font-mono text-xs font-bold text-marigold hover:bg-iris hover:text-white transition-colors"
          >
            <span>Inspect Research</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Full-Screen Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.item.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="w-full max-w-3xl ios-glass rounded-[28px] overflow-hidden shadow-studio-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-espresso px-5 py-4 text-cream">
              <div>
                <span className="font-mono text-[11px] text-marigold uppercase tracking-wider">
                  {lightbox.item.event}{' '}
                  {lightbox.item.images.length > 1 &&
                    `· ${lightbox.index + 1} / ${lightbox.item.images.length}`}
                </span>
                <h3 className="font-display text-lg font-bold">{lightbox.item.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream hover:bg-espresso-charcoal"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-espresso-charcoal flex items-center justify-center">
              <AchievementMediaFrame
                src={lightbox.item.images[lightbox.index].src}
                alt={lightbox.item.images[lightbox.index].caption}
                brandKey={lightbox.item.brandKey}
                event={lightbox.item.event}
                outcome={lightbox.item.outcome}
                className="max-h-[460px] w-full object-contain"
              />

              {lightbox.item.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.item.images.length) %
                                prev.item.images.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso/90 text-cream hover:bg-marigold hover:text-espresso"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index + 1) % prev.item.images.length }
                          : null
                      )
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso/90 text-cream hover:bg-marigold hover:text-espresso"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 space-y-2 bg-surface">
              <p className="font-mono text-xs font-semibold text-iris">
                {lightbox.item.images[lightbox.index].caption}
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">{lightbox.item.summary}</p>
            </div>
          </div>
        </div>
      )}

      <DarkCtaBanner />
    </div>
  );
};
