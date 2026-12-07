import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

interface ShowcaseSlide {
  id: string;
  title: string;
  event: string;
  subtitle: string;
  to: string;
  brandKey: string;
  photoMatch: string;
  fallbackPhoto: string;
}

interface MarqueeItem {
  id: string;
  label: string;
  to: string;
  tone: 'iris' | 'amber';
  brandKey: string;
  slideId?: string;
}

const PHOTO_SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'techraga',
    title: "TECHRAGA '26 — 1st Prize",
    event: 'National Hackathon · FoodBridge',
    subtitle: '1st Prize Winner • FoodBridge Real-Time Food Rescue Platform',
    to: '/achievements',
    brandKey: 'techraga',
    photoMatch: 'tech raga img 1',
    fallbackPhoto: '/images/achievements/tech raga img 1.jpeg',
  },
  {
    id: 'hackp',
    title: "Google Bengaluru — HAC'KP 2026 National Finalist",
    event: 'Google Ananta Campus · Bengaluru',
    subtitle: 'National Finalist @ Google Ananta Campus, Bengaluru',
    to: '/achievements',
    brandKey: 'google',
    photoMatch: 'hackp img 1',
    fallbackPhoto: '/images/achievements/hackp img 1.jpg',
  },
  {
    id: 'nit-trichy',
    title: 'NIT Trichy — AI For ALL Top 55 / 650+',
    event: 'National Institute of Technology · Tiruchirappalli',
    subtitle: 'Top 55 out of 650+ Teams • AI For ALL National Hackathon',
    to: '/achievements',
    brandKey: 'nit-trichy',
    photoMatch: 'nit img 1',
    fallbackPhoto: '/images/achievements/nit img 1.jpg',
  },
  {
    id: 'gsa',
    title: 'Google Student Ambassador',
    event: 'Google Developer Ecosystem · Sem 2, 2026',
    subtitle: 'Official Campus Developer Advocate & Gemini Workshop Lead',
    to: '/experience',
    brandKey: 'google',
    photoMatch: 'google ambasdor img 1',
    fallbackPhoto: '/images/achievements/Google ambasdor img 1.jpeg',
  },
  {
    id: 'gdgoc',
    title: 'GDGoC — Captain, Relations Management',
    event: 'GDG On Campus · Karpagam College of Engineering',
    subtitle: 'External Developer Partnerships, Speaker Relations & Technical Outreach',
    to: '/experience',
    brandKey: 'google',
    photoMatch: 'gdgoc core member',
    fallbackPhoto: '/images/achievements/GDGoC Core Member.png',
  },
  {
    id: 'quantum-x',
    title: 'Quantum X Club Secretary',
    event: 'Karpagam College of Engineering',
    subtitle: 'Department Technical Club Secretary • Workshops & Peer Coding',
    to: '/experience',
    brandKey: 'quantum-x',
    photoMatch: 'quantum x - img 1',
    fallbackPhoto: '/images/achievements/quantum x - img 1.jpg',
  },
  {
    id: 'infosys',
    title: 'Infosys Springboard — Python Developer Intern',
    event: 'Virtual Internship 7.0 · Bengaluru',
    subtitle: 'Python, FastAPI, REST APIs, PostgreSQL/MongoDB & AES-256 Vault',
    to: '/experience',
    brandKey: 'infosys',
    photoMatch: 'infosys sprinboard',
    fallbackPhoto: '/images/achievements/infosys sprinboard  img1.jpeg',
  },
  {
    id: 'thiranex',
    title: 'Thiranex — Full-Stack Developer Intern',
    event: 'Thiranex Engineering Internship',
    subtitle: 'Full-Stack Web Engineering Internship',
    to: '/experience',
    brandKey: 'thiranex',
    photoMatch: 'thinex img 1',
    fallbackPhoto: '/images/achievements/thinex img 1.jpeg',
  },
];

