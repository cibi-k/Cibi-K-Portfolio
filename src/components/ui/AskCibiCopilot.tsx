import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  FileDown,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_PROFILE } from '@/data/portfolio';
import liveStats from '@/data/liveStats.json';
import { FLAGSHIP_PROJECTS } from '@/data/projects';
import { MERGED_EXPERIENCE_TIMELINE } from '@/data/experience';
import { MULTI_IMAGE_ACHIEVEMENTS } from '@/data/achievements';
import { CERTIFICATE_GROUPS } from '@/data/certificates';
import { ACADEMICS_RECORDS } from '@/data/academics';
import { ThemeCatMascot, type CatMood } from '@/components/ui/ThemeCatMascot';
import { validateEmailClient } from '@/lib/emailValidation';

interface CopilotAnswer {
  title: string;
  body: string;
  links: { label: string; to?: string; href?: string }[];
}

const VERIFIED_PROFILE_URLS = [
  'Codolio: https://codolio.com/profile/cibi-k',
  'GitHub: https://github.com/cibi-k',
  'LeetCode: https://leetcode.com/u/CibiK319/',
  'GeeksforGeeks: https://www.geeksforgeeks.org/profile/cibik',
  'CodeChef: https://www.codechef.com/users/cibi_k',
  'Codeforces: https://codeforces.com/profile/cibik',
  'HackerRank: https://www.hackerrank.com/profile/cibik',
  'Naukri Code360: https://www.naukri.com/code360/profile/cibik',
  'AtCoder: https://atcoder.jp/users/cibi_k',
  'InterviewBit: https://www.interviewbit.com/profile/cibi-k',
  'Unstop: https://unstop.com/u/cibik23674',
  'ResearchGate: https://www.researchgate.net/profile/Cibi-K',
  'LinkedIn: https://www.linkedin.com/in/cibi-k',
  'X: https://x.com/cibikdev',
  'YouTube: https://www.youtube.com/@cibi-k_',
  'Topmate: https://topmate.io/cibik',
  'Medium: https://medium.com/@kcibiofficial',
  'Blogspot: https://cibi-k.blogspot.com',
];

const QUICK_PROMPTS = [
  'Latest Codolio & DSA stats',
  'Show hackathon wins',
  'All coding & social profiles',
  'Internships & tech stack',
  'Download Resume',
];

