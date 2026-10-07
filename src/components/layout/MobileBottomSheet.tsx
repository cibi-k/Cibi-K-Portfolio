// src/components/layout/MobileBottomSheet.tsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FolderKanban,
  Trophy,
  Activity,
  Flame,
  Mail,
  Search,
  Sun,
  Moon,
  X,
  FileDown,
  Layers,
  Sparkles,
  Milestone,
  FileCheck,
  GitPullRequest,
  User,
} from 'lucide-react';
import { personalInfo } from '@/data/personal';

interface MobileBottomSheetProps {
  activeSection?: string;
  onOpenCommandPalette: () => void;
  toggleTheme: () => void;
  isDark: boolean;
}

const primaryMobileTabs = [
  { path: '/', label: 'Home', icon: Sparkles },
  { path: '/work', label: 'Work', icon: FolderKanban },
  { path: '/arena', label: 'Arena', icon: Trophy },
  { path: '/coding', label: 'Coding', icon: Activity },
  { path: '/contact', label: 'Contact', icon: Mail },
];

const secondaryPages = [
  { path: '/skills', label: 'System & Arsenal', icon: Layers },
  { path: '/journey', label: 'Journey & Experience', icon: Milestone },
  { path: '/credentials', label: 'Credential Vault', icon: FileCheck },
  { path: '/open-source', label: 'Open Source', icon: GitPullRequest },
  { path: '/about', label: 'About Cibi K', icon: User },
];

export const MobileBottomSheet: React.FC<MobileBottomSheetProps> = ({
  onOpenCommandPalette,
  toggleTheme,
  isDark,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden animate-fade-in"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Expanded Sheet Modal */}
      {drawerOpen && (
        <div className="fixed bottom-16 left-3 right-3 z-50 lg:hidden bg-[#07070A] border border-border/90 rounded-2xl shadow-2xl p-5 animate-scale-in">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60">
            <div>
              <span className="font-display text-lg font-bold text-foreground">{personalInfo.name}</span>
              <p className="font-mono text-xs text-muted-foreground">Digital Workspace Directory</p>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              className="p-1.5 rounded-full hover:bg-surface-1 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Search & Theme Actions */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => {
                setDrawerOpen(false);
                onOpenCommandPalette();
              }}
              className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-mono rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground"
            >
              <Search className="w-3.5 h-3.5 text-primary" />
              <span>Search (⌘K)</span>
            </button>
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-mono rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-primary" />}
              <span>{isDark ? 'Light' : 'Dark'} Mode</span>
            </button>
          </div>

          {/* Extended Route Directory */}
          <div className="space-y-1 mb-4">
            <p className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider mb-1.5">
              Extended Workspace Pages
            </p>
            {secondaryPages.map((page) => {
              const Icon = page.icon;
              const isCurrent = location.pathname === page.path;
              return (
                <Link
                  key={page.path}
                  to={page.path}
                  onClick={() => setDrawerOpen(false)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                    isCurrent
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-muted-foreground hover:text-foreground hover:bg-surface-1'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{page.label}</span>
                  </div>
                  <span className="font-mono text-[10px]">→</span>
                </Link>
              );
            })}
          </div>

          {/* Resume Download Action */}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-mono font-semibold rounded-lg bg-primary text-white hover:opacity-90 transition-opacity"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Official Résumé (PDF)</span>
          </a>
        </div>
      )}

      {/* Docked Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#000000]/95 backdrop-blur-md border-t border-border px-3 py-2 flex items-center justify-around shadow-2xl">
        {primaryMobileTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path || (tab.path !== '/' && location.pathname.startsWith(tab.path));
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg transition-colors ${
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-mono leading-none">{tab.label}</span>
            </Link>
          );
        })}

        {/* More Drawer Trigger */}
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg transition-colors ${
            drawerOpen ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-label="Open navigation menu"
        >
          <Layers className="w-4 h-4" />
          <span className="text-[10px] font-mono leading-none">More</span>
        </button>
      </div>
    </>
  );
};
