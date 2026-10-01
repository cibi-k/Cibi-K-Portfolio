// src/test/data-integrity.test.ts
import { describe, it, expect } from 'vitest';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import { hackathons } from '@/data/hackathons';
import { codingStats, codingProfiles } from '@/data/coding-activity';
import { skills } from '@/data/skills';
import { experiences } from '@/data/experience';
import { education } from '@/data/education';
import { certificates } from '@/data/certificates';
import { contactDestinations } from '@/data/contact-destinations';
import { relationshipData } from '@/data/relationships';

describe('Portfolio V2 Data Integrity', () => {
  it('should have complete and valid personal information', () => {
    expect(personalInfo.name).toBe('Cibi K');
    expect(personalInfo.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(personalInfo.bio.short.length).toBeGreaterThan(20);
    expect(personalInfo.social.length).toBeGreaterThan(0);
  });

  it('should verify all projects have required case-study sections', () => {
    expect(projects.length).toBeGreaterThanOrEqual(4);
    projects.forEach((proj) => {
      expect(proj.id).toBeTruthy();
      expect(proj.title).toBeTruthy();
      expect(proj.problem).toBeTruthy();
      expect(proj.solution).toBeTruthy();
      expect(proj.architecture).toBeTruthy();
      expect(proj.techStack.length).toBeGreaterThan(0);
    });
  });

  it('should verify all hackathons reference existing projects', () => {
    const projectIds = new Set(projects.map((p) => p.id));
    hackathons.forEach((h) => {
      expect(projectIds.has(h.projectBuiltId)).toBe(true);
      expect(h.institution).toBeTruthy();
      expect(h.outcome.standing).toBeTruthy();
    });
  });

  it('should verify verified coding practice metrics and platforms', () => {
    expect(codingStats.totalSolvedVerified).toBeGreaterThanOrEqual(850);
    expect(codingStats.codeChefRating).toBeGreaterThan(1500);
    expect(codingProfiles.length).toBeGreaterThanOrEqual(5);
    codingProfiles.forEach((profile) => {
      expect(profile.url).toMatch(/^https?:\/\//);
      expect(profile.handle).toBeTruthy();
    });
  });

  it('should verify contact destinations have valid categories and actions', () => {
    expect(contactDestinations.length).toBeGreaterThanOrEqual(5);
    const validCategories = new Set(['direct', 'build', 'research', 'social', 'other']);
    contactDestinations.forEach((dest) => {
      expect(validCategories.has(dest.category)).toBe(true);
      expect(dest.actionLabel).toBeTruthy();
      expect(dest.href).toBeTruthy();
    });
  });

  it('should verify relationship graph integrity', () => {
    const nodeIds = new Set(relationshipData.nodes.map((n) => n.id));
    relationshipData.edges.forEach((edge) => {
      expect(nodeIds.has(edge.source)).toBe(true);
      expect(nodeIds.has(edge.target)).toBe(true);
    });
  });
});
