// src/data/types.ts
// Master TypeScript types for the Cibi K Portfolio V2 (The Workshop)

// ==========================================
// 1. PERSONAL & IDENTITY
// ==========================================

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  isPrimary?: boolean;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  location: string;
  locationState: string;
  email: string;
  phone?: string; // Optional: displayed only if verified
  website: string;
  canonicalUrl: string;
  headline: string;
  tagline: string;
  bio: {
    short: string;
    editorial: string;
    currentFocus: string[];
    lookingFor: string[];
  };
  social: SocialLink[];
  resumeUrl: string;
  profileImageUrl: string;
  googleCloudEvent: {
    title: string;
    badgeRole: string;
    dateSession: string;
    context: string;
  };
}

// ==========================================
// 2. PROJECTS & CASE STUDIES
// ==========================================

export type ProjectStatus = 'deployed' | 'completed' | 'concept' | 'prototype';
export type ProjectCategory = 'fullstack' | 'ai-ml' | 'systems';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  isFeatured: boolean;
  date: string;
  affiliation?: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  techStack: string[]; // Skill IDs
  features: string[];
  challenges: string;
  outcomes?: string[];
  metrics?: ProjectMetric[];
  links: {
    live?: string;
    github?: string;
    presentation?: string;
    demoVideo?: string;
  };
  relatedHackathonId?: string;
  thumbnailPlaceholderColor?: string;
}

// ==========================================
// 3. HACKATHONS & ARENA
// ==========================================

export interface HackathonOutcome {
  standing?: string;
  domain?: string;
  domainRank?: string;
  isWinner: boolean;
  awardTitle?: string;
  details: string;
}

export interface HackathonEntry {
  id: string;
  name: string;
  institution: string;
  date: string;
  duration?: string;
  teamName?: string;
  teamSize?: number;
  projectBuiltId: string; // Links to ProjectCaseStudy
  theme: string;
  outcome: HackathonOutcome;
  description: string;
  technologies: string[];
  certificateId?: string; // Links to CertificateEntry
  presentationUrl?: string;
  evidenceAvailable: boolean;
}

// ==========================================
// 4. PRACTICE & CODING ACTIVITY
// ==========================================

export interface HeatmapDay {
  date: string; // YYYY-MM-DD
  count: number;
  platforms?: ('leetcode' | 'codechef' | 'codeforces' | 'gfg' | 'codingninjas')[];
  details?: string;
}

export interface DifficultyStats {
  easy: number;
  medium: number;
  hard: number;
}

export interface LanguageStat {
  language: string;
  percentage: number;
  problemsCount?: number;
}

export interface CodingStats {
  totalSolvedVerified: number;
  activePlatformsCount: number;
  codeChefRating: number;
  codeChefStars: string;
  leetCodeSolved: number;
  codeforcesSolved: number;
  gfgSolved: number;
  codingNinjasSolved: number;
  currentStreakDays?: number | string; // 'CONTENT REQUIRED' if unconfirmed
  longestStreakDays?: number | string;
  difficulty?: DifficultyStats;
  languages?: LanguageStat[];
}

export interface CodingProfileEntry {
  id: string;
  platform: string;
  handle: string;
  url: string;
  rating?: number;
  rank?: string;
  badge?: string;
  solvedCount?: string | number;
  isVerified: boolean;
  brandColor: string;
  category: 'primary' | 'competitive' | 'practice';
}

// ==========================================
// 5. CRAFT & SKILLS ECOSYSTEM
// ==========================================

export type SkillCategory =
  | 'languages'
  | 'core-cs'
  | 'web'
  | 'ai-data'
  | 'databases'
  | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  context: string; // How Cibi applies this
  relatedProjectIds: string[]; // IDs from projects
  isPrimary: boolean;
}

// ==========================================
// 6. JOURNEY, EXPERIENCE & EDUCATION
// ==========================================

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  type: 'internship' | 'contract' | 'full-time';
  mode: 'remote' | 'onsite' | 'hybrid';
  startDate: string;
  endDate: string; // e.g. "Present" or "Jun 2026"
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startYear: number;
  endYear: number;
  cgpa: string;
  cgpaScale: string;
  currentStanding: string;
  highlights: string[];
}

// ==========================================
// 7. CREDENTIALS & CERTIFICATES
// ==========================================

export type CertificateCategory =
  | 'ai'
  | 'programming'
  | 'security'
  | 'software-dev'
  | 'hackathon';

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  date?: string;
  achievementLevel?: string; // e.g. "Elite-Gold"
  description: string;
  verificationUrl?: string;
  credentialId?: string;
  relatedHackathonId?: string;
  hasScan: boolean;
  featured: boolean;
}

// ==========================================
// 8. COMMUNICATION HUB
// ==========================================

export type ContactCategory = 'direct' | 'build' | 'research' | 'social' | 'other';

export interface ContactDestination {
  id: string;
  category: ContactCategory;
  label: string;
  value: string;
  href: string;
  iconName: string; // Lucide icon identifier
  copyable?: boolean;
  copyValue?: string;
  actionLabel: string;
  isPrimary?: boolean;
  description?: string;
}

// ==========================================
// 9. RELATIONSHIP GRAPH (3D LATTICE)
// ==========================================

export interface RelationshipNode {
  id: string;
  label: string;
  type: 'project' | 'skill' | 'hackathon' | 'achievement' | 'platform';
  group: number;
  importance: number;
}

export interface RelationshipEdge {
  source: string;
  target: string;
  relationship: 'built_with' | 'competed_at' | 'certified_in' | 'practiced_on';
  weight: number;
}

export interface RelationshipGraphData {
  nodes: RelationshipNode[];
  edges: RelationshipEdge[];
}
