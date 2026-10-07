// src/components/layout/FloatingNav.tsx
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { personalInfo } from '@/data/personal';
import { Search, Sun, Moon, FileDown } from 'lucide-react';

interface FloatingNavProps {
  activeSection?: string;
  onOpenCommandPalette: () => void;
  toggleTheme: () => void;
  isDark: boolean;
}

const navRoutes = [
  { path: '/work', label: 'Work' },
  { path: '/arena', label: 'Arena' },
  { path: '/coding', label: 'Coding' },
  { path: '/skills', label: 'System' },
  { path: '/journey', label: 'Journey' },
  { path: '/credentials', label: 'Credentials' },
  { path: '/open-source', label: 'Open Source' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({
  activeSection,
  onOpenCommandPalette,
  toggleTheme,
  isDark,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none hidden lg:block">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Monogram */}
        <Link
          to="/"
          className={`pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-[#000000]/90 backdrop-blur-md border-border/80 shadow-2xl'
              : 'bg-surface-1/60 backdrop-blur-sm border-border-subtle hover:border-primary/40'
          }`}
          aria-label="Cibi K Home"
        >
          <div className="w-6 h-6 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center">
            <span className="font-display text-xs text-primary font-bold">C</span>
          </div>
          <span className="font-semibold text-xs tracking-tight text-foreground font-display">
            {personalInfo.name}
          </span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-2 border border-border-subtle text-muted-foreground">
            B.Tech IT
          </span>
        </Link>

        {/* Central Floating Navigation Pill */}
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto flex items-center gap-0.5 px-2.5 py-1.5 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-[#000000]/90 backdrop-blur-md border-border/80 shadow-2xl'
              : 'bg-surface-1/70 backdrop-blur-sm border-border-subtle'
          }`}
        >
          {navRoutes.map((item) => {
            const isRouteActive = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-2.5 py-1 text-[11px] font-medium rounded-full transition-all duration-200 ${
                  isRouteActive
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-surface-2/60'
                }`}
              >
                {item.label}
                {isRouteActive && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary shadow-[0_0_6px_hsl(var(--primary))]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Controls: Search Command, Theme Toggle, Resume */}
        <div
          className={`pointer-events-auto flex items-center gap-1.5 px-2 py-1 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-[#000000]/90 backdrop-blur-md border-border/80 shadow-2xl'
              : 'bg-surface-1/70 backdrop-blur-sm border-border-subtle'
          }`}
        >
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-muted-foreground hover:text-foreground rounded-full hover:bg-surface-2 transition-colors"
            title="Open command palette (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="text-[10px] px-1 py-0.2 rounded bg-surface-2 border border-border-subtle">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-primary" />
            )}
          </button>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full text-muted-foreground hover:text-primary hover:bg-surface-2 transition-colors"
            title="Download Résumé (PDF)"
            aria-label="Download Résumé"
          >
            <FileDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
