// src/pages/SkillsSystemPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { skills } from '@/data/skills';
import { projects } from '@/data/projects';
import { hackathons } from '@/data/hackathons';
import { SkillCategory, SkillItem } from '@/data/types';
import { Terminal, Code2, Database, Brain, Globe, Wrench, Layers, FolderKanban, Trophy, ExternalLink } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const categoryLabels: { id: SkillCategory; label: string; icon: React.ElementType }[] = [
  { id: 'languages', label: 'Languages', icon: Terminal },
  { id: 'core-cs', label: 'Core CS & Logic', icon: Code2 },
  { id: 'web', label: 'Web Engineering', icon: Globe },
  { id: 'ai-data', label: 'Applied AI & ML', icon: Brain },
  { id: 'databases', label: 'Databases & Stores', icon: Database },
  { id: 'tools', label: 'DevOps & Tooling', icon: Wrench },
];

export const SkillsSystemPage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'all'>('all');
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);

  const filteredSkills =
    selectedCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const getRelatedProjects = (skill: SkillItem) => {
    if (!skill.relatedProjectIds) return [];
    return projects.filter((p) => skill.relatedProjectIds?.includes(p.id));
  };

  const getRelatedHackathons = (skill: SkillItem) => {
    return hackathons.filter((h) => h.technologies.some((t) => t.toLowerCase().includes(skill.id.toLowerCase()) || skill.id.toLowerCase().includes(t.toLowerCase())));
  };

  return (
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-32 section-container">
        {/* Header */}
        <div className="space-y-4 mb-14 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 04 SYSTEM & ARSENAL</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Living Engineering Graph
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            Technical System & Tooling Ecosystem
          </h1>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed">
            Every technology in this arsenal is backed by real engineering artifacts: production software deployed on campus, 24-hour national hackathon prototypes, or algorithmic solutions solved across competitive judges.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-4">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors border ${
                selectedCategory === 'all'
                  ? 'bg-primary text-white border-primary font-semibold'
                  : 'bg-surface-1 text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              All Tooling ({skills.length})
            </button>
            {categoryLabels.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors border ${
                    isActive
                      ? 'bg-primary text-white border-primary font-semibold'
                      : 'bg-surface-1 text-muted-foreground border-border hover:text-foreground'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Skill Graph Inspector (Active Technology Inspector) */}
        {activeSkill && (
          <div className="mb-14 p-8 rounded-2xl bg-[#060609] border border-primary/40 shadow-2xl space-y-6 animate-scale-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
              <div>
                <span className="font-mono text-xs text-primary uppercase font-semibold">
                  Ecosystem Focus // {activeSkill.category}
                </span>
                <h2 className="font-display text-3xl font-bold text-foreground mt-1">
                  {activeSkill.name}
                </h2>
              </div>
              <button
                onClick={() => setActiveSkill(null)}
                className="font-mono text-xs text-muted-foreground hover:text-foreground px-3 py-1 rounded bg-surface-1 border border-border self-start"
              >
                Close Inspector ✕
              </button>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
              {activeSkill.context}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              {/* Linked Projects */}
              <div className="p-4 rounded-xl bg-black/60 border border-border/60 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold uppercase">
                  <FolderKanban className="w-4 h-4" />
                  <span>Engineered In Projects</span>
                </div>
                {getRelatedProjects(activeSkill).length > 0 ? (
                  <div className="space-y-2">
                    {getRelatedProjects(activeSkill).map((p) => (
                      <Link
                        key={p.id}
                        to={`/work/${p.id}`}
                        className="block p-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border/50 text-xs text-foreground hover:text-primary transition-colors"
                      >
                        <p className="font-display font-semibold">{p.title}</p>
                        <p className="font-mono text-[10px] text-muted-foreground">{p.status}</p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-xs text-muted-foreground">Used across core algorithmic coursework and systems practice.</p>
                )}
              </div>

              {/* Linked Hackathons */}
              <div className="p-4 rounded-xl bg-black/60 border border-border/60 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-amber-400 font-semibold uppercase">
                  <Trophy className="w-4 h-4" />
                  <span>Demonstrated In Competitions</span>
                </div>
                {getRelatedHackathons(activeSkill).length > 0 ? (
                  <div className="space-y-2">
                    {getRelatedHackathons(activeSkill).map((h) => (
                      <Link
                        key={h.id}
                        to={`/arena/${h.id}`}
                        className="block p-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border/50 text-xs text-foreground hover:text-primary transition-colors"
                      >
                        <p className="font-display font-semibold">{h.name}</p>
                        <p className="font-mono text-[10px] text-muted-foreground">{h.outcome.standing}</p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-xs text-muted-foreground">Integrated into regular full-stack and machine learning architectures.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, idx) => {
            const isSelected = activeSkill?.id === skill.id;
            return (
              <div
                key={skill.id}
                onClick={() => setActiveSkill(skill)}
                className={`p-6 rounded-2xl bg-surface-1 border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'border-primary bg-primary/[0.04] shadow-[0_0_20px_rgba(120,87,255,0.2)]'
                    : 'border-border/80 hover:border-primary/50 hover:-translate-y-1'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${(idx % 12) * 40}ms` }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-border/40 pb-2.5">
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {skill.name}
                    </h3>
                    <span className="font-mono text-[10px] uppercase text-primary px-2 py-0.5 rounded bg-surface-2 border border-border/60">
                      {skill.category}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {skill.context}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border/40 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-primary group-hover:underline inline-flex items-center gap-1 font-semibold">
                    <span>Inspect Evidence Graph</span>
                    <span>→</span>
                  </span>
                  {skill.relatedProjectIds && (
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {skill.relatedProjectIds.length} linked system{skill.relatedProjectIds.length > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </WorkshopShell>
  );
};
