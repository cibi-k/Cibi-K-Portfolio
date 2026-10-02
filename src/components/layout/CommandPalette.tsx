// src/components/layout/CommandPalette.tsx
import React, { useEffect, useState } from 'react';
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from '@/components/ui/command';
import {
  FolderKanban,
  Trophy,
  Activity,
  Wrench,
  Milestone,
  FileCheck,
  Mail,
  Copy,
  Download,
  Moon,
  Sun,
  Github,
  Linkedin,
  Code2,
  ExternalLink,
} from 'lucide-react';
import { projects } from '@/data/projects';
import { hackathons } from '@/data/hackathons';
import { codingProfiles } from '@/data/coding-activity';
import { personalInfo } from '@/data/personal';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  toggleTheme: () => void;
  isDark: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  toggleTheme,
  isDark,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  const navigateToSection = (id: string) => {
    onOpenChange(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onOpenChange(false);
      }, 1200);
    } catch {
      onOpenChange(false);
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a section, project, technology, or action..." />
      <CommandList className="max-h-[380px] overflow-y-auto">
        <CommandEmpty>No matching records found in The Workshop.</CommandEmpty>

        {/* Section Navigation */}
        <CommandGroup heading="Sections">
          <CommandItem onSelect={() => navigateToSection('identity')}>
            <span className="w-5 h-5 flex items-center justify-center mr-2 text-primary font-mono text-xs">01</span>
            <span>Identity & Overview</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('work')}>
            <FolderKanban className="mr-2 h-4 w-4 text-primary" />
            <span>Work & Case Studies</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('arena')}>
            <Trophy className="mr-2 h-4 w-4 text-amber-500" />
            <span>Arena — Hackathons & Competitions</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('activity')}>
            <Activity className="mr-2 h-4 w-4 text-primary" />
            <span>04 — Coding Activity & Heatmap</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('streak')}>
            <span className="w-4 h-4 flex items-center justify-center mr-2 text-primary font-mono text-xs">05</span>
            <span>05 — Coding Streak & Discipline</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('craft')}>
            <Wrench className="mr-2 h-4 w-4 text-cyan-400" />
            <span>06 — Craft — Skills & Ecosystem</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('journey')}>
            <Milestone className="mr-2 h-4 w-4 text-primary" />
            <span>07 — Journey — Experience & Education</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('credentials')}>
            <FileCheck className="mr-2 h-4 w-4 text-primary" />
            <span>08 — Credentials — Vault & Certifications</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('opensource')}>
            <span className="w-4 h-4 flex items-center justify-center mr-2 text-emerald-400 font-mono text-xs">09</span>
            <span>09 — Open Source (Notepad++ PR #18161)</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateToSection('connect')}>
            <Mail className="mr-2 h-4 w-4 text-primary" />
            <span>10 — Contact & Dispatch Hub</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Projects */}
        <CommandGroup heading="Projects & Work">
          {projects.map((proj) => (
            <CommandItem
              key={proj.id}
              onSelect={() => {
                navigateToSection('work');
              }}
            >
              <FolderKanban className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{proj.title}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">{proj.status}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Hackathons */}
        <CommandGroup heading="Hackathons">
          {hackathons.map((h) => (
            <CommandItem
              key={h.id}
              onSelect={() => {
                navigateToSection('arena');
              }}
            >
              <Trophy className="mr-2 h-4 w-4 text-amber-500" />
              <span>{h.name}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">{h.institution.split('(')[0]}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Coding Profiles */}
        <CommandGroup heading="Coding Platforms">
          {codingProfiles.map((p) => (
            <CommandItem
              key={p.id}
              onSelect={() => {
                window.open(p.url, '_blank', 'noopener,noreferrer');
                onOpenChange(false);
              }}
            >
              <Code2 className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{p.platform} ({p.handle})</span>
              <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Open Source & Engineering */}
        <CommandGroup heading="Open Source Contributions">
          <CommandItem
            onSelect={() => {
              window.open('https://github.com/notepad-plus-plus/notepad-plus-plus/pull/18161', '_blank');
              onOpenChange(false);
            }}
          >
            <Github className="mr-2 h-4 w-4 text-emerald-500" />
            <span>Notepad++ — Tamil UI Localization (PR #18161)</span>
            <span className="ml-auto font-mono text-[10px] text-emerald-500 uppercase">Accepted Upstream</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Quick Actions */}
        <CommandGroup heading="Actions">
          <CommandItem onSelect={copyEmail}>
            <Copy className="mr-2 h-4 w-4 text-emerald-500" />
            <span>{copied ? 'Email Copied!' : `Copy Email (${personalInfo.email})`}</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open(personalInfo.resumeUrl, '_blank');
              onOpenChange(false);
            }}
          >
            <Download className="mr-2 h-4 w-4 text-primary" />
            <span>Download Résumé (PDF)</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              toggleTheme();
              onOpenChange(false);
            }}
          >
            {isDark ? (
              <>
                <Sun className="mr-2 h-4 w-4 text-amber-400" />
                <span>Switch to Editorial Studio Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="mr-2 h-4 w-4 text-indigo-400" />
                <span>Switch to Deep Workshop Dark Mode</span>
              </>
            )}
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open('https://github.com/cibi-k/Cibi-K-Portfolio', '_blank');
              onOpenChange(false);
            }}
          >
            <Github className="mr-2 h-4 w-4" />
            <span>View Portfolio GitHub Repository</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
