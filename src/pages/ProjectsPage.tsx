import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { GitHubRepoExplorer } from '@/components/ui/GitHubRepoExplorer';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { LiquidGlassTabs } from '@/components/ui/OpticalGlassPrimitives';
import { FLAGSHIP_PROJECTS } from '@/data/projects';

const CATEGORIES = ['All', 'Full-Stack', 'Security & Cloud', 'Hardware / IoT'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const shouldReduceMotion = useReducedMotion();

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
        {/* Smoked Optical Glass Filter Tabs */}
        <div className="mb-10">
          <LiquidGlassTabs
            layoutId="project-filter-pill"
            ariaLabel="Filter projects by category"
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={CATEGORIES.map((c) => ({ id: c, label: c }))}
          />
        </div>

        {/* Flagship Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Live GitHub Repository Explorer */}
      <GitHubRepoExplorer />

      <DarkCtaBanner />
    </div>
  );
};
