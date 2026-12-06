import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';

const achievementPhotosGlob = import.meta.glob(
  '/public/images/achievements/*.{png,jpg,jpeg,webp}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

interface PrideMilestone {
  id: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  to: string;
  tone: 'iris' | 'amber';
  brandKey: string;
  photoMatch: string;
  fallbackPhoto: string;
}

const PRIDE_MILESTONES: PrideMilestone[] = [
  {
    id: 'techraga',
    label: "TECHRAGA '26 — 1st Prize",
    shortLabel: "TECHRAGA '26",
    subtitle: '1st Prize Winner • FoodBridge Real-Time Food Rescue Platform',
    to: '/achievements',
    tone: 'amber',
    brandKey: 'techraga',
    photoMatch: 'tech raga img 1',
    fallbackPhoto: '/images/achievements/tech raga img 1.jpeg',
  },
  {
    id: 'hackp',
    label: "Google Bengaluru — HAC'KP 2026 National Finalist",
    shortLabel: "Google HAC'KP",
    subtitle: 'National Finalist @ Google Ananta Campus, Bengaluru',
    to: '/achievements',
    tone: 'iris',
    brandKey: 'google',
    photoMatch: 'hackp img 1',
    fallbackPhoto: '/images/achievements/hackp img 1.jpg',
  },
  {
    id: 'nit-trichy',
    label: 'NIT Trichy — AI For ALL Top 55 / 650+',
    shortLabel: 'NIT Trichy',
    subtitle: 'Top 55 out of 650+ Teams • AI For ALL National Hackathon',
    to: '/achievements',
    tone: 'amber',
    brandKey: 'nit-trichy',
    photoMatch: 'nit img 1',
    fallbackPhoto: '/images/achievements/nit img 1.jpg',
  },
  {
    id: 'gsa',
    label: 'Google Student Ambassador',
    shortLabel: 'Google Ambassador',
    subtitle: 'Official Campus Developer Advocate & Gemini Workshop Lead',
    to: '/experience',
    tone: 'iris',
    brandKey: 'google',
    photoMatch: 'google ambasdor img 1',
    fallbackPhoto: '/images/achievements/Google ambasdor img 1.jpeg',
  },
  {
    id: 'gdgoc',
    label: 'GDGoC — Captain, Relations Management',
    shortLabel: 'GDGoC Captain',
    subtitle: 'Google Developer Groups On Campus — External Partnerships & Outreach',
    to: '/experience',
    tone: 'amber',
    brandKey: 'google',
    photoMatch: 'gdgoc core member',
    fallbackPhoto: '/images/achievements/GDGoC Core Member.png',
  },
  {
    id: 'quantum-x',
    label: 'Quantum X Club Secretary',
    shortLabel: 'Quantum X',
    subtitle: 'Department Technical Club Secretary • Workshops & Peer Coding',
    to: '/experience',
    tone: 'iris',
    brandKey: 'quantum-x',
    photoMatch: 'quantum x - img 1',
    fallbackPhoto: '/images/achievements/quantum x - img 1.jpg',
  },
  {
    id: 'infosys',
    label: 'Infosys Springboard — Python Developer Intern',
    shortLabel: 'Python Intern',
    subtitle: 'Virtual Internship 7.0 • Python, FastAPI, REST APIs & AES-256 Vault',
    to: '/experience',
    tone: 'amber',
    brandKey: 'infosys',
    photoMatch: 'infosys sprinboard',
    fallbackPhoto: '/images/achievements/infosys sprinboard  img1.jpeg',
  },
  {
    id: 'thiranex',
    label: 'Thiranex Intern',
    shortLabel: 'Thiranex',
    subtitle: 'Full-Stack Web Engineering Internship',
    to: '/experience',
    tone: 'iris',
    brandKey: 'thiranex',
    photoMatch: 'thinex img 1',
    fallbackPhoto: '/images/achievements/thinex img 1.jpeg',
  },
  {
    id: 'dsa-stats',
    label: '2,847+ Algorithmic Problems Solved',
    shortLabel: '2,847+ Solved',
    subtitle: '214-Day Max Streak • CodeChef 2-Star (Peak 1570) • 72 Contests',
    to: '/links',
    tone: 'amber',
    brandKey: 'codolio',
    photoMatch: 'techraga img 2',
    fallbackPhoto: '/images/achievements/techraga img 2.jpeg',
  },
  {
    id: 'cong-moe',
    label: 'ConG-MoE v2 NLP Research',
    shortLabel: 'ConG-MoE v2',
    subtitle: '74.49% Mixed-Sentiment Recall @ 0.33 ms Single-Core CPU Latency',
    to: '/research',
    tone: 'iris',
    brandKey: 'hugging face',
    photoMatch: 'nit img 2',
    fallbackPhoto: '/images/achievements/nit img 2.jpg',
  },
  {
    id: 'is-a-dev',
    label: 'is-a-dev/register Contributor',
    shortLabel: 'is-a-dev OSS',
    subtitle: 'Verified Open-Source Contributor • cibik.is-a.dev',
    to: '/achievements',
    tone: 'amber',
    brandKey: 'github',
    photoMatch: 'hackp img 2',
    fallbackPhoto: '/images/achievements/hackp img 2.jpg',
  },
  {
    id: 'sih-2026',
    label: 'SIH 2026 Institutional Nominee',
    shortLabel: 'SIH 2026',
    subtitle: 'Smart India Hackathon 2026 Official KCE Institutional Nominee',
    to: '/achievements',
    tone: 'iris',
    brandKey: 'sih',
    photoMatch: 'tech raga img 3',
    fallbackPhoto: '/images/achievements/tech raga img 3.jpg',
  },
];

function resolveAchievementPhoto(matchKey: string, fallback: string): string {
  const normalizedMatch = matchKey.toLowerCase();
  for (const [rawPath, url] of Object.entries(achievementPhotosGlob)) {
    if (rawPath.toLowerCase().includes(normalizedMatch)) {
      return typeof url === 'string' ? url.replace(/^\/public/, '') : rawPath.replace(/^\/public/, '');
    }
  }
  return fallback;
}

export const PrideMarqueeRunner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides = useMemo(
    () =>
      PRIDE_MILESTONES.map((m) => ({
        ...m,
        photoUrl: resolveAchievementPhoto(m.photoMatch, m.fallbackPhoto),
      })),
    []
  );

  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (paused || lightboxOpen || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused, lightboxOpen, shouldReduceMotion, slides.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % slides.length);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, slides.length]);

  const doubled = [...slides, ...slides];

  return (
    <div
      className="w-full max-w-2xl overflow-x-hidden space-y-4 pt-2"
      aria-label="Synchronized pride milestones and achievement gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Part 1: Running Pride Marquee with Official Logos */}
      <div className="liquid-glass rounded-2xl p-2 overflow-hidden">
        <div className="group relative overflow-hidden">
          <div
            className={`flex w-max gap-2.5 ${
              shouldReduceMotion
                ? 'flex-wrap w-full'
                : 'animate-[marquee_44s_linear_infinite] group-hover:[animation-play-state:paused]'
            }`}
          >
            {(shouldReduceMotion ? slides : doubled).map((item, idx) => {
              const isSelected = item.id === activeSlide.id;
              const realIdx = idx % slides.length;
              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(realIdx)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'border-iris bg-iris text-white shadow-sm scale-[1.02]'
                      : item.tone === 'amber'
                      ? 'border-amber/35 bg-surface/90 text-ink-primary hover:border-amber'
                      : 'border-iris/30 bg-surface/90 text-ink-primary hover:border-iris'
                  }`}
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm">
                    <BrandLogo name={item.brandKey} className="h-3.5 w-3.5" />
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part 2: Synchronized Sliding Achievement Photo Showcase */}
      <div className="liquid-glass-card !rounded-[22px] p-2.5 sm:p-3 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          {/* Sliding Photo Frame */}
          <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-[16/11] overflow-hidden rounded-2xl bg-espresso-charcoal border border-hairline group">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.id}
                src={activeSlide.photoUrl}
                alt={activeSlide.label}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 24, scale: 1.03 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxOpen(true)}
                className="h-full w-full object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-105"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect ${activeSlide.label} photo`}
              className="absolute bottom-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-espresso/80 text-white backdrop-blur-md border border-white/25 hover:bg-iris transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Active Milestone Details & Controls */}
          <div className="sm:col-span-7 flex flex-col justify-between gap-2.5 px-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-iris font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" aria-hidden="true" />
                Milestone {String(activeIndex + 1).padStart(2, '0')} / {slides.length}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  aria-label="Previous achievement"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                  aria-label="Next achievement"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-1"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white p-0.5 shadow-sm border border-hairline">
                    <BrandLogo name={activeSlide.brandKey} className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary line-clamp-1">
                    {activeSlide.label}
                  </h3>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                  {activeSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              {/* Clickable milestone indicator pills */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[180px] sm:max-w-[220px]">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${s.label}`}
                    className={`h-1.5 rounded-full transition-all duration-300 shrink-0 ${
                      idx === activeIndex
                        ? 'w-5 bg-iris'
                        : 'w-1.5 bg-ink-secondary/30 hover:bg-amber'
                    }`}
                  />
                ))}
              </div>

              <Link
                to={activeSlide.to}
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-iris hover:underline shrink-0"
              >
                <span>View All</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.label}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl liquid-glass-card p-3 sm:p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-amber font-semibold">
                    Verified Milestone
                  </p>
                  <h4 className="font-display text-base sm:text-xl font-bold text-ink-primary truncate">
                    {activeSlide.label}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-espresso-charcoal max-h-[70dvh] flex items-center justify-center">
                <img
                  src={activeSlide.photoUrl}
                  alt={activeSlide.label}
                  className="max-h-[70dvh] w-auto object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-ink-secondary">{activeSlide.subtitle}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
