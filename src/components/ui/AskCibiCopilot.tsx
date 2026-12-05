import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FileDown, Loader2, Send, Sparkles, X } from 'lucide-react';
import { SITE_PROFILE } from '@/data/portfolio';
import liveStats from '@/data/liveStats.json';
import { FLAGSHIP_PROJECTS } from '@/data/projects';
import { MERGED_EXPERIENCE_TIMELINE } from '@/data/experience';
import { MULTI_IMAGE_ACHIEVEMENTS } from '@/data/achievements';
import { CERTIFICATE_GROUPS } from '@/data/certificates';
import { ACADEMICS_RECORDS } from '@/data/academics';

interface CopilotAnswer {
  title: string;
  body: string;
  links: { label: string; to?: string; href?: string }[];
}

const QUICK_PROMPTS = [
  'Latest Codolio & DSA stats',
  'Show hackathon wins',
  'Internships & tech stack',
  'Download Resume',
  'Send a message to Cibi',
];

function buildLocalRagAnswer(query: string): CopilotAnswer {
  const q = query.toLowerCase();
  const college = ACADEMICS_RECORDS[0];

  if (q.includes('codolio') || q.includes('dsa') || q.includes('stat') || q.includes('codechef') || q.includes('problem')) {
    return {
      title: `Live Coding Stats (${liveStats.codolio.totalSolved.toLocaleString()}+ Solved)`,
      body: `Synced from Codolio: ${liveStats.codolio.totalSolved.toLocaleString()} total problems solved (${liveStats.codolio.curatedDsa} curated DSA: ${liveStats.codolio.mediumSolved} Medium, ${liveStats.codolio.hardSolved} Hard), ${liveStats.codolio.maxStreak}-day max streak across ${liveStats.codolio.activeDays} active days, ${liveStats.codolio.contestsAttended} contests attended, and ${liveStats.codolio.codechefStars} (peak rating ${liveStats.codolio.codechefPeakRating}).`,
      links: [
        { label: 'View Achievements & Stats', to: '/achievements' },
        { label: '50+ Certificates Vault', to: '/certificates' },
      ],
    };
  }

  if (q.includes('hackathon') || q.includes('win') || q.includes('techraga') || q.includes('hackp') || q.includes('nit')) {
    const wins = MULTI_IMAGE_ACHIEVEMENTS.slice(0, 3)
      .map((a) => `${a.title} (${a.outcome})`)
      .join(' • ');
    return {
      title: 'Hackathon Wins & National Qualifications',
      body: `${wins}. Also qualified as an Official Institutional Nominee for Smart India Hackathon (SIH) 2026.`,
      links: [
        { label: 'Explore Multi-Image Gallery', to: '/achievements' },
        { label: 'FoodBridge Case Study', to: '/projects/foodbridge' },
      ],
    };
  }

  if (q.includes('intern') || q.includes('stack') || q.includes('experience') || q.includes('trustshare') || q.includes('infosys')) {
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
        { label: 'View Academics & Bio', to: '/about' },
      ],
    };
  }

  if (q.includes('message') || q.includes('contact') || q.includes('email') || q.includes('hire')) {
    return {
      title: 'Send a Direct Message to Cibi K',
      body: `You can send an email directly to ${SITE_PROFILE.email} via the /contact form (powered by Nodemailer serverless delivery) or connect on LinkedIn and GitHub.`,
      links: [
        { label: 'Open Contact Form', to: '/contact' },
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
        { label: 'Hugging Face Live Demo', href: 'https://huggingface.co/spaces/pragadheesh06/ConG-MoE' },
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
      { label: 'Contact Cibi K', to: '/contact' },
      { label: 'Download Resume', href: SITE_PROFILE.resumeUrl },
    ],
  };
}

export const AskCibiCopilot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('Overview');
  const [aiOverride, setAiOverride] = useState<CopilotAnswer | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const localAnswer = buildLocalRagAnswer(activeQuery);
  const displayedAnswer = aiOverride ?? localAnswer;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const runQuery = async (queryText: string) => {
    setActiveQuery(queryText);
    setAiOverride(null);

    const apiKey = import.meta.env.VITE_AI_API_KEY as string | undefined;
    if (!apiKey) return;

    setLoadingAi(true);
    try {
      const contextSummary = `Name: Cibi K. College: Karpagam College of Engineering, B.Tech IT 2nd Year Sem 4, CGPA 8.48/10. Solved: ${liveStats.codolio.totalSolved} problems, 214d streak, CodeChef 2-Star 1570. Internships: Infosys Springboard (Oct 2026-Present, TrustShare FastAPI/AES-256), Thiranex (May-Jun 2026). Leadership: Google Student Ambassador, GDG On Campus Core Member, Quantum X Secretary. Wins: 1st Prize TECHRAGA '26 (FoodBridge), Google Bengaluru HAC'KP Finalist, NIT Trichy Top 55/650+, SIH 2026 Nominee. Research: ConG-MoE v2 Tanglish sentiment (74.49% mixed recall, 0.33ms CPU).`;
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

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Ask Cibi's AI Portfolio Agent"
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-marigold/60 bg-espresso px-5 py-2.5 font-mono text-xs font-bold text-cream shadow-studio-dark transition-transform duration-200 hover:scale-105"
      >
        <Sparkles className="h-4 w-4 text-marigold" aria-hidden="true" />
        <span>Ask Cibi&apos;s AI ✦</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-espresso/45 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Ask Cibi's AI Portfolio Agent"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[85dvh] flex flex-col ios-glass rounded-[28px] border border-hairline shadow-studio-dark overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-hairline px-5 sm:px-6 py-4 shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-espresso text-marigold">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-sm font-bold text-ink-primary">
                      Ask Cibi&apos;s AI Agent
                    </h2>
                    <p className="font-mono text-[10px] text-ink-secondary">
                      Grounded in liveStats.json, projects, research &amp; 50+ credentials
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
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

                <div className="chamfer-inset p-5 space-y-3">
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
                            setOpen(false);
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
                className="flex items-center gap-2 border-t border-hairline px-5 py-3.5 bg-surface/60"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Codolio stats, FoodBridge, ConG-MoE v2, internships..."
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
