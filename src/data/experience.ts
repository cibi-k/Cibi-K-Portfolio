// src/data/experience.ts
import { ExperienceEntry } from './types';

export const experiences: ExperienceEntry[] = [
  {
    id: 'infosys-springboard-internship',
    role: 'Java Development Intern',
    company: 'Infosys Springboard Virtual Internship 7.0',
    type: 'internship',
    mode: 'remote',
    startDate: 'Jun 2026',
    endDate: 'Present',
    isCurrent: true,
    description: 'Selected through a competitive evaluation process for the Infosys Springboard Virtual Internship 7.0 cohort, specializing in enterprise Java engineering and structured software development.',
    responsibilities: [
      'Mastered enterprise Java idioms, memory management, and Object-Oriented software architectures',
      'Applied clean coding practices, modular design patterns, and unit testing fundamentals',
      'Collaborated on structured problem-solving assignments mirroring enterprise production environments',
    ],
    technologies: ['java', 'oop', 'dsa', 'git'],
  },
  {
    id: 'thiranex-internship',
    role: 'Full Stack Developer Intern',
    company: 'Thiranex',
    type: 'internship',
    mode: 'remote',
    startDate: 'May 2026',
    endDate: 'Jun 2026',
    isCurrent: false,
    description: 'Executed frontend and database engineering tasks across agile development sprints, producing accessible user interfaces and database workflows.',
    responsibilities: [
      'Developed responsive, accessible web interfaces utilizing modern JavaScript, HTML5, and CSS',
      'Assisted in designing relational SQL database schemas and writing query routines',
      'Integrated frontend components with RESTful backend endpoints in collaborative team sprints',
    ],
    technologies: ['javascript', 'html-css', 'sql', 'git'],
  },
];
