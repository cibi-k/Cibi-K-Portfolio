import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FileDown, Menu, Search, X } from 'lucide-react';
import { SITE_PROFILE } from '@/data/portfolio';
import { WEB_LOGO_URL } from '@/lib/webLogo';
import { DualToneButton } from '@/components/ui/DualToneButton';
import { ScenicThemeToggle } from '@/components/ui/ScenicThemeToggle';
import { CommandPaletteModal } from '@/components/layout/CommandPaletteModal';
import { AskCibiCopilot } from '@/components/ui/AskCibiCopilot';
import { AmbientBackdrop } from '@/components/ui/AmbientBackdrop';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Research', to: '/research' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Links', to: '/links' },
];

export const SiteLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [footerContactRevealed, setFooterContactRevealed] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-canvas text-ink-primary transition-colors duration-300 overflow-x-hidden">
      <AmbientBackdrop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Floating Frosted Top Bar */}
      <header className="sticky top-0 z-40 pt-3 pb-2 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-[1320px] mx-auto pointer-events-auto ios-glass rounded-full border border-hairline shadow-studio px-4 sm:px-5 h-16 flex items-center justify-between gap-3">
          {/* Left: Custom Web Logo Image + Cibi K ONLY */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0 focus-visible:rounded-full"
            aria-label="Cibi K Home"
          >
            <img
              src={WEB_LOGO_URL}
              alt="Cibi K Logo"
              className="h-8 w-8 sm:h-[38px] sm:w-[38px] object-contain rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-ink-primary whitespace-nowrap">
              {SITE_PROFILE.name}
            </span>
          </Link>

          {/* Center: Clean Frosted Pill Nav */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-0.5 rounded-full border border-hairline bg-surface-inset/75 p-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-3 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                    active ? 'text-espresso' : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="unified-navbar-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-marigold shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: 3D Recessed Toggle, Ctrl+K, Contact Me -> */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <ScenicThemeToggle />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open Quick Search (Ctrl+K)"
              title="Quick Search (Ctrl+K)"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 font-mono text-xs text-ink-secondary transition-colors hover:border-iris hover:text-ink-primary"
            >
              <Search className="h-3.5 w-3.5 text-iris" aria-hidden="true" />
              <kbd className="font-mono text-[11px]">⌘K</kbd>
            </button>

            <DualToneButton label="Contact Me" to="/contact" variant="light" />
          </div>

          {/* Mobile Controls (44px+ touch targets) */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <ScenicThemeToggle />
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Quick search"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary"
            >
              <Search className="h-4 w-4 text-iris" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-cream"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-50 lg:hidden bg-espresso/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="ml-auto h-full w-[85%] max-w-sm ios-glass border-l border-hairline p-6 flex flex-col justify-between shadow-studio-dark"
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-hairline">
                  <span className="font-display text-lg font-bold text-ink-primary">
                    {SITE_PROFILE.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="mt-5 space-y-1.5">
                  {[...NAV_LINKS, { label: 'Contact', to: '/contact' }, { label: 'Sitemap', to: '/sitemap' }].map(
                    (item) => {
                      const active = isRouteActive(item.to);
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`flex min-h-[44px] items-center justify-between rounded-full px-4 text-sm font-semibold transition-colors ${
                            active
                              ? 'bg-marigold text-espresso'
                              : 'text-ink-primary hover:bg-surface-inset'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                        </Link>
                      );
                    }
                  )}
                </nav>
              </div>

              <div className="pt-5 border-t border-hairline space-y-3">
                <a
                  href={SITE_PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-espresso px-4 font-mono text-xs font-bold text-marigold"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
                <p className="text-center font-mono text-[11px] text-ink-secondary">
                  {SITE_PROFILE.email}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content with Smooth Route Transition */}
      <main id="main-content" className="relative z-10 flex-1" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Multi-Column Footer with Sitemap Directory */}
      <footer className="relative z-10 bg-espresso bg-blueprint-hatch text-cream border-t border-espresso-charcoal mt-auto">
        <div className="page-container py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={WEB_LOGO_URL}
                  alt="Cibi K Logo"
                  className="h-8 w-8 sm:h-[38px] sm:w-[38px] object-contain rounded-xl shadow-sm bg-white/95 p-0.5"
                />
                <div>
                  <span className="block font-display text-lg font-bold text-cream">
                    {SITE_PROFILE.name}
                  </span>
                  <span className="block font-mono text-xs text-marigold">
                    {SITE_PROFILE.location}
                  </span>
                </div>
              </div>
              <p className="text-sm text-cream/75 leading-relaxed max-w-sm">
                Software Engineer &amp; Applied AI Researcher crafting full-stack platforms,
                encrypted cloud backends, and low-latency ML systems.
              </p>
              <div className="pt-1">
                <DualToneButton
                  label="Get Resume"
                  href={SITE_PROFILE.resumeUrl}
                  external
                  variant="dark"
                />
              </div>
            </div>

            {/* Sitemap Column 1 */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-widest text-marigold">
                Sitemap · Pages
              </h2>
              <ul className="space-y-2 text-sm text-cream/80 list-none m-0 p-0">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-marigold transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/contact" className="hover:text-marigold transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/sitemap" className="hover:text-marigold transition-colors">
                    Sitemap
                  </Link>
                </li>
              </ul>
            </div>

            {/* Sitemap Column 2: Case Studies & Academics */}
            <div className="md:col-span-2 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-widest text-marigold">
                Case Studies
              </h2>
              <ul className="space-y-2 text-sm text-cream/80 list-none m-0 p-0">
                <li>
                  <Link to="/projects/foodbridge" className="hover:text-marigold transition-colors">
                    FoodBridge
                  </Link>
                </li>
                <li>
                  <Link to="/projects/trustshare" className="hover:text-marigold transition-colors">
                    TrustShare
                  </Link>
                </li>
                <li>
                  <Link to="/projects/lifi" className="hover:text-marigold transition-colors">
                    LiFi System
                  </Link>
                </li>
                <li>
                  <Link to="/about#academics" className="hover:text-marigold transition-colors">
                    Academics
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-marigold transition-colors"
                  >
                    Resume (PDF)
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct & Profiles */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-widest text-marigold">
                Direct &amp; Profiles
              </h2>
              <ul className="space-y-2.5 text-sm text-cream/80 list-none m-0 p-0">
                {footerContactRevealed ? (
                  <>
                    <li>
                      <a href={`mailto:${SITE_PROFILE.email}`} className="hover:text-marigold transition-colors">
                        {SITE_PROFILE.email}
                      </a>
                    </li>
                    <li>
                      <a href={SITE_PROFILE.phoneHref} className="hover:text-marigold transition-colors font-mono text-xs">
                        {SITE_PROFILE.phone}
                      </a>
                    </li>
                  </>
                ) : (
                  <li>
                    <button
                      type="button"
                      onClick={() => setFooterContactRevealed(true)}
                      className="rounded-full border border-cream/20 bg-espresso-charcoal px-3.5 py-1.5 font-mono text-xs text-marigold hover:border-marigold transition-colors"
                    >
                      Click to reveal Email &amp; Phone
                    </button>
                  </li>
                )}
                <li className="pt-2 flex flex-wrap gap-2">
                  <a
                    href={SITE_PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-cream/15 bg-espresso-charcoal px-3 py-1 font-mono text-xs hover:border-marigold hover:text-marigold transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={SITE_PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-cream/15 bg-espresso-charcoal px-3 py-1 font-mono text-xs hover:border-marigold hover:text-marigold transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={SITE_PROFILE.links.codolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-cream/15 bg-espresso-charcoal px-3 py-1 font-mono text-xs hover:border-marigold hover:text-marigold transition-colors"
                  >
                    Codolio ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-cream/60">
            <span>© {new Date().getFullYear()} Cibi K · Built with React, TypeScript &amp; Tailwind CSS</span>
            <span>Karpagam College of Engineering · B.Tech IT</span>
          </div>
        </div>
      </footer>

      <CommandPaletteModal open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <AskCibiCopilot />
    </div>
  );
};
