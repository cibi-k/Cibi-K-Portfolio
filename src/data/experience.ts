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
    role: 'Core Member',
    organization: 'Google Developers Group (GDG) On Campus — Karpagam College of Engineering',
    brandKey: 'gdg',
    employmentType: 'Full-time',
    category: 'Leadership & Communities',
    period: 'Nov 2026 – Present',
    location: 'Coimbatore, Tamil Nadu · On-site',
    summary:
      'Leading technical sessions, developer community initiatives, and hands-on engineering events.',
    bullets: [
      'Co-organized developer workshops, peer coding sessions, and campus tech events strengthening engineering culture.',
      'Mentored peers on modern full-stack workflows, Git collaboration, and hackathon prototyping.',
    ],
    stack: ['GDG On Campus', 'Peer Coding', 'Technical Events'],
  },
  {
    id: 'infosys-springboard-java',
    role: 'Java Developer Intern',
    organization: 'Infosys Springboard (Virtual Internship 7.0)',
    brandKey: 'infosys',
    employmentType: 'Internship',
    category: 'Internships',
    period: 'Oct 2026 – Present',
    location: 'Bengaluru, Karnataka · Remote',
    summary:
      'Architecting secure backend services, REST APIs, database workflows (PostgreSQL & MongoDB), AES-256 encryption, JWT/OAuth2 authentication, and RBAC for TrustShare.',
    bullets: [
      'Architected backend workflows for TrustShare using FastAPI, PostgreSQL, and MongoDB with server-side AES-256 per-file encryption.',
      'Implemented JWT/OAuth2 authentication, role-based access control (RBAC), expiring share links, and security audit logging for enterprise collaboration.',
    ],
    stack: ['Java', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'JWT'],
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
