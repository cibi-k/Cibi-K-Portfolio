import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteMeta {
  title: string;
  description: string;
  robots?: string;
}

const BASE_URL = 'https://www.cibik.dev';
const SITE_NAME = 'Cibi K — Portfolio';

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Cibi K — Software Engineer & Applied AI Researcher | cibik.dev',
    description:
      'Portfolio of Cibi K — B.Tech IT undergraduate at Karpagam College of Engineering, Python Developer Intern at Infosys Springboard, Data Visualization Associate Intern at Excelerate, GDGoC Captain — Relations Management, and Applied NLP Researcher.',
    robots: 'index, follow',
  },
  '/about': {
    title: 'About & Education — Cibi K | cibik.dev',
    description:
      'Academic foundation at Karpagam College of Engineering (8.48 CGPA) and Bala Matriculation Higher Secondary School, engineering philosophy, and core CS stack.',
    robots: 'index, follow',
  },
  '/experience': {
    title: 'Experience & Leadership — Cibi K | cibik.dev',
    description:
      'Data Visualization Associate Intern at Excelerate, Python Developer Intern at Infosys Springboard, Full-Stack Intern at Thiranex, Google Student Ambassador, GDGoC Captain — Relations Management, and Quantum X Club Secretary.',
    robots: 'index, follow',
  },
  '/projects': {
    title: 'Projects & Systems — Cibi K | cibik.dev',
    description:
      'Full-stack, cloud security, and AI systems built by Cibi K including FoodBridge, TrustShare, StockSense, Festraa, and LiFi optical telemetry.',
    robots: 'index, follow',
  },
  '/research': {
    title: 'Applied NLP Research (ConG-MoE v2) — Cibi K | cibik.dev',
    description:
      'ConG-MoE v2 Tanglish sentiment research: 74.49% mixed-sentiment recall (+31.0% macro-F1) at 0.33 ms single-core CPU latency across 20,000 comments.',
    robots: 'index, follow',
  },
  '/achievements': {
    title: 'Hackathons & Achievements — Cibi K | cibik.dev',
    description:
      "TECHRAGA '26 1st Prize, Google Bengaluru HAC'KP 2026 National Finalist, NIT Trichy AI For ALL Top 55 / 650+, and SIH 2026 Institutional Nominee.",
    robots: 'index, follow',
  },
  '/certificates': {
    title: 'Verified Certificates (80+) — Cibi K | cibik.dev',
    description:
      'Generalized folder vault of 80+ verified credentials across DSA, Full-Stack Engineering, Data Visualization, Applied AI & IoT, Cybersecurity, and Hackathons.',
    robots: 'index, follow',
  },
  '/links': {
    title: 'Technical Profiles & Links — Cibi K | cibik.dev',
    description:
      'Verified competitive coding profiles synced with Codolio (2,847+ problems solved), GitHub, LeetCode, CodeChef, Codeforces, LinkedIn, and direct SMTP contact.',
    robots: 'index, follow',
  },
  '/contact': {
    title: 'Contact Cibi K — Software Engineer | cibik.dev',
    description:
      'Send a direct message to Cibi K for software engineering internships, full-stack systems, and AI research collaborations.',
    robots: 'index, follow',
  },
  '/sitemap': {
    title: 'Sitemap — Cibi K | cibik.dev',
    description: 'Complete route directory of Cibi K portfolio (cibik.dev).',
    robots: 'index, follow',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const isCaseStudy = cleanPath.startsWith('/projects/');
    const knownMeta = ROUTE_META[cleanPath];

    const meta: RouteMeta =
      knownMeta ??
      (isCaseStudy
        ? {
            title: 'Project Case Study — Cibi K | cibik.dev',
            description:
              'Architecture, implementation details, and live deployment metrics for Cibi K engineering builds.',
            robots: 'index, follow',
          }
        : {
            title: '404 — Page Not Found | cibik.dev',
            description: 'The requested route does not exist on cibik.dev.',
            robots: 'noindex, nofollow',
          });

    const canonicalUrl = `${BASE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots || 'index, follow');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    let canonical = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
};
