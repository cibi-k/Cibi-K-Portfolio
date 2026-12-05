import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { BrandLogo } from '@/components/BrandLogo';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { SITE_PROFILE } from '@/data/portfolio';

interface DirectoryLink {
  label: string;
  sublabel: string;
  url?: string;
  copyValue: string;
  brand: string;
  isStatic?: boolean;
}

const LINK_CATEGORIES: { title: string; subtitle: string; items: DirectoryLink[] }[] = [
  {
    title: 'Direct & Career',
    subtitle: 'Official resume, portfolio, and direct communication channels',
    items: [
      { label: 'Official Resume (PDF)', sublabel: '/resume.pdf', url: SITE_PROFILE.resumeUrl, copyValue: '/resume.pdf', brand: 'resume' },
      { label: 'Portfolio Website', sublabel: 'www.cibik.dev', url: 'https://www.cibik.dev/', copyValue: 'https://www.cibik.dev/', brand: 'portfolio' },
      { label: 'LinkedIn', sublabel: 'linkedin.com/in/cibi-k', url: 'https://linkedin.com/in/cibi-k', copyValue: 'https://linkedin.com/in/cibi-k', brand: 'linkedin' },
      { label: 'GitHub', sublabel: 'github.com/cibi-k', url: 'https://github.com/cibi-k', copyValue: 'https://github.com/cibi-k', brand: 'github' },
      { label: 'Email', sublabel: 'kcibiofficial@gmail.com', url: 'mailto:kcibiofficial@gmail.com', copyValue: 'kcibiofficial@gmail.com', brand: 'email' },
      { label: 'Phone', sublabel: '+91 74183 58758', url: 'tel:+917418358758', copyValue: '+91 74183 58758', brand: 'phone' },
      { label: 'Location', sublabel: 'Coimbatore, Tamil Nadu', copyValue: 'Coimbatore, Tamil Nadu, India', brand: 'location', isStatic: true },
    ],
  },
  {
    title: 'Coding & Competitive Profiles',
    subtitle: '2,847+ algorithmic problems solved across global platforms',
    items: [
      { label: 'Codolio', sublabel: 'codolio.com/profile/cibi-k', url: 'https://codolio.com/profile/cibi-k', copyValue: 'https://codolio.com/profile/cibi-k', brand: 'codolio' },
      { label: 'LeetCode', sublabel: 'leetcode.com/u/CibiK319', url: 'https://leetcode.com/u/CibiK319/', copyValue: 'https://leetcode.com/u/CibiK319/', brand: 'leetcode' },
      { label: 'GeeksforGeeks', sublabel: 'Algorithmic & Core CS Practice', url: 'https://www.geeksforgeeks.org/', copyValue: 'https://www.geeksforgeeks.org/', brand: 'geeksforgeeks' },
      { label: 'CodeChef', sublabel: '2-Star · Peak Rating 1570', url: 'https://www.codechef.com/users/cibi_k', copyValue: 'https://www.codechef.com/users/cibi_k', brand: 'codechef' },
      { label: 'Codeforces', sublabel: 'codeforces.com/profile/cibik', url: 'https://codeforces.com/profile/cibik', copyValue: 'https://codeforces.com/profile/cibik', brand: 'codeforces' },
      { label: 'HackerRank', sublabel: 'Problem Solving Verified', url: 'https://www.hackerrank.com/', copyValue: 'https://www.hackerrank.com/', brand: 'hackerrank' },
    ],
  },
  {
    title: 'Developer Communities & Credentials',
    subtitle: 'Campus leadership, IIT programs, and AI research platforms',
    items: [
      { label: 'Google Student Ambassador / GDG', sublabel: 'Google Developer Ecosystem', url: 'https://developers.google.com/', copyValue: 'https://developers.google.com/', brand: 'google' },
      { label: 'NPTEL (IIT)', sublabel: 'IoT (Elite) & Cyber Security (Elite+Silver)', url: 'https://nptel.ac.in/', copyValue: 'https://nptel.ac.in/', brand: 'nptel' },
      { label: 'IIT Bombay Spoken Tutorial', sublabel: 'C & HTML (100/100 Score)', url: 'https://spoken-tutorial.org/', copyValue: 'https://spoken-tutorial.org/', brand: 'iitb' },
      { label: 'Unstop', sublabel: 'Unstop Campus Champion', url: 'https://unstop.com/', copyValue: 'https://unstop.com/', brand: 'unstop' },
      { label: 'Internshala', sublabel: 'Internshala Student Partner', url: 'https://internshala.com/', copyValue: 'https://internshala.com/', brand: 'internshala' },
      { label: 'Hugging Face (ConG-MoE v2)', sublabel: 'Live Tanglish Sentiment Space', url: 'https://huggingface.co/spaces/pragadheesh06/ConG-MoE', copyValue: 'https://huggingface.co/spaces/pragadheesh06/ConG-MoE', brand: 'hugging face' },
    ],
  },
  {
    title: 'Live Deployments & Source Repositories',
    subtitle: 'Shipped full-stack apps, encrypted backends, and research codebases',
    items: [
      { label: 'FoodBridge (Live Demo)', sublabel: 'food-bridge-sage.vercel.app', url: 'https://food-bridge-sage.vercel.app', copyValue: 'https://food-bridge-sage.vercel.app', brand: 'vercel' },
      { label: 'FoodBridge (GitHub)', sublabel: 'github.com/cibi-k/FoodBridge', url: 'https://github.com/cibi-k/FoodBridge', copyValue: 'https://github.com/cibi-k/FoodBridge', brand: 'github' },
      { label: 'StockSense (Live Demo)', sublabel: 'stocksense-odoo.vercel.app', url: 'https://stocksense-odoo.vercel.app/', copyValue: 'https://stocksense-odoo.vercel.app/', brand: 'vercel' },
      { label: 'StockSense (GitHub)', sublabel: 'github.com/cibi-k/StockSense', url: 'https://github.com/cibi-k/StockSense', copyValue: 'https://github.com/cibi-k/StockSense', brand: 'github' },
      { label: 'Festraa (Live Demo)', sublabel: 'cibi-k.github.io/Festraa', url: 'https://cibi-k.github.io/Festraa/', copyValue: 'https://cibi-k.github.io/Festraa/', brand: 'html5' },
      { label: 'Festraa (GitHub)', sublabel: 'github.com/cibi-k/Festraa', url: 'https://github.com/cibi-k/Festraa', copyValue: 'https://github.com/cibi-k/Festraa', brand: 'github' },
      { label: 'LiFi System (Live Demo)', sublabel: 'cibi-k.github.io/LiFi', url: 'https://cibi-k.github.io/LiFi/', copyValue: 'https://cibi-k.github.io/LiFi/', brand: 'arduino' },
      { label: 'LiFi System (GitHub)', sublabel: 'github.com/cibi-k/LiFi', url: 'https://github.com/cibi-k/LiFi', copyValue: 'https://github.com/cibi-k/LiFi', brand: 'github' },
      { label: 'ConG-MoE v2 (GitHub)', sublabel: 'github.com/cibi-k/ConG-MoE', url: 'https://github.com/cibi-k/ConG-MoE', copyValue: 'https://github.com/cibi-k/ConG-MoE', brand: 'hugging face' },
      { label: 'TrustShare (GitHub)', sublabel: 'AES-256 Encrypted File Vault', url: 'https://github.com/cibi-k/TrustShare-Secure-File-Sharing-System', copyValue: 'https://github.com/cibi-k/TrustShare-Secure-File-Sharing-System', brand: 'fastapi' },
      { label: 'Portfolio (GitHub)', sublabel: 'github.com/cibi-k/Cibi-K-Portfolio', url: 'https://github.com/cibi-k/Cibi-K-Portfolio', copyValue: 'https://github.com/cibi-k/Cibi-K-Portfolio', brand: 'react' },
    ],
  },
];