function buildLocalRagAnswer(query: string): CopilotAnswer {
  const q = query.toLowerCase();
  const college = ACADEMICS_RECORDS[0];

  if (
    q.includes('profile') ||
    q.includes('link') ||
    q.includes('leetcode') ||
    q.includes('github') ||
    q.includes('linkedin') ||
    q.includes('social')
  ) {
    return {
      title: 'All Verified Coding & Social Profiles',
      body: `Cibi maintains 18+ verified profiles across Codolio, GitHub, LeetCode, GeeksforGeeks, CodeChef, Codeforces, HackerRank, Naukri Code360, AtCoder, InterviewBit, Unstop, ResearchGate, LinkedIn, X, YouTube, Topmate, Medium, and Blogspot.`,
      links: [
        { label: 'Open Links Directory', to: '/links' },
        { label: 'Codolio Profile', href: 'https://codolio.com/profile/cibi-k' },
        { label: 'GitHub Profile', href: 'https://github.com/cibi-k' },
      ],
    };
  }

  if (
    q.includes('codolio') ||
    q.includes('dsa') ||
    q.includes('stat') ||
    q.includes('codechef') ||
    q.includes('problem')
  ) {
    return {
      title: `Live Coding Stats (${liveStats.codolio.totalSolved.toLocaleString()}+ Solved)`,
      body: `Synced from Codolio: ${liveStats.codolio.totalSolved.toLocaleString()} total problems solved (${liveStats.codolio.curatedDsa} curated DSA: ${liveStats.codolio.mediumSolved} Medium, ${liveStats.codolio.hardSolved} Hard), ${liveStats.codolio.maxStreak}-day max streak across ${liveStats.codolio.activeDays} active days, ${liveStats.codolio.contestsAttended} contests attended, and ${liveStats.codolio.codechefStars} (peak rating ${liveStats.codolio.codechefPeakRating}).`,
      links: [
        { label: 'Coding Profiles & Stats', to: '/links' },
        { label: '50+ Certificates Vault', to: '/certificates' },
      ],
    };
  }

  if (
    q.includes('hackathon') ||
    q.includes('win') ||
    q.includes('techraga') ||
    q.includes('hackp') ||
    q.includes('nit')
  ) {
    const wins = MULTI_IMAGE_ACHIEVEMENTS.slice(0, 3)
      .map((a) => `${a.title} (${a.outcome})`)
      .join(' • ');
    return {
      title: 'Hackathon Wins & National Qualifications',
      body: `${wins}. Also qualified as an Official Institutional Nominee for Smart India Hackathon (SIH) 2026.`,
      links: [
        { label: 'Explore Achievement Gallery', to: '/achievements' },
        { label: 'FoodBridge Case Study', to: '/projects/foodbridge' },
      ],
    };
  }

  if (
    q.includes('intern') ||
    q.includes('stack') ||
    q.includes('experience') ||
    q.includes('trustshare') ||
    q.includes('infosys')
  ) {
    const roles = MERGED_EXPERIENCE_TIMELINE.filter((e) => e.category === 'Internships')
      .map((e) => `${e.role} @ ${e.organization} (${e.period})`)
      .join('; ');
    return {
      title: 'Internships & Core Engineering Stack',
      body: `Internships: ${roles}. Core stack spans C++, Python, Java, TypeScript, React.js, FastAPI, Flask, PostgreSQL, MongoDB, Socket.IO, AES-256, and JWT/RBAC. Flagship builds include ${FLAGSHIP_PROJECTS.slice(0, 4).map((p) => p.title).join(', ')}.`,
      links: [
        { label: 'View Experience Timeline', to: '/experience' },
        { label: 'Explore All Projects', to: '/projects' },
      ],
    };
  }

  if (q.includes('resume') || q.includes('cv') || q.includes('pdf')) {
    return {
      title: 'Official Resume (PDF)',
      body: `Cibi K — ${college.program} at ${college.institution} (${college.status}, CGPA ${college.scoreValue}). Download the latest verified PDF resume directly below.`,
      links: [
        { label: 'Download Resume (PDF)', href: SITE_PROFILE.resumeUrl },
        { label: 'View Education Timeline', to: '/about' },
      ],
    };
  }

  if (q.includes('message') || q.includes('contact') || q.includes('email') || q.includes('hire')) {
    return {
      title: 'Send a Direct Message to Cibi K',
      body: `You can send an email directly to ${SITE_PROFILE.email} using the Quick Message button in the bottom-right dock or the full /contact page.`,
      links: [
        { label: 'Open Contact Page', to: '/contact' },
        { label: 'All Verified Links', to: '/links' },
      ],
    };
  }

  if (q.includes('research') || q.includes('nlp') || q.includes('tanglish') || q.includes('cong')) {
    return {
      title: 'ConG-MoE v2 — Applied NLP Research',
      body: 'Evaluated 5 NLP architectures across 20,000 code-mixed Tanglish comments and co-developed ConG-MoE v2, lifting mixed-sentiment recall from 20.55% to 74.49% (+31.0% macro-F1), slashing mixed-to-positive misclassification from 75.00% to 14.04%, at 0.33 ms single-core CPU latency.',
      links: [
        { label: 'Inspect Research Benchmarks', to: '/research' },
        {
          label: 'Hugging Face Live Demo',
          href: 'https://huggingface.co/spaces/pragadheesh06/ConG-MoE',
        },
      ],
    };
  }

  const certIssuers = CERTIFICATE_GROUPS.map((g) => g.issuer).join(', ');
  return {
    title: 'Cibi K — Portfolio AI Agent',
    body: `${college.program} at ${college.institution} (${college.status}, CGPA ${college.scoreValue}). Backed by ${liveStats.codolio.totalSolved.toLocaleString()}+ solved problems, ${liveStats.github.publicReposCount}+ public GitHub repos, and 50+ certificates across ${certIssuers}.`,
    links: [
      { label: 'Explore Projects', to: '/projects' },
      { label: '50+ Certificates', to: '/certificates' },
      { label: 'All Verified Links', to: '/links' },
      { label: 'Download Resume', href: SITE_PROFILE.resumeUrl },
    ],
  };
}

