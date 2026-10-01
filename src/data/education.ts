// src/data/education.ts
import { EducationEntry } from './types';

export const education: EducationEntry = {
  id: 'kce-btech-it',
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Information Technology',
  institution: 'Karpagam College of Engineering',
  location: 'Coimbatore, Tamil Nadu, India',
  startYear: 2025,
  endYear: 2029,
  cgpa: '8.69',
  cgpaScale: '10.0',
  currentStanding: 'Second-Year Undergraduate',
  highlights: [
    'Cumulative Grade Point Average of 8.69 / 10.0',
    'Core Focus: Data Structures & Algorithms, Systems Engineering, Applied AI',
    'Engineered the campus transit platform (KCE Smart Bus Management System)',
    'Active participant in collegiate hackathons (NIT Trichy, IIT Madras, KPRIET)',
    'Consistent competitive programmer across LeetCode, CodeChef, and Codeforces',
  ],
};
