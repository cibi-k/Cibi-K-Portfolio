// src/components/layout/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { personalInfo } from '@/data/personal';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border/80 bg-[#000000] py-14 pb-28 lg:pb-14 text-xs font-mono text-muted-foreground">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-6 border-b border-border/60 pb-10">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center">
                <span className="font-display font-bold text-primary text-xs">C</span>
              </div>
              <div>
                <p className="font-display text-base font-bold text-foreground">
                  {personalInfo.name}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {personalInfo.location}, {personalInfo.locationState}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground/80 font-sans max-w-sm leading-relaxed">
              Living digital workspace representing algorithms, production full-stack systems, national hackathons, and applied AI research.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary font-semibold">Core Work</p>
            <ul className="space-y-1.5 text-xs">
              <li><Link to="/work" className="hover:text-foreground transition-colors">Selected Work</Link></li>
              <li><Link to="/arena" className="hover:text-foreground transition-colors">Hackathon Arena</Link></li>
              <li><Link to="/coding" className="hover:text-foreground transition-colors">Coding Activity</Link></li>
              <li><Link to="/skills" className="hover:text-foreground transition-colors">System & Skills</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary font-semibold">Background</p>
            <ul className="space-y-1.5 text-xs">
              <li><Link to="/journey" className="hover:text-foreground transition-colors">Journey & Trajectory</Link></li>
              <li><Link to="/credentials" className="hover:text-foreground transition-colors">Credential Vault</Link></li>
              <li><Link to="/open-source" className="hover:text-foreground transition-colors">Open Source PRs</Link></li>
              <li><Link to="/about" className="hover:text-foreground transition-colors">About & Ethos</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary font-semibold">Dispatch</p>
            <ul className="space-y-1.5 text-xs">
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Direct Terminal</Link></li>
              <li><a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Official Résumé (PDF)</a></li>
              <li><a href="https://github.com/cibi-k" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub Repository</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Cibi K.</span>
            <span>•</span>
            <span className="text-[11px] text-muted-foreground/80">Karpagam College of Engineering · B.Tech IT (8.48/10 CGPA)</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/cibi-k"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground transition-colors border border-border"
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/cibi-k/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground transition-colors border border-border"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href="mailto:kcibiofficial@gmail.com"
              className="p-2 rounded-lg bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground transition-colors border border-border"
              aria-label="Email Inquiries"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 ml-2 rounded-lg bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground border border-border transition-colors text-xs"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
