import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_PROFILE } from '@/data/portfolio';
import { FLAGSHIP_PROJECTS } from '@/data/projects';
import { DualToneButton } from '@/components/ui/DualToneButton';
import { MagneticAction } from '@/components/ui/OpticalGlassPrimitives';
import { ThreeRaySparkle } from '@/components/ui/SparkleAccent';
import { TechPatternOverlay } from '@/components/ui/TechPatternOverlay';
import { PrideMarqueeRunner } from '@/components/ui/PrideMarqueeRunner';
import { FlipDomainRows } from '@/components/ui/FlipDomainRows';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';

export const HomePage: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const featuredProjects = FLAGSHIP_PROJECTS.slice(0, 3);
  const { scrollY } = useScroll();
  const heroOrbitParallax = useTransform(scrollY, [0, 700], [0, -45]);
  const heroShapesParallax = useTransform(scrollY, [0, 700], [0, 35]);

  // Subtle 3D pointer tilt for hero portrait
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  const handlePortraitPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 8);
    rawRotateY.set(px * 8);
  };

  const handlePortraitPointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        className="relative overflow-hidden bg-tech-dot-grid border-b border-hairline"
        aria-labelledby="home-hero-heading"
      >
        <TechPatternOverlay variant="hero" accentColor="#5856D6" />

        <div className="page-container relative z-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Column: Staggered Hero Choreography */}
            <motion.div
              initial={shouldReduceMotion ? false : 'hidden'}
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
              className="lg:col-span-7 space-y-7"
            >
              {/* Role & Academic Status Pills */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="flex flex-wrap items-center gap-2.5"
              >
                <div className="inline-flex items-center gap-2 rounded-full liquid-glass px-3.5 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-iris animate-pulse" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold text-ink-primary">
                    Python Developer Intern · Infosys Springboard
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full liquid-glass px-3.5 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold text-ink-primary">
                    Data Visualization Intern · Excelerate
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full liquid-glass px-3.5 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold text-ink-primary">
                    Captain — Relations Management · GDGoC
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-iris/30 bg-iris/10 px-3.5 py-1.5 font-mono text-[11px] font-bold text-iris">
                  B.Tech IT · 8.48 CGPA
                </div>
              </motion.div>

              {/* Headline with UI-Kit Selection Bounding Box on Accent */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                className="relative"
              >
                <h1
                  id="home-hero-heading"
                  className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-ink-primary leading-[1.1] text-balance"
                >
                  Hi, I&apos;m <span className="text-iris">Cibi K</span> — Software Engineer
                  &amp; Applied{' '}
                  <span className="relative inline-block px-2 py-0.5 border border-iris/60 bg-iris/10 rounded-md">
                    <span className="text-amber">AI Researcher</span>
                    <span className="absolute -top-1 -left-1 h-2 w-2 border border-iris bg-white" aria-hidden="true" />
                    <span className="absolute -top-1 -right-1 h-2 w-2 border border-iris bg-white" aria-hidden="true" />
                    <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-iris bg-white" aria-hidden="true" />
                    <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-iris bg-white" aria-hidden="true" />
                    <svg
                      viewBox="0 0 24 24"
                      className="hidden sm:block absolute -bottom-5 -right-5 h-6 w-6 drop-shadow-md"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 3L19 10L12.5 12.5L10 19L5 3Z"
                        fill="rgba(88, 86, 214, 0.85)"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </h1>
                <ThreeRaySparkle className="hidden sm:block absolute -top-5 right-4 h-7 w-7 text-amber" />
              </motion.div>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl"
              >
                Information Technology undergraduate at Karpagam College of Engineering, focused on
                architecting scalable full-stack web applications, zero-exposure encrypted cloud
                backends, and low-latency NLP systems — combining clean system design with 2,847+
                algorithmic problems solved.
              </motion.p>

              {/* 3D Tactile Extruded Pill CTAs */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.38 } },
                }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <MagneticAction>
                  <DualToneButton
                    label="Get Resume ↗"
                    href={SITE_PROFILE.resumeUrl}
                    external
                    variant="light"
                  />
                </MagneticAction>
                <MagneticAction>
                  <Link
                    to="/projects"
                    className="pill-3d inline-flex min-h-[46px] items-center gap-2 rounded-full border border-hairline bg-surface px-6 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-iris"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="h-4 w-4 text-iris" aria-hidden="true" />
                  </Link>
                </MagneticAction>
              </motion.div>
            </motion.div>

            {/* Right Column: iOS Frosted Portrait + 3 Floating 3D Clay/Glass Shapes OUTSIDE Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="relative w-full max-w-[400px] py-8 flex items-center justify-center"
                style={{ perspective: 900 }}
                onPointerMove={handlePortraitPointerMove}
                onPointerLeave={handlePortraitPointerLeave}
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [-7, 7, -7], rotate: [0, 8, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-2 z-0 h-14 w-14 rounded-2xl border border-white/70 shadow-studio"
                  style={{
                    y: shouldReduceMotion ? 0 : heroShapesParallax,
                    background: 'linear-gradient(135deg, rgba(88,86,214,0.85), rgba(129,140,248,0.55))',
                    backdropFilter: 'blur(12px)',
                  }}
                />
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [6, -6, 6], rotate: [0, -10, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 -left-2 z-0 h-12 w-12 rounded-full border border-white/80 shadow-studio"
                  style={{
                    background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                  }}
                />
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [-5, 6, -5], rotate: [12, 24, 12] }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-14 -right-2 z-0 h-14 w-14 rounded-xl ios-glass"
                />

                <motion.svg
                  viewBox="0 0 420 420"
                  fill="none"
                  style={shouldReduceMotion ? undefined : { y: heroOrbitParallax }}
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="198"
                    stroke="var(--iris)"
                    strokeOpacity="0.25"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                  />
                  <line x1="210" y1="4" x2="210" y2="18" stroke="#F59E0B" strokeWidth="2" />
                  <line x1="210" y1="402" x2="210" y2="416" stroke="#F59E0B" strokeWidth="2" />
                </motion.svg>

                <motion.div
                  style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
                  animate={shouldReduceMotion ? undefined : { y: [-5, 5, -5] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-[285px] sm:w-[312px] rounded-[28px] ios-glass p-2.5 shadow-studio-dark"
                >
                  <div className="overflow-hidden rounded-[22px] bg-espresso-charcoal aspect-[4/5]">
                    {!imgError ? (
                      <img
                        src={SITE_PROFILE.portraitUrl}
                        alt="Portrait of Cibi K, Software Engineer and Applied AI Researcher"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="h-full w-full flex flex-col items-center justify-center bg-espresso bg-blueprint-hatch text-center p-6">
                        <span className="font-display text-5xl font-bold text-amber">CK</span>
                        <span className="mt-2 font-mono text-xs text-cream/80 uppercase tracking-widest">
                          Cibi K
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HIGHLIGHTS & ACHIEVEMENT GALLERY (DEDICATED BREATHING-ROOM SECTION) */}
      <section
        className="border-b border-hairline bg-surface-inset/20 py-14 md:py-20"
        aria-labelledby="highlights-heading"
      >
        <div className="page-container space-y-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.38 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-iris font-semibold mb-1.5">
                Verified Milestones &amp; Gallery
              </p>
              <h2
                id="highlights-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight"
              >
                Hackathons, Leadership &amp; <span className="text-amber">Impact</span>
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-iris hover:underline"
            >
              <span>Explore Full Achievements</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </motion.div>

          <PrideMarqueeRunner />
        </div>
      </section>

      {/* 3. CORE ENGINEERING DOMAINS — INTERACTIVE LIQUID GLASS BENTO GRID */}
      <section className="page-container py-16 md:py-24" aria-labelledby="domains-heading">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-iris font-semibold mb-2">
              Core Engineering Domains
            </p>
            <h2
              id="domains-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight"
            >
              Systems I Architect &amp; <span className="text-amber">Ship</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-ink-secondary">
            Click any Liquid Glass card to inspect stack &amp; architecture
          </p>
        </motion.div>

        <FlipDomainRows />
      </section>

      {/* 4. FEATURED FLAGSHIP PROJECTS PREVIEW */}
      <section
        className="relative overflow-hidden border-t border-hairline bg-surface-inset/30 py-16 md:py-24"
        aria-labelledby="featured-projects-heading"
      >
        <TechPatternOverlay variant="engineering" accentColor="#5856D6" />

        <div className="page-container relative z-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-iris font-semibold mb-2">
                Selected Builds
              </p>
              <h2
                id="featured-projects-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight"
              >
                Featured <span className="text-amber">Projects</span>
              </h2>
            </div>

            <DualToneButton label="View All Projects" to="/projects" variant="light" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DARK CTA BANNER WITH FLOATING TILTED PILLS */}
      <DarkCtaBanner />
    </div>
  );
};
