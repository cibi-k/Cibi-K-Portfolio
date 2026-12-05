export interface EngineeringDomain {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  technologies: string[];
  route: string;
  ctaLabel: string;
}

export interface ProjectArchitectureStep {
  node: string;
  role: string;
  detail: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: 'Full-Stack' | 'Security & Cloud' | 'Hardware / IoT';
  tagline: string;
  summary: string;
  problem: string;
  implementation: string;
  highlights: string[];
  stack: string[];
  badge?: string;
  githubUrl: string;
  liveUrl?: string;
  hasCaseStudy: boolean;
  architectureFlow: ProjectArchitectureStep[];
  previewLabel: string;
  previewMetrics: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  mode: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge: string;
  detail: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  year: string;
  outcome: string;
  summary: string;
  imageUrl: string;
  tags: string[];
}

export interface LeadershipItem {
  organization: string;
  role: string;
  period: string;
  summary: string;
  focus: string[];
}

export const SITE_PROFILE = {
  name: 'Cibi K',
  monogram: 'CK',
  domain: 'cibik.dev',
  url: 'https://www.cibik.dev/',
  location: 'Coimbatore, Tamil Nadu',
  email: 'kcibiofficial@gmail.com',
  phone: '+91 74183 58758',
  phoneHref: 'tel:+917418358758',
  resumeUrl: '/resume.pdf',
  portraitUrl: '/images/cibi-profile.jpg',
  availability: 'Open to Software Engineering & Tech Opportunities',
  headline: "Hi, I'm Cibi K — Software Engineer & Applied AI Researcher",
  intro:
    'Information Technology undergraduate at Karpagam College of Engineering, passionate about architecting scalable full-stack web platforms, zero-exposure encrypted cloud backends, and low-latency NLP systems — backed by 2,847+ algorithmic problems solved.',
  links: {
    github: 'https://github.com/cibi-k',
    linkedin: 'https://linkedin.com/in/cibi-k',
    codolio: 'https://codolio.com/profile/cibi-k',
    portfolio: 'https://www.cibik.dev/',
  },
  heroStats: [
    { label: 'PROBLEMS SOLVED', value: '2,847+' },
    { label: 'FULL-STACK & AI SYSTEMS', value: '5+ Shipped' },
    { label: "TECHRAGA '26 WINNER", value: '1st Prize' },
  ],
};

export const MARQUEE_ITEMS = [
  'Full-Stack Engineering',
  'Backend & Cloud Security',
  'Applied NLP Research',
  '2,847+ DSA Problems',
  'AWS Certified',
  'Competitive Programming',
];

export const ENGINEERING_DOMAINS: EngineeringDomain[] = [
  {
    index: '01.',
    title: 'Full-Stack Web Architecture',
    subtitle: 'Real-time client-server products with clean state & spatial workflows',
    summary:
      'Architecting responsive TypeScript + React applications paired with Flask and FastAPI services, Socket.IO real-time messaging, and relational PostgreSQL schemas—proven in production deployments like FoodBridge.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Flask', 'Socket.IO', 'PostgreSQL'],
    route: '/projects/foodbridge',
    ctaLabel: 'Explore FoodBridge Case Study',
  },
  {
    index: '02.',
    title: 'Backend & Cloud Security',
    subtitle: 'Zero-exposure encryption, RBAC, and auditable cloud storage',
    summary:
      'Designing fast API backends with server-side AES-256 per-file encryption, JWT/OAuth2 authentication, role-based access control, expiring revocable share links, and AWS S3 object pipelines.',
    technologies: ['Python', 'FastAPI', 'AES-256', 'JWT', 'AWS S3', 'MongoDB'],
    route: '/projects/trustshare',
    ctaLabel: 'Explore TrustShare Case Study',
  },
  {
    index: '03.',
    title: 'Applied AI & NLP Research',
    subtitle: 'Handling class imbalance & code-mixed sentiment under CPU budgets',
    summary:
      'Evaluated 5 NLP architectures on 20,000 code-mixed Tanglish comments and co-developed ConG-MoE v2, lifting mixed-sentiment recall from 20.55% to 74.49% at 0.33 ms single-core CPU latency.',
    technologies: ['Python', 'ConG-MoE v2', 'NLP', 'Sub-word Features', 'CPU Inference'],
    route: '/research',
    ctaLabel: 'Read Research Benchmark',
  },
  {
    index: '04.',
    title: 'Algorithmic Problem Solving',
    subtitle: 'Consistent competitive programming & low-level hardware prototyping',
    summary:
      'Solved 2,847 problems (673 curated DSA: 324 Medium, 81 Hard) with a 214-day max streak, 72 contests attended, and CodeChef 2-Star (peak rating 1570), alongside Arduino/C++ optical telemetry.',
    technologies: ['C++', 'Java', 'DSA', 'CodeChef 2★', 'Arduino UNO'],
    route: '/achievements',
    ctaLabel: 'View Coding & Honors',
  },
];

