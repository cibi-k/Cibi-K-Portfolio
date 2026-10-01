// src/components/sections/CraftSection.tsx
import React, { useState } from 'react';
import { skills } from '@/data/skills';
import { SkillCategory } from '@/data/types';
import { projects } from '@/data/projects';
import { Sparkles, Terminal, Code2, Database, Brain, Globe, Wrench } from 'lucide-react';

const categoryLabels: { id: SkillCategory; label: string; icon: React.ElementType }[] = [
  { id: 'languages', label: 'Languages', icon: Terminal },
  { id: 'core-cs', label: 'Core CS & Logic', icon: Code2 },
  { id: 'web', label: 'Web Engineering', icon: Globe },
  { id: 'ai-data', label: 'Applied AI & ML', icon: Brain },
  { id: 'databases', label: 'Databases & Stores', icon: Database },
  { id: 'tools', label: 'DevOps & Tools', icon: Wrench },
];

export const CraftSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'all'>('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const getProjectTitle = (id: string) => {
    const p = projects.find((proj) => proj.id === id);
    return p ? p.title : id;
  };

  return (
    <section id="craft" className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-2 mb-10">
        <div className="flex items-center gap-2">
          <span className="section-label">05 // Technical Ecosystem</span>
          <span className="w-12 h-px bg-border" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          The Craft & Arsenal
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          An evidence-linked technical stack. Every technology represents tools exercised across production deployments, national hackathons, or competitive algorithms.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all duration-200 border ${
            selectedCategory === 'all'
              ? 'bg-primary text-primary-foreground border-primary font-semibold'
              : 'bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground border-border'
          }`}
        >
          All Technologies ({skills.length})
        </button>

        {categoryLabels.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs transition-all duration-200 border ${
                isActive
                  ? 'bg-primary text-primary-foreground border-primary font-semibold'
                  : 'bg-surface-1 hover:bg-surface-2 text-muted-foreground hover:text-foreground border-border'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className="workshop-card p-5 hover-tier-2 flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-foreground">
                  {skill.name}
                </span>
                {skill.isPrimary && (
                  <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                    Primary
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {skill.context}
              </p>
            </div>

            {/* Linked Projects Footnote */}
            {skill.relatedProjectIds.length > 0 && (
              <div className="pt-2 border-t border-border-subtle">
                <span className="font-mono text-[10px] uppercase text-muted-foreground block mb-1">
                  Exercised in:
                </span>
                <div className="flex flex-wrap gap-1">
                  {skill.relatedProjectIds.map((pid) => (
                    <span
                      key={pid}
                      className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface-1 text-primary border border-border-subtle"
                    >
                      {getProjectTitle(pid)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Open Source Contribution Feature */}
      <div className="mt-10 p-6 rounded-2xl workshop-card border-primary/30 space-y-3 bg-gradient-to-br from-surface-2 via-surface-2 to-primary/5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
              Upstream Open Source Contribution
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 font-bold">
              ACCEPTED UPSTREAM
            </span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">PR #18161 • 2026</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
              Notepad++ — Tamil UI Native Localization
            </h4>
            <a
              href="https://github.com/notepad-plus-plus/notepad-plus-plus/pull/18161"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-3 border border-border text-foreground font-mono text-xs transition-colors"
            >
              <span>Inspect PR #18161</span>
              <span>↗</span>
            </a>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Authored, verified, and integrated comprehensive localized native Tamil translation strings for menus, dialogs, preferences, and editing utilities directly into the official Notepad++ repository.
          </p>

          <div className="p-3 rounded-lg bg-surface-1/70 border border-border-subtle font-mono text-xs text-muted-foreground">
            <strong className="text-foreground">Global User Impact:</strong> Direct native language accessibility for millions of Tamil-speaking developers and computer science students worldwide using the world’s most widely deployed Windows text editor.
          </div>
        </div>
      </div>

      {/* Currently Learning / Vector */}
      <div className="mt-6 p-5 rounded-xl bg-surface-1 border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-sm text-foreground">
              Current Active Vector
            </h4>
            <p className="font-mono text-xs text-muted-foreground">
              Advancing into Distributed Backend Architecture, Autonomous Agentic AI, and Graph Algorithms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
