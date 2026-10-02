// src/components/layout/WorkshopShell.tsx
import React, { useEffect, useState } from 'react';
import { FloatingNav } from './FloatingNav';
import { MobileBottomSheet } from './MobileBottomSheet';
import { CommandPalette } from './CommandPalette';
import { Footer } from './Footer';

interface WorkshopShellProps {
  children: React.ReactNode;
}

const SECTION_IDS = [
  'identity',
  'work',
  'arena',
  'activity',
  'streak',
  'craft',
  'journey',
  'credentials',
  'opensource',
  'connect',
];

export const WorkshopShell: React.FC<WorkshopShellProps> = ({ children }) => {
  const [activeSection, setActiveSection] = useState('identity');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Synchronize theme with DOM root class and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-25% 0px -65% 0px' }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative selection:bg-primary/20 selection:text-primary">
      {/* Desktop Contextual Floating Navigation */}
      <FloatingNav
        activeSection={activeSection}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        toggleTheme={toggleTheme}
        isDark={isDark}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">{children}</main>

      {/* Architectural Footer */}
      <Footer />

      {/* Mobile Ergonomic Bottom Bar & Drawer */}
      <MobileBottomSheet
        activeSection={activeSection}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        toggleTheme={toggleTheme}
        isDark={isDark}
      />

      {/* Global Cmd+K Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        toggleTheme={toggleTheme}
        isDark={isDark}
      />
    </div>
  );
};
