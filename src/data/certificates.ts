export type CertificateFilterCategory =
  | 'Data Structures & Algorithms'
  | 'Hackathons & Community'
  | 'Core Tech & Academic';

export interface CertificateCredential {
  id: string;
  title: string;
  category: string;
  filterGroup: CertificateFilterCategory;
  dateOrScore: string;
  detail: string;
  verifyUrl?: string;
}

export interface IssuerCertificateGroup {
  issuer: string;
  brandKey: string;
  tagline: string;
  credentials: CertificateCredential[];
}

export const CERTIFICATE_GROUPS: IssuerCertificateGroup[] = [
  {
    issuer: 'NPTEL (IIT)',
    brandKey: 'nptel',
    tagline: 'National Programme on Technology Enhanced Learning',
    credentials: [
      {
        id: 'nptel-iot',
        title: 'Introduction to Internet of Things',
        category: 'Embedded & IoT',
        filterGroup: 'Core Tech & Academic',
        dateOrScore: 'Elite',
        detail:
          'Embedded sensor interfacing, IoT communication protocols, and edge-to-cloud telemetry architectures.',
      },
      {
        id: 'nptel-cyber',
        title: 'Internet Crimes and Cyber Security',
        category: 'Application & Network Security',
        filterGroup: 'Core Tech & Academic',
        dateOrScore: 'Elite + Silver',
        detail:
          'Digital forensics, internet threat vector analysis, network security defense, and cyber-crime investigation principles.',
      },
    ],
  },
  {
    issuer: 'Spoken Tutorial — IIT Bombay',
    brandKey: 'iitb',
    tagline: 'IIT Bombay Technical Certification Program',
    credentials: [
      {
        id: 'iitb-c',
        title: 'C Programming Training',
        category: 'Systems Programming',
        filterGroup: 'Core Tech & Academic',
        dateOrScore: '100 / 100 Score',
        detail:
          'Achieved a perfect 100/100 examination score covering pointers, memory management, and structured C programming.',
      },
      {
        id: 'iitb-html',
        title: 'HTML Training',
        category: 'Web Standards',
        filterGroup: 'Core Tech & Academic',
        dateOrScore: '100 / 100 Score',
        detail:
          'Achieved a perfect 100/100 examination score in semantic HTML5 structure and accessible web markup.',
      },
    ],
  },
  {
    issuer: 'Google',
    brandKey: 'google',
    tagline: 'Campus Developer Leadership',
    credentials: [
      {
        id: 'google-gsa-2026',
        title: 'Google Student Ambassador — Official Selection & GID Credential',
        category: 'Developer Advocacy',
        filterGroup: 'Hackathons & Community',
        dateOrScore: '2026',
        detail:
          'Official selection and GID credential recognizing campus leadership, Gemini workshops, and developer outreach.',
      },
    ],
  },
  {
    issuer: 'Infosys Springboard',
    brandKey: 'infosys',
    tagline: 'Enterprise Software Engineering',
    credentials: [
      {
        id: 'infosys-vi-7',
        title: 'Virtual Internship 7.0 — Python Developer Intern Selection',
        category: 'Python & Security Engineering',
        filterGroup: 'Core Tech & Academic',
        dateOrScore: '2026',
        detail:
          'Selected as Python Developer Intern for Virtual Internship 7.0 building FastAPI REST APIs, PostgreSQL/MongoDB, AES-256 encryption, and JWT/OAuth2 RBAC workflows.',
      },
    ],
  },
  {
    issuer: 'CodeChef & HackerRank',
    brandKey: 'codechef',
    tagline: 'Competitive Programming & Algorithms',
    credentials: [
      {
        id: 'codechef-dsa',
        title: 'Data Structures & Algorithms (DSA) Certification',
        category: 'Algorithms',
        filterGroup: 'Data Structures & Algorithms',
        dateOrScore: 'CodeChef Verified',
        detail:
          'Certified algorithmic problem solving across graphs, trees, dynamic programming, and complexity optimization.',
        verifyUrl: 'https://www.codechef.com/users/cibi_k',
      },
      {
        id: 'hackerrank-ps',
        title: 'Problem Solving Verified Certificate',
        category: 'Problem Solving',
        filterGroup: 'Data Structures & Algorithms',
        dateOrScore: 'HackerRank Verified',
        detail:
          'Timed algorithmic assessment covering data structures, greedy strategies, and recursion.',
        verifyUrl: 'https://www.hackerrank.com/',
      },
    ],
  },
  {
    issuer: 'Unstop & Internshala',
    brandKey: 'unstop',
    tagline: 'Campus Leadership & Outreach',
    credentials: [
      {
        id: 'unstop-champion',
        title: 'Unstop Campus Champion Certificate',
        category: 'Campus Leadership',
        filterGroup: 'Hackathons & Community',
        dateOrScore: 'Aug 2026 – Oct 2026',
        detail:
          'Recognized for driving student participation across national hackathons, competitions, and workshops at KCE.',
      },
      {
        id: 'internshala-isp',
        title: 'Internshala Student Partner (ISP) Certificate',
        category: 'Student Outreach',
        filterGroup: 'Hackathons & Community',
        dateOrScore: 'Aug 2026',
        detail:
          'Recognized for leading career readiness awareness and technical upskilling outreach at Karpagam College of Engineering.',
      },
    ],
  },
];
