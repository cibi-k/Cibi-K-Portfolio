// src/components/layout/CommandPalette.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Flame,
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
  Sparkles,
  GitPullRequest,
  User,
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
  const navigate = useNavigate();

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

  const goToRoute = (path: string) => {
    onOpenChange(false);
    navigate(path);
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
      <CommandInput placeholder="Search workspace pages, projects, hackathons, or actions..." />
      <CommandList className="max-h-[380px] overflow-y-auto">
        <CommandEmpty>No matching records found in Cibi's workspace.</CommandEmpty>

        {/* Multi-Page Navigation Group */}
        <CommandGroup heading="Workspace Navigation">
          <CommandItem onSelect={() => goToRoute('/')}>
            <Sparkles className="mr-2 h-4 w-4 text-primary" />
            <span>Overview & Home</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/work')}>
            <FolderKanban className="mr-2 h-4 w-4 text-primary" />
            <span>Selected Work (/work)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/arena')}>
            <Trophy className="mr-2 h-4 w-4 text-amber-400" />
            <span>Competitive Arena (/arena)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/coding')}>
            <Activity className="mr-2 h-4 w-4 text-primary" />
            <span>Coding Heatmap & Streak (/coding)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/skills')}>
            <Wrench className="mr-2 h-4 w-4 text-cyan-400" />
            <span>Technical System & Arsenal (/skills)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/journey')}>
            <Milestone className="mr-2 h-4 w-4 text-primary" />
            <span>Trajectory & Experience (/journey)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/credentials')}>
            <FileCheck className="mr-2 h-4 w-4 text-primary" />
            <span>Credential Vault (/credentials)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/open-source')}>
            <GitPullRequest className="mr-2 h-4 w-4 text-emerald-400" />
            <span>Open Source Contributions (/open-source)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/about')}>
            <User className="mr-2 h-4 w-4 text-primary" />
            <span>About Cibi K (/about)</span>
          </CommandItem>
          <CommandItem onSelect={() => goToRoute('/contact')}>
            <Mail className="mr-2 h-4 w-4 text-primary" />
            <span>Contact & Transmission (/contact)</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Direct Project Pages */}
        <CommandGroup heading="Project Deep Dives">
          {projects.map((proj) => (
            <CommandItem
              key={proj.id}
              onSelect={() => goToRoute(`/work/${proj.id}`)}
            >
              <FolderKanban className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{proj.title}</span>
              <span className="ml-auto font-mono text-[10px] text-primary">{proj.status}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Direct Hackathon Pages */}
        <CommandGroup heading="Arena Events & Records">
          {hackathons.map((h) => (
            <CommandItem
              key={h.id}
              onSelect={() => goToRoute(`/arena/${h.id}`)}
            >
              <Trophy className="mr-2 h-4 w-4 text-amber-400" />
              <span>{h.name}</span>
              <span className="ml-auto font-mono text-[10px] text-muted-foreground">{h.status}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Quick Utility Actions */}
        <CommandGroup heading="Utility Actions">
          <CommandItem onSelect={copyEmail}>
            <Copy className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{copied ? 'Copied Email to Clipboard!' : `Copy Email (${personalInfo.email})`}</span>
          </CommandItem>
          <CommandItem onSelect={() => {
            onOpenChange(false);
            window.open(personalInfo.resumeUrl, '_blank');
          }}>
            <Download className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Download Official Résumé (PDF)</span>
          </CommandItem>
          <CommandItem onSelect={() => {
            toggleTheme();
            onOpenChange(false);
          }}>
            {isDark ? (
              <Sun className="mr-2 h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="mr-2 h-4 w-4 text-primary" />
            )}
            <span>Toggle Visual Theme ({isDark ? 'Light Mode' : 'Dark Mode'})</span>
          </CommandItem>
          <CommandItem onSelect={() => {
            onOpenChange(false);
            window.open('https://github.com/cibi-k', '_blank');
          }}>
            <Github className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Open GitHub Profile (cibi-k)</span>
          </CommandItem>
          <CommandItem onSelect={() => {
            onOpenChange(false);
            window.open('https://www.linkedin.com/in/cibi-k/', '_blank');
          }}>
            <Linkedin className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Open LinkedIn Profile</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
