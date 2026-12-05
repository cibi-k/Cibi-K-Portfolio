import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileDown, FolderTree } from 'lucide-react';
import { BreadcrumbHeader } from '@/components/ui/BreadcrumbHeader';
import { DarkCtaBanner } from '@/components/ui/DarkCtaBanner';
import { SITE_PROFILE } from '@/data/portfolio';

const SITEMAP_BRANCHES = [
  {
    branch: 'Core Pages',
    routes: [
      { label: 'Home — Hero, Domains & Featured Builds', to: '/' },
      { label: 'About — Story, Coding Profiles Hub & Certifications', to: '/about' },
      { label: 'Academics — College, Current Semester, CGPA & Schooling', to: '/about#academics' },
      { label: 'Experience — Internships & Campus Leadership', to: '/experience' },
      { label: 'Research — Tanglish Sentiment & ConG-MoE v2', to: '/research' },
      { label: 'Achievements — Hackathons & 2,847+ DSA Stats', to: '/achievements' },
      { label: 'Certificates — Verified Credentials by Issuer', to: '/certificates' },
      { label: 'All Links — Profiles, Demos & Repositories', to: '/links' },
      { label: 'Contact — Direct Message & Channels', to: '/contact' },
    ],
  },
  {
    branch: 'Projects & Case Studies',
    routes: [
      { label: 'Projects Index & Live GitHub Repo Explorer', to: '/projects' },
      { label: 'Case Study: FoodBridge (1st Prize TECHRAGA ’26)', to: '/projects/foodbridge' },
      { label: 'Case Study: TrustShare (AES-256 Cloud Vault)', to: '/projects/trustshare' },
      { label: 'Case Study: LiFi Communication System (Arduino/LED)', to: '/projects/lifi' },
    ],
  },
];

const EXTERNAL_DIRECTORY = [
  { label: 'Official Resume (PDF)', href: SITE_PROFILE.resumeUrl, isPdf: true },
  { label: 'GitHub (@cibi-k)', href: SITE_PROFILE.links.github },
  { label: 'LinkedIn (in/cibi-k)', href: SITE_PROFILE.links.linkedin },
  { label: 'Codolio (@cibi-k)', href: SITE_PROFILE.links.codolio },
  { label: 'LeetCode (CibiK319)', href: 'https://leetcode.com/u/CibiK319/' },
  { label: 'Codeforces (cibik)', href: 'https://codeforces.com/profile/cibik' },
  { label: 'CodeChef (cibi_k)', href: 'https://www.codechef.com/users/cibi_k' },
];

export const SitemapPage: React.FC = () => {
  return (
    <div>
      <BreadcrumbHeader
        eyebrow="Visual Architecture"
        titlePrefix="Interactive"
        titleHighlight="Sitemap"
        description="Complete route directory for cibik.dev — internal pages, interactive project case studies, resume PDF, and external developer profiles."
        breadcrumbLabel="Sitemap"
      />

      <section className="page-container py-16 sm:py-20 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {SITEMAP_BRANCHES.map((group) => (
            <div key={group.branch} className="lg:col-span-6 chamfer-card p-7 space-y-5">
              <div className="flex items-center gap-2.5 border-b border-hairline pb-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-marigold">
                  <FolderTree className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-xl font-extrabold text-ink-primary">
                  {group.branch}
                </h2>
              </div>

              <ul className="space-y-2.5 list-none m-0 p-0">
                {group.routes.map((route) => (
                  <li key={route.to}>
                    <Link
                      to={route.to}
                      className="flex items-center justify-between gap-3 chamfer-sm border border-hairline bg-surface-inset/70 px-4 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-marigold"
                    >
                      <span>{route.label}</span>
                      <span className="font-mono text-xs text-marigold shrink-0">{route.to}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="chamfer-card p-7 space-y-5">
          <h2 className="font-display text-xl font-extrabold text-ink-primary">
            External Profiles &amp; Documents
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {EXTERNAL_DIRECTORY.map((ext) => (
              <a
                key={ext.label}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-full border border-hairline bg-surface-inset px-4 py-3 font-mono text-xs font-semibold text-ink-primary transition-colors hover:border-marigold"
              >
                <span className="truncate">{ext.label}</span>
                {ext.isPdf ? (
                  <FileDown className="h-4 w-4 text-marigold shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="h-4 w-4 text-marigold shrink-0" aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        </div>
      </section>

      <DarkCtaBanner />
    </div>
  );
};
