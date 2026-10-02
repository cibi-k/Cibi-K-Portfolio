// src/components/sections/CraftSection.tsx
import React, { useState } from 'react';
import { skills } from '@/data/skills';
import { SkillCategory } from '@/data/types';
import { projects } from '@/data/projects';
import { Terminal, Code2, Database, Brain, Globe, Wrench, Sparkles } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const categoryLabels: { id: SkillCategory; label: string; icon: React.ElementType }[] = [
  { id: 'languages', label: 'Languages', icon: Terminal },
  { id: 'core-cs', label: 'Core CS & Logic', icon: Code2 },
  { id: 'web', label: 'Web Engineering', icon: Globe },
  { id: 'ai-data', label: 'Applied AI & ML', icon: Brain },
  { id: 'databases', label: 'Databases & Stores', icon: Database },
  { id: 'tools', label: 'DevOps & Tooling', icon: Wrench },
];

export const CraftSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'all'>('all');
  const { ref, isVisible } = useScrollReveal(0.08);

  const filteredSkills =
    selectedCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const getProjectTitle = (id: string) => {
    const p = projects.find((proj) => proj.id === id);
    return p ? p.title : id;
  };

  return (
    <section id="craft" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="flex items-center gap-3">
          <span className="section-number">06</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Technical Arsenal</span>
        </div>
        <h2 className="section-title">
          The Craft & Engineering Tooling
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          An evidence-linked technical stack. Every technology represents tools actively exercised across production deployments, national hackathons, or competitive algorithmic problems.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all duration-200 border ${
            selectedCategory === 'all'
              ? 'bg-primary text-black font-semibold border-primary'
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
                  ? 'bg-primary text-black font-semibold border-primary'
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
        {filteredSkills.map((skill, idx) => (
          <div
            key={skill.id}
            className={`p-4 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: `${(idx % 12) * 40}ms` }}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
                <span className="font-mono text-[10px] uppercase text-muted-foreground px-2 py-0.5 rounded bg-surface-2 border border-border/60">
                  {skill.category}
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {skill.context}
              </p>
            </div>

            {/* Linked Projects Footnote */}
            {skill.relatedProjectIds && skill.relatedProjectIds.length > 0 && (
              <div className="pt-3 mt-3 border-t border-border/40 space-y-1">
                <span className="font-mono text-[10px] text-primary/80 uppercase font-semibold block">
                  Exercised in:
                </span>
                <div className="flex flex-wrap gap-1">
                  {skill.relatedProjectIds.map((projId) => (
                    <span
                      key={projId}
                      className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/60 text-muted-foreground border border-border/60"
                    >
                      {getProjectTitle(projId)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
