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
  { id: 'practice', label: 'Practice' },
  { id: 'craft', label: 'Craft' },
  { id: 'journey', label: 'Journey' },
  { id: 'credentials', label: 'Vault' },
  { id: 'connect', label: 'Connect' },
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
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 pointer-events-none hidden md:block">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Monogram / Identity Anchor */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-surface-2/90 backdrop-blur-md border-border/80 shadow-soft'
              : 'bg-transparent border-transparent hover:border-border/50'
          }`}
          aria-label="Back to top"
        >
          <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <span className="font-serif text-sm text-primary font-bold">C</span>
          </div>
          <span className="font-medium text-sm tracking-tight text-foreground font-serif">
            {personalInfo.name}
          </span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-1 border border-border-subtle text-muted-foreground">
            B.Tech IT
          </span>
        </button>

        {/* Central Floating Navigation Pill */}
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-surface-2/90 backdrop-blur-md border-border/80 shadow-soft'
              : 'bg-surface-1/70 backdrop-blur-sm border-border-subtle'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-surface-3/50'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Controls: Search Command, Theme Toggle, Resume */}
        <div
          className={`pointer-events-auto flex items-center gap-1.5 px-2 py-1 rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-surface-2/90 backdrop-blur-md border-border/80 shadow-soft'
              : 'bg-surface-1/70 backdrop-blur-sm border-border-subtle'
          }`}
        >
          {/* Quick Command Palette Button */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-muted-foreground hover:text-foreground rounded-full hover:bg-surface-3 transition-colors"
            title="Open command palette (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="text-[10px] px-1 py-0.2 rounded bg-surface-1 border border-border-subtle">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-surface-3 transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-500" />
            )}
          </button>

          {/* Quick Resume Link */}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full text-muted-foreground hover:text-primary hover:bg-surface-3 transition-colors"
            title="Download Résumé (PDF)"
            aria-label="Download Résumé"
          >
            <FileDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
};
