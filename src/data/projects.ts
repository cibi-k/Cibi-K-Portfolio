export interface ProjectArchitectureStep {
  node: string;
  role: string;
  detail: string;
}

export type ProjectCategory = 'Full-Stack' | 'Security & Cloud' | 'Hardware / IoT';

export interface FlagshipProject {
  slug: string;
  title: string;
  category: ProjectCategory;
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

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  homepage?: string | null;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: 'foodbridge',
    title: 'FoodBridge',
    category: 'Full-Stack',
    badge: "1st Prize · TECHRAGA '26",
    tagline: 'Surplus food redistribution platform connecting donors with verified NGOs in real time.',
    summary:
      "Surplus food redistribution platform connecting donors with verified NGOs using OpenStreetMap/OSRM routing, Socket.IO chat, freshness scoring, and single-use QR pickup certificates. Won 1st Prize at TECHRAGA '26 (KPR College) under Team CodeForIndia; deployed on Vercel & Render.",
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
    slug: 'stocksense',
    title: 'StockSense',
    category: 'Full-Stack',
    badge: 'Odoo x GCET 2026',
    tagline: 'Centralized Inventory Management System built for Odoo x GCET Hyderabad Hackathon 2026.',
    summary:
      'Centralized Inventory Management System built for Odoo x GCET Hyderabad Hackathon 2026 with structured stock workflows, SKU tracking, and responsive client-side state.',
    problem:
      'Multi-warehouse stock updates often suffer from fragmented SKU visibility and slow manual reconciliation.',
    implementation:
      'Built a clean JavaScript inventory management interface streamlining stock movement, threshold alerts, and order tracking.',
    highlights: [
      'Built for Odoo x GCET Hyderabad Hackathon 2026',
      'Centralized SKU tracking and stock movement workflows',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/cibi-k/StockSense',
    liveUrl: 'https://stocksense-odoo.vercel.app/',
    hasCaseStudy: false,
    previewLabel: 'STOCKSENSE // INVENTORY',
    previewMetrics: [
      { label: 'Event', value: 'Odoo x GCET' },
      { label: 'Domain', value: 'Inventory' },
      { label: 'Stack', value: 'JavaScript' },
    ],
    architectureFlow: [],
  },
  {
    slug: 'festraa',
    title: 'Festraa',
    category: 'Full-Stack',
    badge: 'Event Platform',
    tagline: 'Responsive event booking platform with authentication and booking management.',
    summary:
      'Responsive event booking platform with user authentication, event discovery, and booking management workflows.',
    problem:
      'Campus and community event attendees need a fast, mobile-friendly interface to browse schedules and manage reservations.',
    implementation:
      'Engineered with semantic HTML5, CSS3, and modular JavaScript handling authentication state and booking lifecycle actions.',
    highlights: [
      'Responsive mobile-first event discovery and booking interface',
      'Client-side authentication and reservation management flows',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/cibi-k/Festraa',
    liveUrl: 'https://cibi-k.github.io/Festraa/',
    hasCaseStudy: false,
    previewLabel: 'FESTRAA // BOOKINGS',
    previewMetrics: [
      { label: 'Auth', value: 'User Flows' },
      { label: 'UI', value: 'Responsive' },
      { label: 'Stack', value: 'JS / HTML / CSS' },
    ],
    architectureFlow: [],
  },
  {
    slug: 'portfolio',
    title: 'Personal Developer Portfolio',
    category: 'Full-Stack',
    badge: 'cibik.dev',
    tagline: 'Custom-domain multi-page engineering portfolio centralizing builds, research & coding.',
    summary:
      'Custom-domain engineering portfolio (cibik.dev) centralizing shipped projects, research, internships, and coding profiles.',
    problem:
      'Centralizing full-stack builds, NLP research benchmarks, competitive programming records, and verified credentials into a cohesive, fast-loading architecture.',
    implementation:
      'Engineered with React, TypeScript, Tailwind CSS, React Router, and Framer Motion, featuring dual light/dark themes, interactive case studies, and an AI Copilot.',
    highlights: [
      'Multi-page React Router architecture with Ctrl+K spotlight & AI Copilot',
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

export const FALLBACK_GITHUB_REPOS: GitHubRepoItem[] = [
  {
    id: 1,
    name: 'TrustShare-Secure-File-Sharing-System',
    description: 'Zero-exposure server-side AES-256 encrypted file-sharing system with FastAPI, PostgreSQL, and AWS S3.',
    language: 'Python',
    stargazers_count: 2,
    forks_count: 0,
    updated_at: '2026-11-30T10:00:00Z',
    html_url: 'https://github.com/cibi-k/TrustShare-Secure-File-Sharing-System',
    homepage: null,
  },
  {
    id: 2,
    name: 'FoodBridge',
    description: "Surplus food redistribution platform with OSM/OSRM routing, Socket.IO chat & QR pickup certificates (1st Prize TECHRAGA '26).",
    language: 'TypeScript',
    stargazers_count: 3,
    forks_count: 1,
    updated_at: '2026-10-15T10:00:00Z',
    html_url: 'https://github.com/cibi-k/FoodBridge',
    homepage: 'https://food-bridge-sage.vercel.app',
  },
  {
    id: 3,
    name: 'ConG-MoE',
    description: 'Mitigating Majority-Class Bias in Code-Mixed Tanglish Sentiment Classification — 74.49% mixed recall at 0.33 ms CPU latency.',
    language: 'Python',
    stargazers_count: 2,
    forks_count: 0,
    updated_at: '2026-11-12T10:00:00Z',
    html_url: 'https://github.com/cibi-k/ConG-MoE',
    homepage: 'https://huggingface.co/spaces/pragadheesh06/ConG-MoE',
  },
  {
    id: 4,
    name: 'LiFi',
    description: 'Optical wireless data transmission prototype using Arduino UNO, LED light modulation, and 9600-baud reconstruction.',
    language: 'C++',
    stargazers_count: 2,
    forks_count: 0,
    updated_at: '2026-09-20T10:00:00Z',
    html_url: 'https://github.com/cibi-k/LiFi',
    homepage: 'https://cibi-k.github.io/LiFi/',
  },
  {
    id: 5,
    name: 'StockSense',
    description: 'Centralized Inventory Management System built for Odoo x GCET Hyderabad Hackathon 2026.',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-09-26T10:00:00Z',
    html_url: 'https://github.com/cibi-k/StockSense',
    homepage: null,
  },
  {
    id: 6,
    name: 'Festraa',
    description: 'Responsive event booking platform with authentication & booking management.',
    language: 'HTML',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-08-18T10:00:00Z',
    html_url: 'https://github.com/cibi-k/Festraa',
    homepage: null,
  },
  {
    id: 7,
    name: 'EduGenie',
    description: 'AI-powered academic mentoring and RAG learning workspace.',
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-09-30T10:00:00Z',
    html_url: 'https://github.com/cibi-k/EduGenie',
    homepage: null,
  },
  {
    id: 8,
    name: 'cosmos',
    description: 'Experimental engineering and algorithmic utilities.',
    language: 'Python',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-08-05T10:00:00Z',
    html_url: 'https://github.com/cibi-k/cosmos',
    homepage: null,
  },
  {
    id: 9,
    name: 'Cibi-K-Portfolio',
    description: 'Personal developer portfolio (cibik.dev) built with React, TypeScript, Tailwind CSS, and Framer Motion.',
    language: 'TypeScript',
    stargazers_count: 2,
    forks_count: 0,
    updated_at: '2026-12-03T10:00:00Z',
    html_url: 'https://github.com/cibi-k/Cibi-K-Portfolio',
    homepage: 'https://www.cibik.dev/',
  },
  {
    id: 10,
    name: 'odoo-kahe-hackathon-2026',
    description: 'Hackathon prototype engineered for Odoo KAHE 2026.',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-07-14T10:00:00Z',
    html_url: 'https://github.com/cibi-k/odoo-kahe-hackathon-2026',
    homepage: null,
  },
];