export const EDUCATION = {
  institution: 'Karpagam College of Engineering',
  location: 'Coimbatore, Tamil Nadu',
  degree: 'B.Tech Information Technology',
  period: '2025 – 2029',
  cgpa: '8.48/10',
  highlights: [
    'B.Tech in Information Technology with a 8.48/10 CGPA',
    'Google Student Ambassador (Sem 2, 2026) & GDG on Campus Core Member',
    'Secretary, Quantum X Club — driving technical workshops & peer coding',
    'Official SIH 2026 institutional nominee & national hackathon finalist',
  ],
};

export const TECH_STACK_CATEGORIES = [
  {
    category: 'Languages',
    items: ['C++', 'Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Flask', 'FastAPI', 'REST APIs', 'Socket.IO', 'JWT'],
  },
  {
    category: 'Databases & Cloud',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'AWS', 'Vercel'],
  },
  {
    category: 'Tools & Core CS',
    items: [
      'Git',
      'GitHub',
      'Linux',
      'DSA',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Arduino (IoT)',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    badge: 'Cloud',
    detail: 'Validated cloud architecture, IAM security, compute/storage primitives, and AWS operational best practices.',
  },
  {
    title: 'Introduction to Internet of Things (Elite)',
    issuer: 'NPTEL (IIT)',
    badge: 'Elite',
    detail: 'Embedded sensor interfacing, IoT communication protocols, and edge-to-cloud telemetry architectures.',
  },
  {
    title: 'Internet Crimes and Cyber Security (Elite-Silver)',
    issuer: 'NPTEL (IIT)',
    badge: 'Elite-Silver',
    detail: 'Digital forensics, threat vector analysis, network security defense, and cyber-crime investigation principles.',
  },
  {
    title: 'Data Structures and Algorithms',
    issuer: 'CodeChef',
    badge: 'DSA',
    detail: 'Algorithmic complexity, graph/tree traversal, dynamic programming, and competitive optimization.',
  },
  {
    title: 'Problem Solving Certificate',
    issuer: 'HackerRank',
    badge: 'Verified',
    detail: 'Timed algorithmic problem solving covering data structures, greedy strategies, and recursion.',
  },
  {
    title: 'C Programming & HTML (100/100 Score)',
    issuer: 'Spoken Tutorial, IIT Bombay',
    badge: '100/100',
    detail: 'Achieved perfect 100/100 examination scores across both C Programming and semantic HTML.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys-springboard',
    company: 'Infosys Springboard',
    role: 'Python Developer Intern (Virtual Internship 7.0)',
    period: 'Oct 2026 – Present',
    mode: 'Remote',
    summary:
      'Building secure, production-oriented Python backend services and encrypted file-exchange workflows.',
    bullets: [
      'Architected backend workflows for TrustShare using FastAPI, PostgreSQL, and MongoDB with server-side AES-256 per-file encryption.',
      'Implemented JWT/OAuth2 authentication, role-based access control (RBAC), expiring share links, and security audit logging for enterprise collaboration.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'AES-256', 'JWT'],
  },
  {
    id: 'thiranex',
    company: 'Thiranex',
    role: 'Full Stack Developer Intern',
    period: 'May 2026 – Jun 2026',
    mode: 'Remote',
    summary:
      'Engineered responsive client interfaces and relational database integrations across full-stack sprints.',
    bullets: [
      'Built responsive web interfaces with HTML, CSS, JavaScript, and SQL, integrating frontend modules with relational database schemas.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    slug: 'foodbridge',
    title: 'FoodBridge',
    category: 'Full-Stack',
    badge: "1st Prize · TECHRAGA '26",
    tagline: 'Surplus food redistribution platform connecting donors with verified NGOs in real time.',
    summary:
      'Surplus food redistribution platform connecting donors with verified NGOs using OpenStreetMap/OSRM routing, Socket.IO chat, freshness scoring, and single-use QR pickup certificates. Won 1st Prize at TECHRAGA ’26 (KPR College) under Team CodeForIndia; deployed on Vercel & Render.',
    problem:
      'Perishable surplus food from events and kitchens spoils before nearby NGOs can coordinate pickup, verify food safety windows, and confirm chain-of-custody handoffs.',
    implementation:
      'Built a React + TypeScript client backed by Flask, Socket.IO, and PostgreSQL. Integrated OpenStreetMap/OSRM route calculation, a freshness decay scoring model, real-time donor-NGO chat rooms, and single-use QR pickup certificates.',
    highlights: [
      'OpenStreetMap & OSRM distance-aware matching and routing',
      'Real-time donor-to-NGO coordination via Socket.IO channels',
      'Perishability freshness scoring and single-use QR pickup certificates',
      "Won 1st Prize at TECHRAGA '26 (KPR College) under Team CodeForIndia",
    ],
    stack: ['React.js', 'TypeScript', 'Flask', 'Socket.IO', 'PostgreSQL', 'Vercel'],
    githubUrl: 'https://github.com/cibi-k/FoodBridge',
    liveUrl: 'https://food-bridge-sage.vercel.app',
    hasCaseStudy: true,
    previewLabel: 'FOODBRIDGE // LIVE LOGISTICS',
    previewMetrics: [
      { label: 'Award', value: "1st Prize TECHRAGA '26" },
      { label: 'Routing', value: 'OSM + OSRM' },
      { label: 'Realtime', value: 'Socket.IO' },
    ],
    architectureFlow: [
      { node: 'Donor / NGO Client', role: 'React + TypeScript', detail: 'Lists surplus batches, displays freshness score & QR handoff.' },
      { node: 'API & Socket Gateway', role: 'Flask + Socket.IO', detail: 'Coordinates live chat, claim locking, and pickup state.' },
      { node: 'Spatial & Data Layer', role: 'OSRM + PostgreSQL', detail: 'Computes route ETAs and persists verified handoff logs.' },
    ],
  },
  {
    slug: 'trustshare',
    title: 'TrustShare',
    category: 'Security & Cloud',
    badge: 'Zero-Exposure Encryption',
    tagline: 'Zero-exposure server-side AES-256 encrypted file-sharing system with audit telemetry.',
    summary:
      'Zero-exposure server-side AES-256 encrypted file-sharing system with per-file key management, time-limited revocable links, AWS S3 object storage, download tracking, suspicious-activity audit logs, and real-time analytics dashboards.',
    problem:
      'Standard file-sharing links expose unencrypted payloads or lack granular expiration, revocation, and anomalous-download audit trails required for sensitive collaboration.',
    implementation:
      'Architected a FastAPI service layer backed by PostgreSQL and AWS S3. Every upload receives an isolated per-file AES-256 encryption key, JWT/RBAC policy enforcement, revocable time-bound tokens, and structured security audit telemetry.',
    highlights: [
      'Server-side AES-256 encryption with isolated per-file key management',
      'Time-limited, instantly revocable share links & download tracking',
      'AWS S3 encrypted object persistence with PostgreSQL audit logs',
      'Suspicious-activity detection & real-time analytics dashboard',
    ],
    stack: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'AWS', 'JWT'],
    githubUrl: 'https://github.com/cibi-k/TrustShare-Secure-File-Sharing-System',
    hasCaseStudy: true,
    previewLabel: 'TRUSTSHARE // AES-256 VAULT',
    previewMetrics: [
      { label: 'Cipher', value: 'AES-256 Per-File' },
      { label: 'Storage', value: 'AWS S3' },
      { label: 'Access', value: 'RBAC + Revocable' },
    ],
    architectureFlow: [
      { node: 'Upload & Auth Client', role: 'React + JWT', detail: 'Authenticates user session and initiates chunked upload.' },
      { node: 'Crypto & Policy Engine', role: 'FastAPI + AES-256', detail: 'Generates per-file key, encrypts payload, enforces RBAC/TTL.' },
      { node: 'Object & Audit Store', role: 'AWS S3 + PostgreSQL', detail: 'Stores ciphertext objects and immutable download audit logs.' },
    ],
  },
  {
    slug: 'lifi',
    title: 'LiFi Communication System',
    category: 'Hardware / IoT',
    badge: 'Optical Wireless',
    tagline: 'Visible-light wireless data transmission prototype using Arduino UNO, LEDs, and LDR.',
    summary:
      'Optical wireless data transmission prototype using LED light modulation, LDR voltage divider, 8-bit serial codec, 3-sample noise averaging, and 9600-baud reconstruction.',
    problem:
      'Demonstrating deterministic digital framing and reliable bit recovery over noisy ambient optical channels using low-cost microcontrollers.',
    implementation:
      'Programmed an Arduino UNO transmitter/receiver pair in C++ with an 8-bit serial framing codec, LED modulation, LDR voltage-divider sampling, 3-sample noise averaging, and a browser-facing 9600-baud serial monitor.',
    highlights: [
      '8-bit serial framing codec over visible-light LED modulation',
      'LDR voltage divider receiver with 3-sample noise averaging',
      '9600-baud character reconstruction and live web visualizer',
    ],
    stack: ['Arduino (IoT)', 'C++', 'JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/cibi-k/LiFi',
    liveUrl: 'https://cibi-k.github.io/LiFi/',
    hasCaseStudy: true,
    previewLabel: 'LIFI // OPTICAL TELEMETRY',
    previewMetrics: [
      { label: 'Codec', value: '8-Bit Serial' },
      { label: 'Filtering', value: '3-Sample Avg' },
      { label: 'Baud Rate', value: '9600 bps' },
    ],
    architectureFlow: [
      { node: 'Tx Encoder', role: 'Arduino UNO + C++', detail: 'Encodes ASCII frames into 8-bit pulsed LED light modulation.' },
      { node: 'Optical Channel', role: 'LED → LDR Divider', detail: 'Converts modulated light intensity into analog voltage swings.' },
      { node: 'Rx Decoder', role: '3-Sample Avg + 9600 Baud', detail: 'Denoises samples, thresholds bits, and reconstructs payload.' },
    ],
  },
  {
    slug: 'portfolio',
    title: 'Personal Developer Portfolio',
    category: 'Full-Stack',
    badge: 'cibik.dev',
    tagline: 'Custom-domain multi-page engineering portfolio centralizing builds, research & coding.',
    summary:
      'Custom-domain engineering portfolio (cibik.dev) with SEO optimization centralizing shipped projects, research, internships, and coding profiles.',
    problem:
      'Centralizing full-stack builds, NLP research benchmarks, competitive programming records, and verified credentials into a cohesive, fast-loading architecture.',
    implementation:
      'Engineered with React, TypeScript, Tailwind CSS, React Router, and Framer Motion, featuring structured JSON-LD SEO metadata, interactive case studies, and a Ctrl+K command palette.',
    highlights: [
      'Multi-page React Router architecture with Ctrl+K quick-jump palette',
      'Structured Schema.org Person metadata and accessible navigation',
      'Deployed on Vercel at custom domain cibik.dev',
    ],
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/cibi-k/Cibi-K-Portfolio',
    liveUrl: 'https://www.cibik.dev/',
    hasCaseStudy: false,
    previewLabel: 'CIBIK.DEV // ARCHITECTURE',
    previewMetrics: [
      { label: 'Domain', value: 'cibik.dev' },
      { label: 'Stack', value: 'React + TS' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    architectureFlow: [],
  },
];

export const RESEARCH = {
  title: 'Mitigating Majority-Class Bias in Code-Mixed Tanglish Sentiment Classification',
  modelName: 'ConG-MoE v2',
  corpusSize: '20,000',
  architecturesEvaluated: 5,
  summary:
    'Evaluated 5 NLP architectures across 20,000 code-mixed Tanglish comments and co-developed ConG-MoE v2, a three-head soft-gated ensemble combining sub-word features with contrastive conjunction and emoji-conflict monitors.',
  metrics: [
    {
      label: 'Mixed-Sentiment Recall',
      before: '20.55%',
      after: '74.49%',
      beforeNum: 20.55,
      afterNum: 74.49,
      delta: '+31.0% macro-F1',
      note: 'Recall lifted over baseline across minority mixed-sentiment samples.',
    },
    {
      label: 'Mixed-to-Positive Misclassification',
      before: '75.00%',
      after: '14.04%',
      beforeNum: 75.0,
      afterNum: 14.04,
      delta: '-60.96 pp error',
      note: 'Slashed majority-class spillover into positive predictions.',
    },
  ],
  latency: '0.33 ms',
  latencyNote: 'Single-core CPU inference latency enabling GPU-free production moderation.',
  architectureHeads: [
    {
      head: 'Head 01 · Sub-word Feature Encoder',
      detail: 'Captures Romanized Tamil + English morphological tokens and slang variations.',
    },
    {
      head: 'Head 02 · Contrastive Conjunction Monitor',
      detail: 'Detects sentiment-flipping discourse markers (e.g., "but", "ana") inside code-mixed clauses.',
    },
    {
      head: 'Head 03 · Emoji-Conflict Monitor',
      detail: 'Identifies polarity clashes between lexical text and accompanying emoji signals.',
    },
  ],
  githubUrl: 'https://github.com/cibi-k/ConG-MoE',
  demoUrl: 'https://huggingface.co/spaces/pragadheesh06/ConG-MoE',
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hackp-2026',
    title: 'In-Person Final Pitch — Google Bengaluru',
    event: "HAC'KP 2026 · Kerala Police Cyberdome",
    year: '2026',
    outcome: 'Finalist',
    summary:
      'Qualified for the in-person final pitch at Google Bengaluru, presenting ACPIA, an Agentic AI digital-evidence correlation platform.',
    imageUrl: '/images/achievements/hackp-2026.jpg',
    tags: ['Google Bengaluru', 'Agentic AI', 'Cyberdome'],
  },
  {
    id: 'techraga-2026',
    title: '1st Prize Winner — FoodBridge',
    event: "TECHRAGA '26 · KPR College",
    year: '2026',
    outcome: '1st Prize',
    summary:
      '1st Prize Winner under Team CodeForIndia for building and deploying FoodBridge with real-time OSM/OSRM routing and QR handoffs.',
    imageUrl: '/images/achievements/techraga-2026.jpg',
    tags: ['1st Prize', 'Team CodeForIndia', 'Full-Stack'],
  },
  {
    id: 'nit-trichy-2026',
    title: 'Top 55 / 650+ Teams (Top 8.5%)',
    event: 'AI For ALL Ideathon · NIT Trichy',
    year: '2026',
    outcome: 'Top 8.5%',
    summary:
      'Ranked Top 55 out of 650+ teams for architecting EduPulse, a curriculum-aware RAG academic and career mentor.',
    imageUrl: '/images/achievements/nit-trichy-2026.jpg',
    tags: ['NIT Trichy', 'RAG', 'EduPulse'],
  },
  {
    id: 'sih-2026',
    title: 'Official Institutional Nominee',
    event: 'Smart India Hackathon (SIH) 2026',
    year: '2026',
    outcome: 'Nominee',
    summary:
      "Qualified as an official institutional nominee via Karpagam College of Engineering's internal hackathon screening round.",
    imageUrl: '/images/achievements/sih-2026.jpg',
    tags: ['SIH 2026', 'KCE Nominee', 'National'],
  },
];

export const COMPETITIVE_STATS = {
  codolioUrl: 'https://codolio.com/profile/cibi-k',
  totalSolved: '2,847',
  curatedDsa: '673',
  mediumSolved: '324',
  hardSolved: '81',
  maxStreak: '214-day',
  activeDays: '257',
  contests: '72',
  codechefBadge: 'CodeChef 2-Star',
  codechefRating: '1570',
};

export const LEADERSHIP: LeadershipItem[] = [
  {
    organization: 'Google',
    role: 'Google Student Ambassador (Sem 2, 2026)',
    period: 'Nov 2026 – Present',
    summary:
      'Spearheaded campus developer workshops, hands-on Google Gemini sessions, and technical outreach initiatives across KCE.',
    focus: ['Google Gemini Sessions', 'Campus Outreach', 'Developer Workshops'],
  },
  {
    organization: 'GDG on Campus, KCE',
    role: 'Core Member',
    period: 'Nov 2026 – Present',
    summary:
      'Co-organized developer workshops, peer coding sessions, and campus tech events strengthening engineering culture.',
    focus: ['Peer Coding', 'Technical Workshops', 'Community Events'],
  },
  {
    organization: 'Quantum X Club, KCE',
    role: 'Secretary',
    period: 'Sep 2026 – Present',
    summary:
      'Directed club operations, technical sessions, and cross-departmental initiatives promoting emerging technology adoption.',
    focus: ['Club Operations', 'Cross-Departmental Initiatives', 'Emerging Tech'],
  },
];

export const DARK_BANNER_PILLS = [
  { label: 'React.js', rotate: '-6deg', tone: 'amber' as const },
  { label: 'FastAPI', rotate: '4deg', tone: 'dark' as const },
  { label: 'AES-256', rotate: '-3deg', tone: 'amber' as const },
  { label: 'ConG-MoE v2', rotate: '5deg', tone: 'dark' as const },
  { label: 'PostgreSQL', rotate: '-5deg', tone: 'amber' as const },
  { label: 'AWS Cloud', rotate: '3deg', tone: 'dark' as const },
  { label: 'C++ / DSA', rotate: '-4deg', tone: 'amber' as const },
  { label: 'Google Bengaluru', rotate: '6deg', tone: 'dark' as const },
  { label: '1st Prize TECHRAGA', rotate: '-2deg', tone: 'amber' as const },
];