export const AskCibiCopilot: React.FC = () => {
  const [aiOpen, setAiOpen] = useState(false);
  const [quickContactOpen, setQuickContactOpen] = useState(false);
  const [catJiggling, setCatJiggling] = useState(false);
  const [catMood, setCatMood] = useState<CatMood>('idle');
  const [facingRight, setFacingRight] = useState(true);
  const [catX, setCatX] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.max(16, window.innerWidth - 340) : 24
  );
  const [catY, setCatY] = useState<number>(0);
  const [catHovered, setCatHovered] = useState(false);
  const [catBehavior, setCatBehavior] = useState<'walk' | 'sleep' | 'constant'>(() => {
    if (typeof window === 'undefined') return 'walk';
    try {
      const saved = window.localStorage.getItem('cibik_cat_mode');
      if (saved === 'sleep' || saved === 'constant' || saved === 'walk') return saved;
    } catch {
      // ignore storage errors
    }
    return 'walk';
  });
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const catContainerRef = React.useRef<HTMLDivElement>(null);

  // AI Copilot state
  const [input, setInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('Overview');
  const [aiOverride, setAiOverride] = useState<CopilotAnswer | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Quick-Contact SMTP state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactNotice, setContactNotice] = useState('');

  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const localAnswer = buildLocalRagAnswer(activeQuery);
  const displayedAnswer = aiOverride ?? localAnswer;

  useEffect(() => {
    if (!aiOpen && !quickContactOpen && !catMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAiOpen(false);
        setQuickContactOpen(false);
        setCatMenuOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        catMenuOpen &&
        catContainerRef.current &&
        !catContainerRef.current.contains(e.target as Node)
      ) {
        setCatMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [aiOpen, quickContactOpen, catMenuOpen]);

  const catXRef = React.useRef(catX);
  catXRef.current = catX;

  const getSafeBounds = () => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const dockReserve = isMobile ? 190 : 320;
    const maxX =
      typeof window !== 'undefined' ? Math.max(16, window.innerWidth - dockReserve) : 240;
    const minY = isMobile ? -38 : -105;
    return { maxX, minY };
  };

  // Click directly on the Cat: playful hop/dash (if in Walk mode) + reaction
  const handleCatDashClick = () => {
    setCatMenuOpen(false);
    const clickMoods: CatMood[] = ['purr', 'zoom', 'happy'];
    const nextMood = clickMoods[Math.floor(Math.random() * clickMoods.length)];

    if (catBehavior === 'walk') {
      const { maxX, minY } = getSafeBounds();
      const currentX = catXRef.current;
      const candidates = [
        { x: 20, y: 0 },
        { x: Math.round(maxX * 0.3), y: Math.round(minY * 0.65) },
        { x: Math.round(maxX * 0.62), y: Math.round(minY * 0.35) },
        { x: maxX, y: 0 },
      ].filter((pt) => Math.abs(pt.x - currentX) > 40);

      const target = candidates[Math.floor(Math.random() * candidates.length)] ?? { x: 24, y: 0 };
      setFacingRight(target.x >= currentX);
      setCatX(target.x);
      setCatY(target.y);
    }

    setCatJiggling(true);
    setCatMood(nextMood);

    window.setTimeout(() => setCatJiggling(false), 620);
    window.setTimeout(
      () => setCatMood(catBehavior === 'sleep' ? 'sleepy' : 'idle'),
      1400
    );
  };

  const handleSelectCatBehavior = (mode: 'walk' | 'sleep' | 'constant') => {
    setCatBehavior(mode);
    setCatMenuOpen(false);
    try {
      window.localStorage.setItem('cibik_cat_mode', mode);
    } catch {
      // ignore storage errors
    }
    if (mode === 'sleep') {
      setCatMood('sleepy');
    } else if (mode === 'constant') {
      setCatMood('idle');
    } else {
      setCatMood('strolling');
    }
  };

  // Dedicated button (or double-click on Cat) opens "Ask Cibi's AI" chat drawer
  const handleOpenAiDrawer = () => {
    setQuickContactOpen(false);
    setCatMood('happy');
    setAiOpen(true);
  };

  // Keep catX safely clamped inside viewport on resize
  useEffect(() => {
    const handleResize = () => {
      const { maxX } = getSafeBounds();
      setCatX((prev) => Math.max(16, Math.min(maxX, prev)));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Autonomous movement & mood reactions ONLY in 'walk' mode when cursor is NOT over the Cat and drawers are closed
  useEffect(() => {
    if (catBehavior === 'sleep') {
      setCatMood('sleepy');
      return;
    }
    if (catBehavior === 'constant') {
      setCatMood(catHovered ? 'curious' : 'idle');
      return;
    }
    if (shouldReduceMotion || aiOpen || quickContactOpen || catHovered || catMenuOpen) {
      return;
    }

    let step = 0;
    const moodCycle: CatMood[] = ['strolling', 'curious', 'playful', 'sleepy', 'alert', 'idle'];

    const runAutonomousTick = () => {
      const { maxX, minY } = getSafeBounds();
      if (maxX <= 36) return;

      const currentX = catXRef.current;
      const waypoints = [
        { x: 20, y: 0 },
        { x: Math.round(maxX * 0.25), y: Math.round(minY * 0.75) },
        { x: Math.round(maxX * 0.52), y: Math.round(minY * 0.3) },
        { x: Math.round(maxX * 0.78), y: Math.round(minY * 0.85) },
        { x: maxX, y: 0 },
      ];
      const candidates = waypoints.filter((w) => Math.abs(w.x - currentX) > 36);
      const nextSpot = candidates[Math.floor(Math.random() * candidates.length)] ?? waypoints[0];
      const nextMood = moodCycle[step % moodCycle.length];
      step += 1;

      if (nextMood === 'strolling' || nextMood === 'playful') {
        setFacingRight(nextSpot.x >= currentX);
        setCatX(nextSpot.x);
        setCatY(nextSpot.y);
      }
      setCatMood(nextMood);
    };

    const initialTimer = window.setTimeout(runAutonomousTick, 1100);
    const loopTimer = window.setInterval(runAutonomousTick, 2800);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(loopTimer);
    };
  }, [catBehavior, aiOpen, quickContactOpen, catHovered, catMenuOpen, shouldReduceMotion]);

  const runQuery = async (queryText: string) => {
    setActiveQuery(queryText);
    setAiOverride(null);

    const apiKey = import.meta.env.VITE_AI_API_KEY as string | undefined;
    if (!apiKey) return;

    setLoadingAi(true);
    try {
      const contextSummary = `Name: Cibi K. College: Karpagam College of Engineering, B.Tech IT 2nd Year Sem 4, CGPA 8.48/10. Solved: ${liveStats.codolio.totalSolved} problems, 214d streak, CodeChef 2-Star 1570. Internships: Excelerate Data Visualization Associate Intern (Dec 2026-Jan 2027, EDA & Looker Studio dashboards), Infosys Springboard Python Developer Intern (Oct 2026-Present, TrustShare Python/FastAPI/AES-256), Thiranex (May-Jun 2026). Leadership: Google Student Ambassador, GDGoC Captain — Relations Management, Quantum X Secretary. Wins: 1st Prize TECHRAGA '26 (FoodBridge), Google Bengaluru HAC'KP Finalist, NIT Trichy Top 55/650+, SIH 2026 Nominee. Research: ConG-MoE v2 Tanglish sentiment (74.49% mixed recall, 0.33ms CPU). Profiles: ${VERIFIED_PROFILE_URLS.join(', ')}.`;
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.0-flash-001',
          messages: [
            {
              role: 'system',
              content: `You are Cibi K's concise portfolio AI assistant. Answer strictly using these verified facts (no AWS/Credly): ${contextSummary}`,
            },
            { role: 'user', content: queryText },
          ],
          max_tokens: 180,
        }),
      });
      const json = await res.json();
      const text = json?.choices?.[0]?.message?.content;
      if (typeof text === 'string' && text.trim()) {
        const fallback = buildLocalRagAnswer(queryText);
        setAiOverride({
          title: fallback.title,
          body: text.trim(),
          links: fallback.links,
        });
      }
    } catch {
      // Fallback gracefully to local RAG
    } finally {
      setLoadingAi(false);
    }
  };

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input.trim();
    setInput('');
    runQuery(q);
  };

  const handleQuickContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;
    const emailCheck = validateEmailClient(contactForm.email);
    if (!emailCheck.valid) {
      setContactStatus('error');
      setContactNotice(emailCheck.reason);
      return;
    }
    setContactStatus('sending');
    setContactNotice('');

    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          subject: `Quick Message from ${contactForm.name}`,
          message: contactForm.message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await res.json().catch(() => ({}))
        : {};

      if (res.ok && data.ok) {
        setContactStatus('sent');
        setContactNotice('Message Sent to Cibi!');
        setContactForm({ name: '', email: '', message: '' });
      } else if (isLocalhost && (!contentType.includes('application/json') || res.status === 404)) {
        setContactStatus('error');
        setContactNotice("Local preview mode — live SMTP runs on cibik.dev or via 'vercel dev'.");
      } else {
        setContactStatus('error');
        setContactNotice(data.error || 'Unable to send right now.');
      }
    } catch {
      setContactStatus('error');
      setContactNotice(
        isLocalhost
          ? "Local preview mode — live SMTP runs on cibik.dev or via 'vercel dev'."
          : 'Unable to reach /api/contact.'
      );
    }
  };

  return (
    <>
      {/* Independent Click-to-Dash, Right-Click Menu & Autonomous Strolling Cat Companion */}
      <motion.div
        ref={catContainerRef}
        animate={shouldReduceMotion ? undefined : { x: catX, y: catY }}
        transition={{ type: 'spring', stiffness: 46, damping: 14, mass: 0.9 }}
        className="fixed bottom-3 left-0 z-40 flex items-end gap-1"
      >
        <button
          type="button"
          onClick={handleCatDashClick}
          onDoubleClick={handleOpenAiDrawer}
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setCatMenuOpen((prev) => !prev);
          }}
          onMouseEnter={() => {
            setCatHovered(true);
            if (catBehavior !== 'sleep') setCatMood('curious');
          }}
          onMouseLeave={() => {
            setCatHovered(false);
            setCatMood(catBehavior === 'sleep' ? 'sleepy' : 'idle');
          }}
          aria-label="Cibi's Interactive Cat Mascot — Left-click to play, Right-click for Sleep / Walk / Constant menu"
          title="Left-click to play • Right-click for Sleep / Walk / Constant"
          className="rounded-2xl p-1 focus-visible:outline-none cursor-pointer"
        >
          <ThemeCatMascot
            mood={catBehavior === 'sleep' ? 'sleepy' : catMood}
            facingRight={facingRight}
            jiggling={catJiggling}
            showBadge
            className="h-14 w-14 sm:h-16 sm:w-16"
          />
        </button>

        {/* Quick Mode Pill for Touch & Keyboard Users */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setCatMenuOpen((prev) => !prev);
          }}
          aria-label="Open Cat Mode Menu (Walk, Sleep, Stay)"
          aria-expanded={catMenuOpen}
          className="mb-1.5 inline-flex h-6 items-center rounded-full border border-hairline bg-surface/90 px-2 font-mono text-[10px] font-semibold text-ink-secondary backdrop-blur-md hover:border-iris hover:text-ink-primary transition-colors shadow-sm"
        >
          {catBehavior === 'sleep' ? 'Zzz' : catBehavior === 'constant' ? 'Stay' : 'Walk'}
        </button>

        {/* Custom Right-Click Liquid Glass Control Menu */}
        <AnimatePresence>
          {catMenuOpen && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 6, scale: 0.94 }}
              transition={{ duration: 0.16 }}
              onPointerDown={(e) => e.stopPropagation()}
              role="menu"
              aria-label="Cat behavior mode"
              className="absolute bottom-full left-0 mb-2 w-44 liquid-glass rounded-2xl p-1.5 shadow-studio-dark space-y-1"
            >
              <span className="block px-2.5 pt-1 pb-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                Cat Mode
              </span>
              {(
                [
                  { id: 'sleep', label: 'Sleep (Zzz)' },
                  { id: 'walk', label: 'Walk / Roam' },
                  { id: 'constant', label: 'Stay Constant' },
                ] as const
              ).map((opt) => {
                const active = catBehavior === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => handleSelectCatBehavior(opt.id)}
                    className={`w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-espresso text-marigold'
                        : 'text-ink-primary hover:bg-surface-inset'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-marigold" />}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Anchored Bottom-Right Liquid Glass Dock (Buttons Stay Fixed) */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 liquid-glass rounded-full p-1.5 shadow-studio-dark max-w-[calc(100vw-2rem)]">
        {/* Module 1: Quick-Contact SMTP Launcher */}
        <button
          type="button"
          onClick={() => {
            setAiOpen(false);
            setQuickContactOpen((prev) => !prev);
          }}
          aria-label="Open Quick-Contact SMTP Form"
          aria-expanded={quickContactOpen}
          className={`inline-flex h-11 items-center gap-2 rounded-full px-3.5 font-mono text-xs font-semibold transition-colors ${
            quickContactOpen
              ? 'bg-marigold text-espresso'
              : 'bg-surface/90 text-ink-primary border border-hairline hover:border-iris'
          }`}
        >
          <MessageSquare className="h-4 w-4 text-iris shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Quick Message</span>
        </button>

        {/* Module 2: Anchored "Ask Cibi's AI" Trigger Button */}
        <button
          type="button"
          onClick={handleOpenAiDrawer}
          aria-label="Open Ask Cibi's AI Portfolio Agent"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-iris/40 bg-espresso px-4 font-mono text-xs font-bold text-cream shadow-sm transition-transform duration-200 hover:scale-[1.03]"
        >
          <Sparkles className="h-4 w-4 text-marigold shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Ask Cibi&apos;s AI</span>
        </button>
      </div>

      {/* Quick-Contact SMTP Popover */}
      <AnimatePresence>
        {quickContactOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[370px] max-h-[80dvh] flex flex-col liquid-glass rounded-[26px] overflow-hidden shadow-studio-dark"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Message to Cibi K"
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5 shrink-0">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-iris" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-sm font-bold text-ink-primary">
                    Quick Message
                  </h2>
                  <p className="font-mono text-[10px] text-ink-secondary">
                    SMTP → kcibiofficial@gmail.com
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setQuickContactOpen(false)}
                aria-label="Close Quick Message"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto">
              {contactStatus === 'sent' ? (
                <div className="rounded-2xl border border-iris/30 bg-iris/10 p-4 text-center space-y-2.5">
                  <CheckCircle2 className="h-8 w-8 text-iris mx-auto" aria-hidden="true" />
                  <p className="font-display text-base font-bold text-ink-primary">
                    {contactNotice}
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactStatus('idle')}
                    className="rounded-full bg-espresso px-4 py-1.5 font-mono text-xs font-semibold text-marigold"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickContactSubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink-primary focus:border-iris focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Your Email"
                    aria-label="Your Email"
                    className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink-primary focus:border-iris focus:outline-none"
                  />
                  <textarea
                    required
                    rows={3}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Write a quick message..."
                    aria-label="Message"
                    className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink-primary focus:border-iris focus:outline-none resize-none"
                  />

                  {contactStatus === 'error' && contactNotice && (
                    <p className="rounded-xl border border-amber/40 bg-amber/10 px-3 py-2 font-mono text-[11px] text-ink-primary">
                      {contactNotice}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className="w-full inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-espresso px-4 font-mono text-xs font-bold text-marigold hover:bg-espresso-charcoal transition-colors disabled:opacity-60"
                  >
                    {contactStatus === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ask Cibi's AI Agent Drawer */}
      <AnimatePresence>
        {aiOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-espresso/45 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Ask Cibi's AI Portfolio Agent"
            onClick={() => setAiOpen(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[85dvh] flex flex-col liquid-glass rounded-[28px] shadow-studio-dark overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-hairline px-5 sm:px-6 py-4 shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-marigold">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-sm font-bold text-ink-primary">
                      Ask Cibi&apos;s AI Agent
                    </h2>
                    <p className="font-mono text-[10px] text-ink-secondary">
                      Grounded in Codolio stats, 18+ profiles, projects &amp; 50+ credentials
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAiOpen(false)}
                  aria-label="Close Copilot"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary hover:border-iris"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5 flex-1 overflow-y-auto">
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => runQuery(prompt)}
                      className={`rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                        activeQuery === prompt
                          ? 'border-marigold bg-espresso text-marigold'
                          : 'border-hairline bg-surface text-ink-secondary hover:border-iris hover:text-ink-primary'
                      }`}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-hairline bg-surface-inset/80 p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink-primary">
                      {displayedAnswer.title}
                    </h3>
                    {loadingAi && <Loader2 className="h-4 w-4 animate-spin text-iris" aria-hidden="true" />}
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">{displayedAnswer.body}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {displayedAnswer.links.map((lnk) =>
                      lnk.to ? (
                        <button
                          key={lnk.label}
                          type="button"
                          onClick={() => {
                            setAiOpen(false);
                            navigate(lnk.to!);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-3.5 py-1.5 font-mono text-xs font-semibold text-marigold hover:opacity-90"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <a
                          key={lnk.label}
                          href={lnk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-ink-primary hover:border-iris"
                        >
                          {lnk.href?.endsWith('.pdf') && (
                            <FileDown className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                          )}
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleAsk}
                className="flex items-center gap-2 border-t border-hairline px-5 py-3.5 bg-surface/60 shrink-0"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Codolio stats, FoodBridge, ConG-MoE v2, profiles..."
                  aria-label="Ask a question about Cibi K"
                  className="flex-1 bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/70 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit question"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-marigold text-espresso hover:bg-marigold-gold"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
