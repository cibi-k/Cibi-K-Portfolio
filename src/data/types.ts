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
  phone?: string;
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
export type ProjectCategory = 'fullstack' | 'ai-ml' | 'systems' | 'tooling';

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
  relatedAchievementId?: string;
  thumbnailPlaceholderColor?: string;
}

// ==========================================
// 3. HACKATHONS & MAJOR ACHIEVEMENTS
// ==========================================

export type HackathonStatus =
  | 'WINNER'
  | 'TOP PLACEMENT'
  | 'FINALIST'
  | 'PARTICIPANT'
  | 'PROJECT / PITCH'
  | 'RESULT NEEDS CONFIRMATION';

export interface MediaItem {
  id: string;
  type: 'event' | 'team' | 'certificate' | 'screenshot' | 'presentation' | 'evidence';
  label: string;
  url: string;
  caption?: string;
  altText: string;
}

export interface HackathonMedia {
  teamPhoto?: string;
  certificate?: string;
  eventPhoto?: string;
  projectScreenshot?: string;
  presentationUrl?: string;
  mediaPlaceholderNote?: string;
  gallery?: MediaItem[];
}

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
  status: HackathonStatus;
  isMajorAchievement: boolean;
  outcome: HackathonOutcome;
  description: string;
  technologies: string[];
  certificateId?: string; // Links to CertificateEntry
  presentationUrl?: string;
  evidenceAvailable: boolean;
  media: HackathonMedia;
}

// ==========================================
// 4. OPEN SOURCE CONTRIBUTIONS
// ==========================================

export interface OpenSourceContribution {
  id: string;
  project: string;
  repository: string;
  repositoryUrl: string;
  prNumber: string;
  prUrl: string;
  title: string;
  contribution: string;
  impact: string;
  date: string;
  status: 'ACCEPTED' | 'MERGED' | 'CONTRIBUTED';
  technologies: string[];
}

// ==========================================
// 5. PRACTICE, CODING & CODOLIO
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

export interface CodolioProfileInfo {
  source: string; // e.g. "Codolio"
  lastUpdated: string; // e.g. "October 2026"
  profileUrl?: string;
  totalProblemsSolved: number; // >1000
  note: string;
}

export interface CodingStats {
  totalSolvedVerified: number; // 1000+
  activePlatformsCount: number;
  codeChefRating: number;
  codeChefStars: string;
  leetCodeSolved: number;
  codeforcesSolved: number;
  gfgSolved: number;
  codingNinjasSolved: number;
  currentStreakDays?: number | string; // 'CONTENT NEEDS CONFIRMATION'
  longestStreakDays?: number | string;
  difficulty?: DifficultyStats;
  languages?: LanguageStat[];
  codolioProfile?: CodolioProfileInfo;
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
// 6. CRAFT & SKILLS ECOSYSTEM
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
  context: string;
  relatedProjectIds: string[];
  isPrimary: boolean;
}

// ==========================================
// 7. JOURNEY, EXPERIENCE & EDUCATION
// ==========================================

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  type: 'internship' | 'contract' | 'full-time';
  mode: 'remote' | 'onsite' | 'hybrid';
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  statusNote?: string; // e.g. "Incoming / Upcoming"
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
// 8. CREDENTIALS & CERTIFICATES
// ==========================================

export type CertificateCategory =
  | 'cloud'
  | 'ai-ml'
  | 'programming'
  | 'cybersecurity'
  | 'development'
  | 'internships'
  | 'hackathon'
  | 'other';

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  date?: string;
  achievementLevel?: string;
  description: string;
  verificationUrl?: string;
  credentialId?: string;
  relatedHackathonId?: string;
  hasScan: boolean;
  scanUrl?: string;
  featured: boolean;
}

// ==========================================
// 9. COMMUNICATION HUB
// ==========================================

export type ContactCategory = 'direct' | 'build' | 'research' | 'social' | 'other';

export interface ContactDestination {
  id: string;
  category: ContactCategory;
  label: string;
  value: string;
  href: string;
  iconName: string;
  copyable?: boolean;
  copyValue?: string;
  actionLabel: string;
  isPrimary?: boolean;
  description?: string;
}

// ==========================================
// 10. RELATIONSHIP GRAPH (3D LATTICE)
// ==========================================

export interface RelationshipNode {
  id: string;
  label: string;
  type: 'project' | 'skill' | 'hackathon' | 'achievement' | 'platform' | 'opensource';
  group: number;
  importance: number;
}

export interface RelationshipEdge {
  source: string;
  target: string;
  relationship: 'built_with' | 'competed_at' | 'certified_in' | 'practiced_on' | 'contributed_to';
  weight: number;
}

export interface RelationshipGraphData {
  nodes: RelationshipNode[];
  edges: RelationshipEdge[];
}
