export type ExperienceCategory = 'Internships' | 'Leadership & Communities';

export interface TimelineExperienceItem {
  id: string;
  role: string;
  organization: string;
  brandKey: string;
  employmentType: string;
  category: ExperienceCategory;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export const MERGED_EXPERIENCE_TIMELINE: TimelineExperienceItem[] = [
  {
    id: 'excelerate-data-viz',
    role: 'Data Visualization Associate Intern',
    organization: 'Excelerate',
    brandKey: 'excelerate',
    employmentType: 'Early Internship',
    category: 'Internships',
    period: 'Dec 2026 – Jan 2027',
    location: 'www.4excelerate.org · Remote',
    summary:
      'Curating, cleaning, and analyzing raw data with exploratory data analysis (EDA), building Looker Studio dashboards for key metrics, and presenting actionable insights to stakeholders (Dec 07, 2026 – Jan 07, 2027).',
    bullets: [
      'Curated, cleaned, and analyzed raw datasets using structured exploratory data analysis (EDA) workflows.',
      'Built interactive Looker Studio dashboards tracking key metrics and presented actionable insights to stakeholders.',
    ],
    stack: ['EDA', 'Data Cleaning', 'Looker Studio', 'Data Visualization'],
  },
  {
    id: 'google-student-ambassador',
    role: 'Google Student Ambassador',
    organization: 'Google',
    brandKey: 'google',
    employmentType: 'Internship',
    category: 'Leadership & Communities',
    period: 'Nov 2026 – Present',
    location: 'India · Hybrid',
    summary:
      'Official Google Student Ambassador representing campus, organizing developer workshops, and connecting peers with Google technologies.',
    bullets: [
      'Spearheaded campus developer workshops and hands-on Google Gemini sessions across Karpagam College of Engineering.',
      'Connected student builders with Google developer programs, cloud tooling, and technical outreach initiatives.',
    ],
    stack: ['Google Gemini', 'Developer Advocacy', 'Community Workshops'],
  },
  {
    id: 'gdg-on-campus-kce',
    role: 'Captain — Relations Management',
    organization: 'Google Developers Group (GDG) On Campus — Karpagam College of Engineering',
    brandKey: 'gdg',
    employmentType: 'Full-time',
    category: 'Leadership & Communities',
    period: 'Nov 2026 – Present',
    location: 'Coimbatore, Tamil Nadu · On-site',
    summary:
      'Leading external developer partnerships, speaker & community relations, campus collaborations, and technical outreach across the developer ecosystem.',
    bullets: [
      'Spearheaded external developer partnerships, speaker/community relations, and cross-campus technical collaborations.',
      'Co-organized developer workshops, peer coding sessions, and technical outreach events strengthening engineering culture.',
    ],
    stack: ['Relations Management', 'Developer Partnerships', 'Technical Outreach'],
  },
  {
    id: 'infosys-springboard-java',
    role: 'Python Developer Intern',
    organization: 'Infosys Springboard (Virtual Internship 7.0)',
    brandKey: 'infosys',
    employmentType: 'Internship',
    category: 'Internships',
    period: 'Oct 2026 – Present',
    location: 'Bengaluru, Karnataka · Remote',
    summary:
      'Architecting secure Python & FastAPI backend services, REST APIs, PostgreSQL & MongoDB workflows, AES-256 encryption, JWT/OAuth2 authentication, and RBAC for TrustShare.',
    bullets: [
      'Engineered Python & FastAPI REST APIs for TrustShare backed by PostgreSQL and MongoDB with server-side AES-256 per-file encryption.',
      'Implemented JWT/OAuth2 authentication, role-based access control (RBAC), expiring share links, and security audit logging for enterprise collaboration.',
    ],
    stack: ['Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MongoDB', 'AES-256', 'JWT/OAuth2'],
  },
  {
    id: 'quantum-x-secretary',
    role: 'Secretary — Quantum X Club',
    organization: 'Karpagam College of Engineering',
    brandKey: 'quantum-x',
    employmentType: 'Campus Leadership',
    category: 'Leadership & Communities',
    period: 'Sep 2026 – Present',
    location: 'Coimbatore, Tamil Nadu · On-site',
    summary:
      'Directing technical club operations, coding contests, and peer mentorship initiatives.',
    bullets: [
      'Directed club operations, technical sessions, and cross-departmental initiatives promoting emerging technology adoption.',
      'Organized coding contests and hands-on peer mentorship cohorts across departments.',
    ],
    stack: ['DSA', 'Club Operations', 'Mentorship'],
  },
  {
    id: 'unstop-campus-champion',
    role: 'Unstop Campus Champion',
    organization: 'Unstop',
    brandKey: 'unstop',
    employmentType: 'Part-time',
    category: 'Leadership & Communities',
    period: 'Aug 2026 – Oct 2026',
    location: 'Coimbatore, Tamil Nadu · Hybrid',
    summary:
      'Represented KCE as Unstop Campus Champion, driving student participation across national hackathons, competitions, workshops, and career-focused initiatives.',
    bullets: [
      'Guided student teams across Karpagam College of Engineering on national hackathons, case competitions, and technical challenges.',
      'Facilitated campus outreach for workshops and career-readiness initiatives.',
    ],
    stack: ['Hackathons', 'Student Outreach', 'Competitions'],
  },
  {
    id: 'internshala-isp',
    role: 'Internshala Student Partner (ISP)',
    organization: 'Internshala',
    brandKey: 'internshala',
    employmentType: 'Part-time',
    category: 'Leadership & Communities',
    period: 'Aug 2026',
    location: 'Coimbatore, Tamil Nadu · Remote',
    summary:
      'Represented KCE for student outreach, career readiness awareness, and upskilling programs.',
    bullets: [
      'Promoted internship readiness, resume building, and technical upskilling cohorts among undergraduate peers.',
    ],
    stack: ['Career Readiness', 'Upskilling', 'Outreach'],
  },
  {
    id: 'thiranex-fullstack',
    role: 'Full Stack Developer Intern',
    organization: 'Thiranex',
    brandKey: 'thiranex',
    employmentType: 'Internship',
    category: 'Internships',
    period: 'May 2026 – Jun 2026',
    location: 'Chennai, Tamil Nadu · Remote',
    summary:
      'Developed responsive full-stack web applications using HTML, CSS, JavaScript, and SQL.',
    bullets: [
      'Built responsive web interfaces with HTML, CSS, JavaScript, and SQL, integrating frontend modules with relational database schemas.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
  },
];
