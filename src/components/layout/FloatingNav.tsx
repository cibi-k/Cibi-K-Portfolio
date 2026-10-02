// src/components/layout/FloatingNav.tsx
import React, { useEffect, useState } from 'react';
import { personalInfo } from '@/data/personal';
import { Search, Sun, Moon, FileDown } from 'lucide-react';

interface FloatingNavProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
  toggleTheme: () => void;
  isDark: boolean;
}

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'arena', label: 'Arena' },
  { id: 'activity', label: 'Activity' },
  { id: 'streak', label: 'Streak' },
  { id: 'craft', label: 'Craft' },
  { id: 'journey', label: 'Journey' },
  { id: 'credentials', label: 'Vault' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'connect', label: 'Contact' },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({
  activeSection,
  onOpenCommandPalette,
  toggleTheme,
  isDark,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 pointer-events-none hidden lg:block">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Monogram */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-black/90 backdrop-blur-md border-border/80 shadow-2xl'
              : 'bg-transparent border-transparent hover:border-border/40'
          }`}
          aria-label="Back to top"
        >
          <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <span className="font-display text-xs text-primary font-bold">C</span>
          </div>
          <span className="font-medium text-xs tracking-tight text-foreground font-display">
            {personalInfo.name}
          </span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-1 border border-border-subtle text-muted-foreground">
            B.Tech IT
          </span>
        </button>

        {/* Central Floating Navigation Pill */}
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto flex items-center gap-0.5 px-2 py-1 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-black/90 backdrop-blur-md border-border/80 shadow-2xl'
              : 'bg-surface-1/60 backdrop-blur-sm border-border-subtle'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-2.5 py-1 text-[11px] font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-surface-2/60'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Controls: Search Command, Theme Toggle, Resume */}
        <div
          className={`pointer-events-auto flex items-center gap-1.5 px-2 py-1 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-black/90 backdrop-blur-md border-border/80 shadow-2xl'
              : 'bg-surface-1/60 backdrop-blur-sm border-border-subtle'
          }`}
        >
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2 py-1 text-xs font-mono text-muted-foreground hover:text-foreground rounded-full hover:bg-surface-2 transition-colors"
            title="Open command palette (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="text-[10px] px-1 py-0.2 rounded bg-surface-1 border border-border-subtle">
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
