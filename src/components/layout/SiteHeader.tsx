import React, { useEffect, useState } from 'react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { personalInfo } from '@/data/personal';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const SiteHeader: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="editorial-container flex h-16 items-center justify-between gap-6">
        {/* Wordmark */}
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-[0.12em] uppercase text-foreground transition-colors hover:text-primary"
        >
          CIBI K<span className="text-primary">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Resume Action */}
        <div className="hidden md:flex items-center">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-1 px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary/60 hover:bg-surface-2"
          >
            <span>Resume</span>
            <ArrowDownToLine className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md border border-border bg-surface-1 text-foreground transition-colors hover:border-primary/60"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="md:hidden border-t border-border bg-background"
        >
          <div className="editorial-container py-5 space-y-1">
            <ul className="space-y-1 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-1 hover:text-foreground"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-3 mt-3 border-t border-border">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-border bg-surface-1 px-4 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/60"
              >
                <ArrowDownToLine className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
