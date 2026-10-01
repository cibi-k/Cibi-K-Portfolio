// src/data/personal.ts
import { PersonalInfo } from './types';

export const personalInfo: PersonalInfo = {
  name: 'Cibi K',
  shortName: 'Cibi',
  location: 'Coimbatore',
  locationState: 'Tamil Nadu, India',
  email: 'kcibiofficial@gmail.com',
  phone: '+91 74183 58758', // Verified from resume
  website: 'https://cibi-k.vercel.app/',
  canonicalUrl: 'https://cibi-k.vercel.app/',
  headline: 'Software Engineer & Algorithmic Problem Solver',
  tagline: 'Building resilient systems, solving algorithmic constraints, and pressure-testing ideas in national hackathons.',
  bio: {
    short: 'Information Technology undergraduate at Karpagam College of Engineering with 850+ algorithmic problems solved, two internships, and three national hackathon entries.',
    editorial: 'A disciplined software engineer and second-year IT undergraduate focused on systems, algorithms, and applied AI. Rather than treating code as syntax exercises, Cibi validates ideas under competitive pressure—engineering campus-wide transportation platforms, designing vector-retrieval AI mentors, and solving hundreds of algorithmic challenges across global platforms.',
    currentFocus: [
      'Data Structures & Advanced Algorithms (C++, Java)',
      'Applied AI & Retrieval-Augmented Generation (RAG, Vector DBs)',
      'Full-Stack Distributed Systems (React, TypeScript, PostgreSQL, Supabase)',
    ],
    lookingFor: [
      'Software Engineering Internships',
      'Full-Stack & Backend Engineering Roles',
      'AI & Applied ML Collaborative Research',
    ],
  },
  social: [
    {
      platform: 'GitHub',
      url: 'https://github.com/cibi-k',
      handle: 'cibi-k',
      isPrimary: true,
    },
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/cibi-k/',
      handle: 'cibi-k',
      isPrimary: true,
    },
    {
      platform: 'LeetCode',
      url: 'https://leetcode.com/u/CibiK319/',
      handle: 'CibiK319',
      isPrimary: true,
    },
    {
      platform: 'CodeChef',
      url: 'https://www.codechef.com/users/cibi_k',
      handle: 'cibi_k',
      isPrimary: true,
    },
    {
      platform: 'Codeforces',
      url: 'https://codeforces.com/profile/Cibi-k-112',
      handle: 'Cibi-k-112',
      isPrimary: false,
    },
  ],
  resumeUrl: '/resume.pdf',
  profileImageUrl: '/profile.jpg',
  googleCloudEvent: {
    title: 'Google Cloud Event',
    badgeRole: 'Google Guest',
    dateSession: '08/14',
    context: 'Official attendance at Google Cloud specialized session, pictured with guest credential lanyard and official hardware kit.',
  },
};
