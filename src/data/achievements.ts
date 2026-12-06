export interface AchievementMedia {
  src: string;
  caption: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  brandKey: string;
  year: string;
  outcome: string;
  summary: string;
  images: AchievementMedia[];
  tags: string[];
  linkUrl?: string;
  linkLabel?: string;
}

const rawAchievementGlob = import.meta.glob(
  '/public/images/achievements/*.{png,jpg,jpeg,webp}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

const DISCOVERED_FILES = Object.entries(rawAchievementGlob)
  .map(([rawPath, resolved]) => {
    const filename = rawPath.split('/').pop() ?? rawPath;
    const url =
      typeof resolved === 'string'
        ? resolved.replace(/^\/public/, '')
        : rawPath.replace(/^\/public/, '');
    return { filename, lower: filename.toLowerCase(), url };
  })
  .sort((a, b) => a.lower.localeCompare(b.lower, undefined, { numeric: true }));

function matchImages(keywords: string[], fallback: AchievementMedia[]): AchievementMedia[] {
  const matched = DISCOVERED_FILES.filter((f) =>
    keywords.some((kw) => f.lower.includes(kw.toLowerCase()))
  );
  if (matched.length === 0) return fallback;
  return matched.map((f, idx) => ({
    src: f.url,
    caption: `${f.filename.replace(/\.[^.]+$/, '')} (${idx + 1}/${matched.length})`,
  }));
}

export const MULTI_IMAGE_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'techraga-2026',
    title: "1st Prize — TECHRAGA '26 (FoodBridge)",
    event: "TECHRAGA '26 · KPR College",
    brandKey: 'techraga',
    year: '2026',
    outcome: '1st Prize',
    summary:
      "1st Prize Winner under Team CodeForIndia for engineering and deploying FoodBridge with real-time OSM/OSRM routing, Socket.IO chat, and single-use QR pickup certificates.",
    images: matchImages(['tech raga', 'techraga'], [
      { src: '/images/achievements/tech raga img 1.jpeg', caption: "TECHRAGA '26 Award Presentation" },
    ]),
    tags: ['1st Prize', 'Team CodeForIndia', 'FoodBridge'],
  },
  {
    id: 'hackp-2026',
    title: "National Final Pitch at Google Bengaluru — HAC'KP 2026",
    event: "HAC'KP 2026 · Kerala Police Cyberdome",
    brandKey: 'google',
    year: '2026',
    outcome: 'Finalist',
    summary:
      'Qualified for the in-person final pitch at Google Bengaluru, presenting ACPIA, an Agentic AI digital-evidence correlation platform.',
    images: matchImages(['hackp'], [
      { src: '/images/achievements/hackp img 1.jpg', caption: "Google Bengaluru Final Pitch — HAC'KP 2026" },
    ]),
    tags: ['Google Bengaluru', 'Agentic AI', 'ACPIA'],
  },
  {
    id: 'nit-trichy-2026',
    title: 'Top 55 / 650+ Teams — NIT Trichy AI For ALL (EduPulse)',
    event: 'AI For ALL Ideathon · NIT Trichy',
    brandKey: 'nit-trichy',
    year: '2026',
    outcome: 'Top 8.5%',
    summary:
      'Ranked Top 55 out of 650+ teams for architecting EduPulse, a curriculum-aware RAG academic and career mentor.',
    images: matchImages(['nit'], [
      { src: '/images/achievements/nit img 1.jpg', caption: 'AI For ALL Ideathon — NIT Trichy' },
    ]),
    tags: ['NIT Trichy', 'RAG', 'EduPulse'],
  },
  {
    id: 'google-gsa-2026',
    title: 'Google Student Ambassador (2026)',
    event: 'Google · Campus Ambassador Program',
    brandKey: 'google',
    year: '2026',
    outcome: 'Selected',
    summary:
      'Selected as Official Google Student Ambassador (Sem 2, 2026), spearheading campus developer workshops and hands-on Google Gemini sessions.',
    images: matchImages(['ambasdor', 'ambassador', 'gsa'], [
      { src: '/images/achievements/Google ambasdor img 1.jpeg', caption: 'Google Student Ambassador Credential' },
    ]),
    tags: ['Google', 'Student Ambassador', 'Gemini'],
  },
  {
    id: 'gdg-campus-kce',
    title: 'Captain — Relations Management, GDGoC — KCE',
    event: 'GDG On Campus · Karpagam College of Engineering',
    brandKey: 'gdg',
    year: '2026',
    outcome: 'Captain — Relations Management',
    summary:
      'Appointed Captain — Relations Management at GDG On Campus KCE, driving external developer partnerships, speaker/community relations, campus collaborations, and technical outreach.',
    images: matchImages(['gdgoc', 'gdg'], [
      { src: '/images/achievements/GDGoC Core Member.png', caption: 'GDG On Campus Captain — Relations Management Selection' },
    ]),
    tags: ['GDG On Campus', 'Relations Management', 'Community'],
  },
  {
    id: 'quantum-x-secretary',
    title: 'Secretary — Quantum X Club, KCE',
    event: 'Quantum X Club · Karpagam College of Engineering',
    brandKey: 'quantum-x',
    year: '2026',
    outcome: 'Secretary',
    summary:
      'Directing technical club operations, coding contests, and cross-departmental peer mentorship initiatives at KCE.',
    images: matchImages(['quantum x'], [
      { src: '/images/achievements/quantum x - secretry.jpg', caption: 'Quantum X Club Secretary Appointment' },
    ]),
    tags: ['Quantum X', 'KCE', 'Leadership'],
  },
  {
    id: 'infosys-springboard-2026',
    title: 'Infosys Springboard Virtual Internship 7.0',
    event: 'Infosys Springboard · Python Developer Intern',
    brandKey: 'infosys',
    year: '2026',
    outcome: 'Python Developer Intern',
    summary:
      'Selected as Python Developer Intern for Virtual Internship 7.0, architecting TrustShare with Python, FastAPI REST APIs, PostgreSQL/MongoDB, AES-256 encryption, and JWT/OAuth2 RBAC.',
    images: matchImages(['infosys', 'sprinboard'], [
      { src: '/images/achievements/infosys sprinboard  img1.jpeg', caption: 'Infosys Springboard Virtual Internship 7.0' },
    ]),
    tags: ['Infosys', 'Python', 'FastAPI'],
  },
  {
    id: 'thiranex-2026',
    title: 'Full Stack Developer Intern — Thiranex',
    event: 'Thiranex · Full-Stack Engineering',
    brandKey: 'thiranex',
    year: '2026',
    outcome: 'Completed',
    summary:
      'Completed Full Stack Developer Internship building responsive web interfaces with HTML, CSS, JavaScript, and SQL.',
    images: matchImages(['thinex', 'thiranex'], [
      { src: '/images/achievements/thinex img 1.jpeg', caption: 'Thiranex Full Stack Internship' },
    ]),
    tags: ['Thiranex', 'Full-Stack', 'SQL'],
  },
  {
    id: 'is-a-dev-register',
    title: 'Open-Source Contributor — is-a-dev/register',
    event: 'GitHub · is-a-dev/register',
    brandKey: 'github',
    year: '2026',
    outcome: 'Merged PR',
    summary:
      'Contributed and merged verified domain registration pull request upstream in is-a-dev/register (cibik.dev).',
    images: matchImages(['is-a-dev'], [
      { src: '/images/achievements/is-a-dev-accepted-mail.png', caption: 'is-a-dev/register Accepted Pull Request' },
    ]),
    tags: ['Open Source', 'is-a-dev', 'GitHub'],
    linkUrl: 'https://github.com/cibi-k/register',
    linkLabel: 'View Fork / PR',
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon (SIH) 2026 Institutional Nominee',
    event: 'Smart India Hackathon · KCE Screening',
    brandKey: 'sih',
    year: '2026',
    outcome: 'Nominee',
    summary:
      "Qualified as an official institutional nominee via Karpagam College of Engineering's internal hackathon screening round.",
    images: matchImages(['sih'], [
      { src: '/images/achievements/sih-2026.jpg', caption: 'Smart India Hackathon 2026 Institutional Nomination' },
    ]),
    tags: ['SIH 2026', 'KCE Nominee', 'National'],
  },
];
