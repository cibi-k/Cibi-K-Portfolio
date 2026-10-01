// src/data/hackathons.ts
import { HackathonEntry } from './types';

export const hackathons: HackathonEntry[] = [
  // ==========================================
  // MAJOR ACHIEVEMENTS (Featured First)
  // ==========================================
  {
    id: 'kpr-hackathon-winner',
    name: 'KPR Hackathon',
    institution: 'KPR Institute of Engineering and Technology (KPRIET)',
    date: '2025–2026',
    duration: '24-Hour Intensive',
    projectBuiltId: 'ai-growth-platform',
    theme: 'Rapid Full-Stack & Applied Machine Learning Systems',
    status: 'WINNER',
    isMajorAchievement: true,
    outcome: {
      standing: 'WINNER',
      isWinner: true,
      awardTitle: 'Hackathon Winner',
      details: 'Recognized as Winner for the AI Powered Growth Platform following technical evaluation, architecture review, and live prototype demonstration.',
    },
    description: 'An endurance programming hackathon evaluated by engineering faculty and industry evaluators. Built and presented an end-to-end vector knowledge retrieval application under time constraints.',
    technologies: ['python', 'chromadb', 'nlp', 'javascript', 'html-css'],
    presentationUrl: 'https://docs.google.com/presentation/d/13UqKjk06MVqDCD-hE9Nz3499Zo9xLAUcuctj5IF143c/edit?usp=sharing',
    evidenceAvailable: true,
    media: {
      mediaPlaceholderNote: 'Official winning photograph, certificate scan, and team photo to be inserted upon upload.',
      presentationUrl: 'https://docs.google.com/presentation/d/13UqKjk06MVqDCD-hE9Nz3499Zo9xLAUcuctj5IF143c/edit?usp=sharing',
      gallery: [
        {
          id: 'kpr-winning-photo',
          type: 'event',
          label: 'Winner Recognition & Award',
          url: '/media/kpr-hackathon/winner-award.jpg',
          altText: 'KPR Hackathon Winner trophy and presentation award ceremony',
        },
        {
          id: 'kpr-team-photo',
          type: 'team',
          label: 'Engineering Team',
          url: '/media/kpr-hackathon/team-photo.jpg',
          altText: 'KPR Hackathon Winning project team',
        },
        {
          id: 'kpr-certificate',
          type: 'certificate',
          label: 'Official Winner Certificate',
          url: '/media/kpr-hackathon/winner-certificate.jpg',
          altText: 'KPR Hackathon Winner official certificate of achievement',
        },
        {
          id: 'kpr-screenshot',
          type: 'screenshot',
          label: 'AI Growth Platform Demo',
          url: '/media/kpr-hackathon/platform-demo.jpg',
          altText: 'AI Powered Growth Platform prototype interface screenshot',
        },
      ],
    },
  },
  {
    id: 'hackp-kerala-police-cyberdome',
    name: 'HAC’KP / Kerala Police Cyberdome Hackathon',
    institution: 'Kerala Police Cyberdome',
    date: '2025–2026',
    duration: 'National Cybersecurity Hackathon',
    teamName: 'ACPIA Engineering Team',
    projectBuiltId: 'acpia-agentic-assistant',
    theme: 'AI & Autonomous Agent Workflows for Cyber Law Enforcement & Digital Forensics',
    status: 'RESULT NEEDS CONFIRMATION',
    isMajorAchievement: true,
    outcome: {
      standing: 'Cyberdome Competitive Showcase',
      isWinner: false,
      awardTitle: 'ACPIA Project Showcase',
      details: 'Designed and presented ACPIA (Agentic Child Protection Investigation Assistant) tackling multi-agent digital forensic triage and automated evidence synthesis for law enforcement investigation units.',
    },
    description: 'Organized under Kerala Police Cyberdome’s flagship HAC’KP hackathon framework. Proposed and demoed an autonomous agentic architecture designed to accelerate digital investigation workflows while maintaining forensic chain of custody.',
    technologies: ['python', 'agentic-ai', 'nlp', 'digital-forensics', 'llms'],
    evidenceAvailable: true,
    media: {
      mediaPlaceholderNote: 'Team photos, presentation slide deck, and participation certificate scan to be inserted upon upload.',
      gallery: [
        {
          id: 'hackp-presentation-photo',
          type: 'event',
          label: 'Cyberdome Presentation',
          url: '/media/hackp-cyberdome/cyberdome-presentation.jpg',
          altText: 'HAC’KP Kerala Police Cyberdome Hackathon presentation session',
        },
        {
          id: 'hackp-team-photo',
          type: 'team',
          label: 'ACPIA Development Team',
          url: '/media/hackp-cyberdome/team-photo.jpg',
          altText: 'ACPIA engineering team at Kerala Police Cyberdome',
        },
        {
          id: 'hackp-acpia-screenshot',
          type: 'screenshot',
          label: 'ACPIA Multi-Agent Interface',
          url: '/media/hackp-cyberdome/acpia-architecture.jpg',
          altText: 'ACPIA multi-agent child protection investigation pipeline architecture',
        },
        {
          id: 'hackp-certificate',
          type: 'certificate',
          label: 'Cyberdome Certificate',
          url: '/media/hackp-cyberdome/cyberdome-certificate.jpg',
          altText: 'HAC’KP Kerala Police Cyberdome certificate of participation and showcase',
        },
      ],
    },
  },
  {
    id: 'nit-trichy-ai-for-all-2026',
    name: 'NIT Trichy — AI For ALL Ideathon',
    institution: 'National Institute of Technology, Tiruchirappalli (NIT-T)',
    date: 'Feb 2026',
    duration: '1-Day Intensive Hackathon',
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
      details: 'Competed among 650+ collegiate engineering teams across India. Shortlisted into the National Finals and earned Top 5 ranking in the Education track for the EduPulse RAG architecture.',
    },
    description: 'A rapid ideation and prototyping arena at one of India’s premier institutes. Conceived, engineered, and defended the EduPulse vector-retrieval mentorship prototype in front of academic AI researchers.',
    technologies: ['python', 'rag', 'vector-db', 'nlp', 'javascript'],
    certificateId: 'cert-nit-trichy-ideathon',
    presentationUrl: 'https://docs.google.com/presentation/d/1kWOl0nqPUAzvyFTJewb7fkXfbMeOjspjDJrLZ3-heYg/edit?usp=sharing',
    evidenceAvailable: true,
    media: {
      mediaPlaceholderNote: 'Event presentation photograph, finalist certificate scan, and team photo to be inserted upon upload.',
      presentationUrl: 'https://docs.google.com/presentation/d/1kWOl0nqPUAzvyFTJewb7fkXfbMeOjspjDJrLZ3-heYg/edit?usp=sharing',
      gallery: [
        {
          id: 'nit-presentation-photo',
          type: 'event',
          label: 'National Finals Defense',
          url: '/media/nit-trichy/finals-defense.jpg',
          altText: 'NIT Trichy AI For ALL Ideathon National Finals presentation defense',
        },
        {
          id: 'nit-team-photo',
          type: 'team',
          label: 'EduPulse Team',
          url: '/media/nit-trichy/team-photo.jpg',
          altText: 'EduPulse engineering team at NIT Trichy',
        },
        {
          id: 'nit-certificate',
          type: 'certificate',
          label: 'Top 5 Finalist Certificate',
          url: '/media/nit-trichy/finalist-certificate.jpg',
          altText: 'NIT Trichy AI For ALL Ideathon Top 55 Finalist and Top 5 Education certificate',
        },
        {
          id: 'nit-edupulse-screenshot',
          type: 'screenshot',
          label: 'EduPulse RAG Interface',
          url: '/media/nit-trichy/edupulse-screenshot.jpg',
          altText: 'EduPulse curriculum-aware conversational interface demo',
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
