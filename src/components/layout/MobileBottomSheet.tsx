// src/components/layout/MobileBottomSheet.tsx
import React, { useState } from 'react';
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
} from 'lucide-react';
import { personalInfo } from '@/data/personal';

interface MobileBottomSheetProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
  toggleTheme: () => void;
  isDark: boolean;
}

const primaryTabs = [
  { id: 'work', label: 'Work', icon: FolderKanban },
  { id: 'arena', label: 'Arena', icon: Trophy },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'streak', label: 'Streak', icon: Flame },
  { id: 'connect', label: 'Contact', icon: Mail },
];

const secondarySections = [
  { id: 'identity', label: 'Overview & Bio' },
  { id: 'craft', label: 'Technical Arsenal' },
  { id: 'journey', label: 'Experience & Academics' },
  { id: 'credentials', label: 'Credential Vault' },
  { id: 'opensource', label: 'Open Source (Notepad++)' },
];

export const MobileBottomSheet: React.FC<MobileBottomSheetProps> = ({
  activeSection,
  onOpenCommandPalette,
  toggleTheme,
  isDark,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const scrollTo = (id: string) => {
    setDrawerOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Expanded Sheet Modal */}
      {drawerOpen && (
        <div className="fixed bottom-16 left-3 right-3 z-50 lg:hidden bg-black/95 border border-border rounded-2xl shadow-2xl p-5 animate-scale-in">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60">
            <div>
              <span className="font-display text-lg font-bold text-foreground">{personalInfo.name}</span>
              <p className="font-mono text-xs text-muted-foreground">Portfolio Directory</p>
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

          {/* All Sections */}
          <div className="space-y-1 mb-4">
            <p className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider mb-1.5">
              Extended Directory
            </p>
            {secondarySections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => scrollTo(sec.id)}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-surface-1 transition-colors flex items-center justify-between"
              >
                <span>{sec.label}</span>
                <span className="text-primary font-mono text-[10px]">→</span>
              </button>
            ))}
          </div>

          {/* Resume Download Action */}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-mono font-semibold rounded-lg bg-primary text-black hover:opacity-90 transition-opacity"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Official Résumé</span>
          </a>
        </div>
      )}

      {/* Docked Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-black/95 backdrop-blur-md border-t border-border px-3 py-2 flex items-center justify-around shadow-2xl">
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => scrollTo(tab.id)}
              className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg transition-colors ${
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-mono leading-none">{tab.label}</span>
            </button>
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
