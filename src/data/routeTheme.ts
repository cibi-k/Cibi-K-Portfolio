export interface RouteAccentConfig {
  accent: string;
  label: string;
  onAccentText: string;
}

export const ROUTE_ACCENTS: Record<string, RouteAccentConfig> = {
  '/': { accent: '#FBA918', label: 'Home', onAccentText: '#1A1512' },
  '/about': { accent: '#0891B2', label: 'About', onAccentText: '#FFFFFF' },
  '/experience': { accent: '#059669', label: 'Experience', onAccentText: '#FFFFFF' },
  '/projects': { accent: '#FBA918', label: 'Projects', onAccentText: '#1A1512' },
  '/research': { accent: '#2563EB', label: 'Research', onAccentText: '#FFFFFF' },
  '/achievements': { accent: '#7C3AED', label: 'Achievements', onAccentText: '#FFFFFF' },
  '/leadership': { accent: '#EA580C', label: 'Leadership', onAccentText: '#FFFFFF' },
  '/sitemap': { accent: '#4F46E5', label: 'Sitemap', onAccentText: '#FFFFFF' },
  '/contact': { accent: '#FBA918', label: 'Contact', onAccentText: '#1A1512' },
};

export function getRouteAccent(pathname: string): RouteAccentConfig {
  if (pathname === '/') return ROUTE_ACCENTS['/'];
  const match = Object.keys(ROUTE_ACCENTS)
    .filter((key) => key !== '/')
    .find((key) => pathname === key || pathname.startsWith(`${key}/`));
  return match ? ROUTE_ACCENTS[match] : ROUTE_ACCENTS['/'];
}
