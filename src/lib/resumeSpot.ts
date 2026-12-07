export interface ResumeSpot {
  path: string;
  scrollY: number;
  savedAt: number;
}

const STORAGE_KEY = 'cibik_last_spot';

export function saveResumeSpot(pathname: string, search: string, scrollY: number): void {
  if (typeof window === 'undefined') return;
  const payload: ResumeSpot = {
    path: `${pathname}${search || ''}`,
    scrollY: Math.max(0, Math.round(scrollY)),
    savedAt: Date.now(),
  };
  const serialized = JSON.stringify(payload);
  try {
    window.sessionStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // ignore storage restrictions
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // ignore storage restrictions
  }
}

export function getResumeSpot(): ResumeSpot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw =
      window.sessionStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ResumeSpot>;
    if (typeof parsed.path === 'string' && parsed.path.startsWith('/')) {
      return {
        path: parsed.path,
        scrollY: typeof parsed.scrollY === 'number' ? parsed.scrollY : 0,
        savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : Date.now(),
      };
    }
  } catch {
    // ignore parse errors
  }
  return null;
}
