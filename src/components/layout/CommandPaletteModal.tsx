import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileDown, Search, X } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '@/data/projects';
import { SITE_PROFILE } from '@/data/portfolio';

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  category: string;
  keywords: string;
  to?: string;
  href?: string;
}

const STATIC_ITEMS: PaletteItem[] = [
  { id: 'home', label: 'Home — Overview & First Viewport', category: 'Pages', keywords: 'home hero intro', to: '/' },
  { id: 'about', label: 'About Me — Academics, Bio, Coding Profiles & Stack', category: 'Pages', keywords: 'about skills nptel iit bombay codolio leetcode geeksforgeeks', to: '/about' },
  { id: 'academics', label: 'Academics — College, Current Semester, CGPA & Schooling', category: 'Pages', keywords: 'academics education college cgpa 8.48 hsc sslc schooling bala kce', to: '/about#academics' },
  { id: 'experience', label: 'Experience — Internships & Leadership Timeline', category: 'Pages', keywords: 'experience internship leadership infosys thiranex google gdg unstop internshala quantum x', to: '/experience' },
  { id: 'projects', label: 'Projects — Flagship Builds & GitHub Explorer', category: 'Pages', keywords: 'projects portfolio foodbridge trustshare lifi stocksense festraa github', to: '/projects' },
  { id: 'research', label: 'Research — Tanglish Sentiment & ConG-MoE v2', category: 'Pages', keywords: 'research nlp tanglish cong-moe benchmark', to: '/research' },
  { id: 'achievements', label: 'Achievements — Multi-Image Gallery & 2,847+ DSA', category: 'Pages', keywords: 'achievements hackp techraga nit trichy sih codolio is-a-dev', to: '/achievements' },
  { id: 'certificates', label: 'Certificates — 46+ Verified Credentials Gallery', category: 'Pages', keywords: 'certificates credentials nptel iit bombay google infosys codechef hackerrank unstop internshala dsa', to: '/certificates' },
  { id: 'contact', label: 'Contact — Direct Message & Profiles', category: 'Pages', keywords: 'contact email phone github linkedin', to: '/contact' },
  { id: 'links', label: 'All Links — Verified Profiles, Demos & Repos', category: 'Pages', keywords: 'links directory codolio leetcode github linkedin resume', to: '/links' },
  { id: 'sitemap', label: 'Sitemap — Visual Architecture & Directory', category: 'Pages', keywords: 'sitemap directory routes tree', to: '/sitemap' },
  { id: 'resume', label: 'Download Resume (PDF)', category: 'Actions', keywords: 'resume cv pdf download', href: SITE_PROFILE.resumeUrl },
];

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allItems = useMemo<PaletteItem[]>(() => {
    const caseStudies: PaletteItem[] = FLAGSHIP_PROJECTS.filter((p) => p.hasCaseStudy).map((p) => ({
      id: `case-${p.slug}`,
      label: `Case Study: ${p.title}`,
      category: 'Case Studies',
      keywords: `${p.title} ${p.category} ${p.stack.join(' ')}`.toLowerCase(),
      to: `/projects/${p.slug}`,
    }));
    const repos: PaletteItem[] = FLAGSHIP_PROJECTS.map((p) => ({
      id: `repo-${p.slug}`,
      label: `GitHub: ${p.title}`,
      category: 'Repositories',
      keywords: `github repo ${p.title}`.toLowerCase(),
      href: p.githubUrl,
    }));
    return [...STATIC_ITEMS, ...caseStudies, ...repos];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = (item: PaletteItem) => {
    onClose();
    if (item.to) {
      navigate(item.to);
    } else if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        executeItem(filtered[selectedIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-espresso/55 backdrop-blur-sm px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl ios-glass rounded-[28px] border border-hairline shadow-studio-dark overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
          <Search className="h-4 w-4 text-marigold shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, case study, GitHub repo, or resume..."
            aria-label="Search pages, case studies, repositories, or actions"
            className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-secondary hover:bg-surface-inset hover:text-ink-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2.5 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-secondary">
              No matching pages or repositories found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => executeItem(item)}
                  className={`w-full flex items-center justify-between gap-3 rounded-[16px] px-4 py-3 text-left transition-colors ${
                    active
                      ? 'bg-espresso text-cream'
                      : 'text-ink-primary hover:bg-surface-inset'
                  }`}
                >
                  <div>
                    <span
                      className={`block font-mono text-[10px] uppercase tracking-wider ${
                        active ? 'text-marigold' : 'text-ink-secondary'
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {item.href ? (
                    <FileDown
                      className={`h-4 w-4 shrink-0 ${active ? 'text-marigold' : 'text-ink-secondary'}`}
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${active ? 'text-marigold' : 'text-ink-secondary'}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-hairline px-5 py-3 font-mono text-[11px] text-ink-secondary">
          <span>↑↓ navigate · ↵ open</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
