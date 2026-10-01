// src/components/layout/Footer.tsx
import React from 'react';
import { personalInfo } from '@/data/personal';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border-subtle bg-surface-1/40 py-12 pb-24 md:pb-12 text-xs font-mono text-muted-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Brand Monogram & Status */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center">
            <span className="font-serif font-bold text-primary text-xs">C</span>
          </div>
          <div>
            <p className="font-serif text-sm font-semibold text-foreground">
              {personalInfo.name}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {personalInfo.location}, {personalInfo.locationState} • B.Tech IT (2025–2029)
            </p>
          </div>
        </div>

        {/* Center: Social Quick Links */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/cibi-k"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-surface-1 hover:bg-surface-3 text-muted-foreground hover:text-foreground transition-colors border border-border"
            aria-label="GitHub Profile"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/cibi-k/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-surface-1 hover:bg-surface-3 text-muted-foreground hover:text-foreground transition-colors border border-border"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href="mailto:kcibiofficial@gmail.com"
            className="p-2 rounded-lg bg-surface-1 hover:bg-surface-3 text-muted-foreground hover:text-foreground transition-colors border border-border"
            aria-label="Email Inquiries"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right: Back to Top Button & Copyright */}
        <div className="flex items-center gap-4">
          <span>© {new Date().getFullYear()} Cibi K.</span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-3 text-muted-foreground hover:text-foreground border border-border transition-colors text-xs"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
