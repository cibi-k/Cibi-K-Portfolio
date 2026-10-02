// src/data/hackathons.ts
import { HackathonEntry } from './types';

export const hackathons: HackathonEntry[] = [
  // ==========================================
  // MAJOR ACHIEVEMENTS (Featured First)
  // ==========================================
  {
    id: 'kpr-hackathon-winner',
    name: 'KPR Hackathon',
    institution: 'KPR College of Arts Science and Research',
    date: '23rd & 24th September 2026',
    duration: '24-Hour Intensive',
    projectBuiltId: 'ai-growth-platform',
    theme: 'Rapid Full-Stack & Applied Machine Learning Systems',
    status: 'WINNER',
    isMajorAchievement: true,
    outcome: {
      standing: 'WINNER',
      isWinner: true,
      awardTitle: '1st Prize · Hackathon — Sustainability',
      details: 'Awarded 1st Prize in Hackathon — Sustainability at TechRaga’26, KPR College of Arts Science and Research (23rd & 24th September 2026). Demonstrated AI Powered Growth Platform under technical evaluation.',
    },
    description: 'An endurance programming hackathon at TechRaga’26 evaluated by engineering faculty and industry evaluators. Built and presented an end-to-end vector knowledge retrieval application under time constraints.',
    technologies: ['python', 'chromadb', 'nlp', 'javascript', 'html-css'],
    presentationUrl: 'https://docs.google.com/presentation/d/13UqKjk06MVqDCD-hE9Nz3499Zo9xLAUcuctj5IF143c/edit?usp=sharing',
    evidenceAvailable: true,
    media: {
      mediaPlaceholderNote: 'Official winning photograph, certificate scan, and team photo verified.',
      presentationUrl: 'https://docs.google.com/presentation/d/13UqKjk06MVqDCD-hE9Nz3499Zo9xLAUcuctj5IF143c/edit?usp=sharing',
      gallery: [
        {
          id: 'kpr-winner-certificate',
          type: 'certificate',
          label: 'Winner Certificate — 1st Prize',
          url: '/media/kpr-hackathon/winner-certificate.jpg',
          altText: 'KPR TechRaga’26 Hackathon Sustainability Winner 1st Prize official certificate awarded to Cibi K',
        },
        {
          id: 'kpr-event-award',
          type: 'event',
          label: 'Award Presentation Ceremony',
          url: '/media/kpr-hackathon/event-award-photo.jpg',
          altText: 'KPR Hackathon Winner award ceremony and trophy presentation',
        },
        {
          id: 'kpr-team-award',
          type: 'team',
          label: '1st Prize Winning Team',
          url: '/media/kpr-hackathon/team-award-photo.jpg',
          altText: 'KPR Hackathon 1st Prize winning team award photograph',
        },
      ],
    },
  },
  {
    id: 'hackp-kerala-police-cyberdome',
    name: 'HAC’KP 2026',
    institution: 'Kerala Police Cyberdome',
    date: '2026',
    duration: 'National Cybersecurity Hackathon',
    teamName: 'ACPIA Engineering Team',
    projectBuiltId: 'acpia-agentic-assistant',
    theme: 'AI & Autonomous Agent Workflows for Cyber Law Enforcement & Digital Forensics',
    status: 'RESULT NEEDS CONFIRMATION',
    isMajorAchievement: true,
    outcome: {
      standing: 'Cyberdome Competitive Showcase',
      isWinner: false,
      awardTitle: 'ACPIA — Agentic Child Protection Investigation Assistant',
      details: 'Designed and presented ACPIA (Agentic Child Protection Investigation Assistant) tackling multi-agent digital forensic triage and automated evidence synthesis for law enforcement investigation units.',
    },
    description: 'Organized under Kerala Police Cyberdome’s flagship HAC’KP hackathon framework. Proposed and demoed an autonomous agentic architecture designed to accelerate digital investigation workflows while maintaining forensic chain of custody.',
    technologies: ['python', 'agentic-ai', 'nlp', 'digital-forensics', 'llms'],
    evidenceAvailable: true,
    media: {
      mediaPlaceholderNote: 'Kerala Police Cyberdome session, Google Cloud event photos, and guest credentials verified.',
      gallery: [
        {
          id: 'hackp-google-cloud-event',
          type: 'event',
          label: 'Google Cloud Event Presentation',
          url: '/media/hackp-cyberdome/hackp-google-cloud-event.jpg',
          altText: 'Kerala Police Cyberdome HAC’KP Hackathon presentation session at Google Cloud',
        },
        {
          id: 'hackp-google-guest-badge',
          type: 'evidence',
          label: 'Google Guest Accreditation Badge',
          url: '/media/hackp-cyberdome/hackp-google-guest-badge.jpg',
          altText: 'Official Google Guest accreditation badge for HAC’KP Cyberdome Hackathon',
        },
        {
          id: 'hackp-event-kit',
          type: 'evidence',
          label: 'Official Event Kit & Documentation',
          url: '/media/hackp-cyberdome/hackp-event-kit.jpg',
          altText: 'HAC’KP Kerala Police Cyberdome official event kit and documentation materials',
        },
      ],
    },
  },
  {
    id: 'nit-trichy-ai-for-all-2026',
    name: 'NIT Trichy — AI For ALL Ideathon',
    institution: 'National Institute of Technology, Tiruchirappalli (NIT-T)',
    date: '02 February 2026',
    duration: 'National AI Ideathon',
    projectBuiltId: 'edupulse-ai-mentor',
    theme: 'Applied AI Solutions for Inclusive Education & Social Impact',
    status: 'TOP PLACEMENT',
    isMajorAchievement: true,
    outcome: {
      standing: 'Top 55 Overall (out of 650+ Teams)',
      domain: 'Education Domain',
      domainRank: 'Top 5 in Education Category',
      isWinner: true,
      awardTitle: 'Finalist & Top 5 Domain Distinction',
      details: 'Team EduPulse from Karpagam College of Engineering shortlisted into the National Finals (Top 55 Overall out of 650+ teams) and ranked Top 5 in the Education Category on 02 February 2026.',
    },
    description: 'A rapid ideation and prototyping arena at one of India’s premier institutes. Conceived, engineered, and defended the EduPulse vector-retrieval mentorship prototype in front of academic AI researchers.',
    technologies: ['python', 'rag', 'vector-db', 'nlp', 'javascript'],
    certificateId: 'cert-nit-trichy-ideathon',
    presentationUrl: 'https://docs.google.com/presentation/d/1kWOl0nqPUAzvyFTJewb7fkXfbMeOjspjDJrLZ3-heYg/edit?usp=sharing',
    evidenceAvailable: true,
    media: {
      mediaPlaceholderNote: 'Team campus photograph, defense presentation photograph, and official participation certificate verified.',
      presentationUrl: 'https://docs.google.com/presentation/d/1kWOl0nqPUAzvyFTJewb7fkXfbMeOjspjDJrLZ3-heYg/edit?usp=sharing',
      gallery: [
        {
          id: 'nit-team-campus',
          type: 'team',
          label: 'Team at NIT Trichy Campus',
          url: '/media/nit-trichy/nit-trichy-team-campus.jpg',
          altText: 'Team EduPulse from Karpagam College of Engineering at NIT Trichy campus',
        },
        {
          id: 'nit-presentation',
          type: 'presentation',
          label: 'Finals Defense & Presentation',
          url: '/media/nit-trichy/nit-trichy-presentation.jpg',
          altText: 'Presentation defense session of EduPulse in Education thrust area at NIT Trichy AI For ALL Ideathon',
        },
        {
          id: 'nit-certificate',
          type: 'certificate',
          label: 'Official Participation Certificate',
          url: '/media/nit-trichy/nit-trichy-certificate.jpg',
          altText: 'NIT Trichy AI For ALL Ideathon certificate confirming participation by Team EduPulse in Education category on 02 February 2026',
        },
      ],
    },
  },

  // ==========================================
  // HACKATHON PARTICIPATION & ARCHIVE
  // (Separated from primary major achievements showcase)
  // ==========================================
  {
    id: 'iit-madras-road-safety-2026',
    name: 'IIT Madras Road Safety Hackathon 2026',
    institution: 'Indian Institute of Technology, Madras (IIT-M)',
    date: 'May 2026',
    duration: 'Multi-Stage Analytics Hackathon',
    teamName: 'Team ARGUS',
    projectBuiltId: 'road-memory-ai',
    theme: 'AI & Data-Driven Intelligence for Highway Accident Prevention',
    status: 'PARTICIPANT',
    isMajorAchievement: false, // Omitted from featured showcase per directive
    outcome: {
      standing: 'Hackathon Contender',
      isWinner: false,
      awardTitle: 'Team ARGUS Competitor',
      details: 'Formulated and pitched the Road Memory AI telematics risk framework modeling vehicle deceleration anomalies and sudden swerves.',
    },
    description: 'Organized to engineer preventive interventions for recurring accident blackspots. Built predictive models processing spatial vehicle telematics into localized hazard scores.',
    technologies: ['python', 'predictive-analytics', 'xai', 'data-modeling'],
    evidenceAvailable: true,
    media: {
      mediaPlaceholderNote: 'Technical concept paper and presentation deck.',
    },
  },
];
