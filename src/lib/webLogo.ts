const logoGlob = import.meta.glob(
  '/public/images/logos/{web-logo,web icon logo,logo}.{png,svg,jpg,jpeg,webp}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

const entries = Object.entries(logoGlob).map(([rawPath, resolved]) => {
  const url =
    typeof resolved === 'string'
      ? resolved.replace(/^\/public/, '')
      : rawPath.replace(/^\/public/, '');
  return { rawPath: rawPath.toLowerCase(), url };
});

// Prefer web-logo.* first, then web icon logo.*, then logo.*
const preferred =
  entries.find((e) => e.rawPath.includes('web-logo.')) ??
  entries.find((e) => e.rawPath.includes('web icon logo.')) ??
  entries.find((e) => e.rawPath.includes('/logo.'));

export const WEB_LOGO_URL = preferred?.url ?? '/images/logos/web icon logo.png';
