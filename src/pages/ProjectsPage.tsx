import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { GitHubRepoExplorer } from '@/components/ui/GitHubRepoExplorer';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { FLAGSHIP_PROJECTS } from '@/data/projects';

const CATEGORIES = ['All', 'Full-Stack', 'Security & Cloud', 'Hardware / IoT'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Shipped Systems"
        titlePrefix="Engineering"
        titleHighlight="Projects"
        description="Full-stack web platforms, encrypted cloud storage backends, hackathon prototypes, and hardware/IoT optical transmission systems."
        breadcrumbLabel="Projects"
        pattern="engineering"
      />

      <section className="page-container py-14 sm:py-16">
        {/* Sliding layoutId iOS Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-hairline bg-surface-inset p-1.5 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[38px] rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  active ? 'text-espresso' : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-marigold shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Flagship Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Live GitHub Repository Explorer */}
      <GitHubRepoExplorer />

      <DarkCtaBanner />
    </div>
  );
};
