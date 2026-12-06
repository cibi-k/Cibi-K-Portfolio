export interface AcademicRecord {
  id: string;
  level: string;
  institution: string;
  institutionUrl: string;
  logoKey: string;
  location: string;
  program: string;
  timeline: string;
  status: string;
  scoreLabel: string;
  scoreValue: string;
  highlights?: string[];
}

export const ACADEMICS_RECORDS: AcademicRecord[] = [
  {
    id: 'btech-it-kce',
    level: 'Undergraduate Degree (College)',
    institution: 'Karpagam College of Engineering',
    institutionUrl: 'https://kce.ac.in/',
    logoKey: 'kce',
    location: 'Coimbatore, Tamil Nadu',
    program: 'Bachelor of Technology (B.Tech) in Information Technology',
    timeline: '2025 – 2029',
    status: '2nd Year — Semester 4 (Current)',
    scoreLabel: 'CGPA',
    scoreValue: '8.48 / 10',
    highlights: [
      'Core CS coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks',
      'Google Student Ambassador (Sem 2, 2026) & GDGoC Captain — Relations Management',
      'Secretary, Quantum X Club & Official SIH 2026 Institutional Nominee',
    ],
  },
  {
    id: 'hsc-class-12',
    level: 'Higher Secondary Education (Class XII — HSC)',
    institution: 'Bala Matriculation Higher Secondary School, Vellakovil',
    institutionUrl: 'https://balaschool.com/',
    logoKey: 'hsc',
    location: 'Vellakovil, Tamil Nadu, India',
    program: 'Higher Secondary Certificate (Class XII — HSC)',
    timeline: '2023 – 2025',
    status: 'Completed',
    scoreLabel: 'Board',
    scoreValue: 'Tamil Nadu State Board',
  },
  {
    id: 'sslc-class-10',
    level: 'Secondary School Education (Class X — SSLC)',
    institution: 'Bala Matriculation Higher Secondary School, Vellakovil',
    institutionUrl: 'https://balaschool.com/',
    logoKey: 'sslc',
    location: 'Vellakovil, Tamil Nadu, India',
    program: 'Secondary School Leaving Certificate (Class X — SSLC)',
    timeline: '2022 – 2023',
    status: 'Completed',
    scoreLabel: 'Board',
    scoreValue: 'Tamil Nadu State Board',
  },
];
