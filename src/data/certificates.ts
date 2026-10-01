// src/data/certificates.ts
import { CertificateEntry } from './types';

export const certificates: CertificateEntry[] = [
  {
    id: 'cert-aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'cloud',
    description: 'Foundational cloud architectural concepts, AWS security and compliance, compute models, storage services, and billing management.',
    hasScan: false, // Scan placeholder state
    featured: true,
  },
  {
    id: 'cert-nptel-cyber-security',
    title: 'Internet Crimes and Cyber Security (Elite-Gold)',
    issuer: 'NPTEL',
    category: 'cybersecurity',
    achievementLevel: 'Elite-Gold',
    description: 'Achieved the top-tier Elite-Gold standard evaluating digital forensics, internet crime vector analysis, cyber law, and network threat defense.',
    hasScan: false,
    featured: true,
  },
  {
    id: 'cert-ibm-agentic-ai',
    title: 'Agentic AI, Generative AI & LLMs',
    issuer: 'IBM',
    category: 'ai-ml',
    description: 'Foundations of Agentic AI, autonomous agent workflows, Generative AI modeling, and Large Language Model architectures.',
    hasScan: false,
    featured: true,
  },
  {
    id: 'cert-guvi-python',
    title: 'Python Programmer — Beginner to Advanced',
    issuer: 'GUVI | IIT-M Research Park',
    category: 'programming',
    description: 'Comprehensive Python mastery encompassing data manipulation, object-oriented concepts, algorithms, and modular scripting.',
    hasScan: false,
    featured: true,
  },
  {
    id: 'cert-nit-trichy-ideathon',
    title: 'AI FOR ALL — Ideathon Finalist & Top 5 Education Domain',
    issuer: 'NIT Trichy',
    category: 'hackathon',
    relatedHackathonId: 'nit-trichy-ai-for-all-2026',
    description: 'Awarded for advancing through national shortlisting rounds out of 650+ collegiate teams to present EduPulse in the finals.',
    hasScan: false,
    featured: true,
  },
  {
    id: 'cert-infosys-springboard',
    title: 'Software Development & Java Foundations',
    issuer: 'Infosys Springboard',
    category: 'development',
    description: 'Professional development curriculum covering enterprise Java architecture, object-oriented design, and software engineering methodologies.',
    hasScan: false,
    featured: false,
  },
];
