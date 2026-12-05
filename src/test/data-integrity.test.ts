// src/test/data-integrity.test.ts
import { describe, it, expect } from 'vitest';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import { hackathons } from '@/data/hackathons';
import { codingStats, codingProfiles, codolioProfileInfo } from '@/data/coding-activity';
import { skills } from '@/data/skills';
import { experiences } from '@/data/experience';
import { education } from '@/data/education';
import { certificates } from '@/data/certificates';
import { contactDestinations } from '@/data/contact-destinations';
import { relationshipData } from '@/data/relationships';
import { openSourceContributions } from '@/data/open-source';

describe('Portfolio V2 Data Integrity & Final Content Verification', () => {
  it('should have complete and valid personal information', () => {
    expect(personalInfo.name).toBe('Cibi K');
    expect(personalInfo.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(personalInfo.bio.short.length).toBeGreaterThan(20);
    expect(personalInfo.social.length).toBeGreaterThan(0);
  });

  it('should verify all projects have required case-study sections and include ACPIA', () => {
    expect(projects.length).toBeGreaterThanOrEqual(5);
    const acpia = projects.find((p) => p.id === 'acpia-agentic-assistant');
    expect(acpia).toBeDefined();
    expect(acpia?.title).toContain('ACPIA');
    expect(acpia?.affiliation).toContain('Kerala Police Cyberdome');

    projects.forEach((proj) => {
      expect(proj.id).toBeTruthy();
      expect(proj.title).toBeTruthy();
      expect(proj.problem).toBeTruthy();
      expect(proj.solution).toBeTruthy();
      expect(proj.architecture).toBeTruthy();
      expect(proj.techStack.length).toBeGreaterThan(0);
    });
  });

  it('should verify major achievements structure and that IIT Madras is NOT a featured major achievement', () => {
    const projectIds = new Set(projects.map((p) => p.id));
    hackathons.forEach((h) => {
      expect(projectIds.has(h.projectBuiltId)).toBe(true);
      expect(h.institution).toBeTruthy();
      expect(h.outcome.standing).toBeTruthy();
    });

    const majorAchievements = hackathons.filter((h) => h.isMajorAchievement);
    expect(majorAchievements.length).toBe(3);

    // KPR Winner
    const kpr = majorAchievements.find((h) => h.id === 'kpr-hackathon-winner');
    expect(kpr).toBeDefined();
    expect(kpr?.status).toBe('WINNER');

    // HAC'KP Cyberdome ACPIA
    const hackp = majorAchievements.find((h) => h.id === 'hackp-kerala-police-cyberdome');
    expect(hackp).toBeDefined();
    expect(hackp?.projectBuiltId).toBe('acpia-agentic-assistant');

    // NIT Trichy
    const nit = majorAchievements.find((h) => h.id === 'nit-trichy-ai-for-all-2026');
    expect(nit).toBeDefined();
    expect(nit?.outcome.domainRank).toContain('Top 5');

    // Verify IIT Madras is NOT in major achievements
    const iit = hackathons.find((h) => h.id === 'iit-madras-road-safety-2026');
    expect(iit?.isMajorAchievement).toBe(false);
  });

  it('should verify verified Codolio profile info and 2,847 solved metrics', () => {
    expect(codingStats.totalSolvedVerified).toBeGreaterThanOrEqual(2847);
    expect(codingStats.codeChefRating).toBe(1570);
    expect(codolioProfileInfo.source).toBe('Codolio');
    expect(codolioProfileInfo.totalProblemsSolved).toBeGreaterThanOrEqual(2847);
    expect(codingProfiles.length).toBeGreaterThanOrEqual(6);
  });

  it('should verify Notepad++ upstream open source contribution', () => {
    expect(openSourceContributions.length).toBeGreaterThanOrEqual(1);
    const npp = openSourceContributions.find((c) => c.id === 'notepad-plus-plus-pr-18161');
    expect(npp).toBeDefined();
    expect(npp?.prNumber).toBe('#18161');
    expect(npp?.repository).toContain('notepad-plus-plus');
    expect(npp?.status).toBe('ACCEPTED');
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
