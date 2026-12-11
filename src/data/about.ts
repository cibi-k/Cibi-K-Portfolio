export interface AboutStoryBlock {
  id: string;
  heading: string;
  body: string;
}

export interface CodingProfileLink {
  id: string;
  name: string;
  handle: string;
  metric: string;
  url: string;
  platformKey: string;
}

export const ABOUT_STORY_BLOCKS: AboutStoryBlock[] = [
  {
    id: 'first-principles-engineering',
    heading: 'Engineering Resilient Systems from First Principles',
    body: 'I am driven by the discipline of turning complex engineering problems into dependable, production-grade software. From orchestrating real-time surplus food pickups via OpenStreetMap/OSRM routing and Socket.IO in FoodBridge (1st Prize, TECHRAGA ’26) to architecting zero-exposure server-side AES-256 encrypted file-sharing workflows with FastAPI, PostgreSQL, and RBAC during my Infosys Springboard Python Developer Internship—and building Looker Studio analytics dashboards as a Data Visualization Associate Intern at Excelerate—I care deeply about clean architecture, security, and measurable real-world impact.',
  },
  {
    id: 'nlp-algorithms-leadership',
    heading: 'Applied NLP Research, Algorithmic Rigor & Community Leadership',
    body: 'In applied AI, I evaluated 5 NLP architectures across 20,000 code-mixed Tanglish comments and co-developed ConG-MoE v2—lifting mixed-sentiment recall from 20.55% to 74.49% while maintaining 0.33 ms single-core CPU latency for GPU-free moderation. This systems mindset is backed by 2,847+ algorithmic problems solved (214-day max streak; CodeChef 2-Star, peak 1570) and active campus leadership as a Google Student Ambassador, GDGoC Captain — Relations Management, and Quantum X Club Secretary.',
  },
];

export const CODING_PROFILES_HUB: CodingProfileLink[] = [
  {
    id: 'codolio',
    name: 'Codolio',
    handle: '@cibi-k',
    metric: '2,847 Problems · 673 Curated DSA · 214d Streak',
    url: 'https://codolio.com/profile/cibi-k',
    platformKey: 'codolio',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'CibiK319',
    metric: 'Algorithmic DSA & Contest Practice',
    url: 'https://leetcode.com/u/CibiK319/',
    platformKey: 'leetcode',
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: 'cibik',
    metric: 'Competitive Programming Rounds',
    url: 'https://codeforces.com/profile/cibik',
    platformKey: 'codeforces',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    handle: 'cibi_k',
    metric: '2-Star · Peak Rating 1570',
    url: 'https://www.codechef.com/users/cibi_k',
    platformKey: 'codechef',
  },
  {
    id: 'geeksforgeeks',
    name: 'GeeksforGeeks',
    handle: 'cibi-k',
    metric: 'DSA & Core CS Problem Solving',
    url: 'https://www.geeksforgeeks.org/',
    platformKey: 'geeksforgeeks',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'cibi-k',
    metric: 'Open-Source & Full-Stack Repositories',
    url: 'https://github.com/cibi-k',
    platformKey: 'github',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/cibi-k',
    metric: 'Professional Network & Experience',
    url: 'https://linkedin.com/in/cibi-k',
    platformKey: 'linkedin',
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    handle: 'Problem Solving Verified',
    metric: 'Problem Solving Certificate',
    url: 'https://www.hackerrank.com/',
    platformKey: 'hackerrank',
  },
];