export const LinksPage: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = async (val: string, key: string) => {
    const resolved = val.startsWith('/') ? `${window.location.origin}${val}` : val;
    try {
      await navigator.clipboard.writeText(resolved);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Developer Directory"
        titlePrefix="All Verified"
        titleHighlight="Links"
        description="Centered directory of direct career channels, competitive programming profiles, community credentials, live deployments, and GitHub repositories."
        breadcrumbLabel="Links"
      />

      <section className="page-container py-16 sm:py-20">
        {/* Centered Single-Column Vertical Stack (max-width: 760px) */}
        <div className="max-w-[760px] mx-auto space-y-8">
          {LINK_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: catIdx * 0.06 }}
              className="ios-glass-card p-4 sm:p-8 space-y-5"
            >
              <div className="border-b border-hairline pb-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                    {category.title}
                  </h2>
                  <span className="rounded-full bg-iris/12 px-3 py-1 font-mono text-[11px] font-semibold text-iris">
                    {category.items.length}
                  </span>
                </div>
                <p className="text-sm text-ink-secondary mt-1">{category.subtitle}</p>
              </div>

              <div className="space-y-3">
                {category.items.map((item, itemIdx) => {
                  const key = `${category.title}-${item.label}`;
                  return (
                    <motion.div
                      key={key}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: itemIdx * 0.03 }}
                      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.005 }}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-surface-inset/75 px-4 py-3.5 transition-all duration-200 hover:border-iris hover:shadow-studio"
                    >
                      {item.url && !item.isStatic ? (
                        <a
                          href={item.url}
                          target={
                            item.url.startsWith('mailto:') || item.url.startsWith('tel:')
                              ? undefined
                              : '_blank'
                          }
                          rel="noopener noreferrer"
                          className="flex items-center gap-3.5 min-w-0 flex-1"
                        >
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-2 border border-hairline shadow-sm">
                            <BrandLogo name={item.brand} className="h-6 w-6" />
                          </span>
                          <div className="min-w-0">
                            <span className="block font-display text-sm sm:text-base font-bold text-ink-primary group-hover:text-iris transition-colors truncate">
                              {item.label}
                            </span>
                            <span className="block font-mono text-[11px] text-ink-secondary truncate">
                              {item.sublabel}
                            </span>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-3.5 min-w-0 flex-1">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-2 border border-hairline shadow-sm">
                            <MapPin className="h-5 w-5 text-amber" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="block font-display text-sm sm:text-base font-bold text-ink-primary truncate">
                              {item.label}
                            </span>
                            <span className="block font-mono text-[11px] text-ink-secondary truncate">
                              {item.sublabel}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(item.copyValue, key)}
                          aria-label={`Copy ${item.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-secondary hover:border-amber hover:text-ink-primary transition-colors"
                        >
                          {copiedKey === key ? (
                            <Check className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        {item.url && !item.isStatic && (
                          <a
                            href={item.url}
                            target={
                              item.url.startsWith('mailto:') || item.url.startsWith('tel:')
                                ? undefined
                                : '_blank'
                            }
                            rel="noopener noreferrer"
                            aria-label={`Open ${item.label}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream group-hover:bg-iris transition-colors"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