const MARQUEE_MILESTONES: MarqueeItem[] = [
  { id: 'techraga', label: "TECHRAGA '26 — 1st Prize", to: '/achievements', tone: 'amber', brandKey: 'techraga', slideId: 'techraga' },
  { id: 'hackp', label: "Google Bengaluru — HAC'KP 2026 National Finalist", to: '/achievements', tone: 'iris', brandKey: 'google', slideId: 'hackp' },
  { id: 'nit-trichy', label: 'NIT Trichy — AI For ALL Top 55 / 650+', to: '/achievements', tone: 'amber', brandKey: 'nit-trichy', slideId: 'nit-trichy' },
  { id: 'gsa', label: 'Google Student Ambassador', to: '/experience', tone: 'iris', brandKey: 'google', slideId: 'gsa' },
  { id: 'gdgoc', label: 'GDGoC — Captain, Relations Management', to: '/experience', tone: 'amber', brandKey: 'google', slideId: 'gdgoc' },
  { id: 'quantum-x', label: 'Quantum X Club Secretary', to: '/experience', tone: 'iris', brandKey: 'quantum-x', slideId: 'quantum-x' },
  { id: 'infosys', label: 'Infosys Springboard — Python Developer Intern', to: '/experience', tone: 'amber', brandKey: 'infosys', slideId: 'infosys' },
  { id: 'thiranex', label: 'Thiranex Intern', to: '/experience', tone: 'iris', brandKey: 'thiranex', slideId: 'thiranex' },
  { id: 'dsa-stats', label: '2,847+ Algorithmic Problems Solved', to: '/links', tone: 'amber', brandKey: 'codolio' },
  { id: 'cong-moe', label: 'ConG-MoE v2 NLP Research', to: '/research', tone: 'iris', brandKey: 'hugging face' },
  { id: 'is-a-dev', label: 'is-a-dev/register Contributor', to: '/achievements', tone: 'amber', brandKey: 'github' },
  { id: 'sih-2026', label: 'SIH 2026 Institutional Nominee', to: '/achievements', tone: 'iris', brandKey: 'sih' },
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
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const slides = useMemo(
    () =>
      PHOTO_SHOWCASE_SLIDES.map((s) => ({
        ...s,
        photoUrl: resolveAchievementPhoto(s.photoMatch, s.fallbackPhoto),
      })),
    []
  );

  const activeSlide = slides[activeIndex];
  const lightboxSlide = lightboxIndex !== null ? slides[lightboxIndex] : null;

  useEffect(() => {
    if (paused || lightboxIndex !== null || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [paused, lightboxIndex, shouldReduceMotion, slides.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev !== null ? (prev + 1) % slides.length : 0));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + slides.length) % slides.length : 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, slides.length]);

  const doubled = [...MARQUEE_MILESTONES, ...MARQUEE_MILESTONES];

  const handleMarqueeClick = (item: MarqueeItem) => {
    if (item.slideId) {
      const idx = slides.findIndex((s) => s.id === item.slideId);
      if (idx !== -1) {
        setActiveIndex(idx);
        return;
      }
    }
    navigate(item.to);
  };

  return (
    <div
      className="w-full overflow-x-hidden space-y-5"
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
            {(shouldReduceMotion ? MARQUEE_MILESTONES : doubled).map((item, idx) => {
              const isSelected = item.slideId === activeSlide.id;
              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => handleMarqueeClick(item)}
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
                alt={activeSlide.title}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 24, scale: 1.03 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxIndex(activeIndex)}
                className="h-full w-full object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-105"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              aria-label={`Inspect ${activeSlide.title} photo`}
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
                Photo {String(activeIndex + 1).padStart(2, '0')} / {slides.length}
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
                initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -20 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white p-0.5 shadow-sm border border-hairline">
                    <BrandLogo name={activeSlide.brandKey} className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary line-clamp-1">
                    {activeSlide.title}
                  </h3>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                  {activeSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[180px] sm:max-w-[220px]">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${s.title}`}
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

      {/* Lightbox Modal Bound Strictly to Clicked Slide */}
      <AnimatePresence>
        {lightboxSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxSlide.title}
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
                    {lightboxSlide.event}
                  </p>
                  <h4 className="font-display text-base sm:text-xl font-bold text-ink-primary truncate">
                    {lightboxSlide.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-espresso-charcoal max-h-[70dvh] flex items-center justify-center">
                <img
                  src={lightboxSlide.photoUrl}
                  alt={lightboxSlide.title}
                  className="max-h-[70dvh] w-auto object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-ink-secondary">{lightboxSlide.subtitle}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev !== null ? (prev - 1 + slides.length) % slides.length : 0
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev !== null ? (prev + 1) % slides.length : 0))
                    }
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
