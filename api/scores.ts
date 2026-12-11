import crypto from 'crypto';
import type { IncomingMessage, ServerResponse } from 'http';

export interface ScoreEntry {
  name: string;
  score: number;
  createdAt: string;
}

export interface RankedScoreEntry extends ScoreEntry {
  rank: number;
}

interface ReqLike extends IncomingMessage {
  body?: { name?: unknown; score?: unknown };
}

interface ResLike extends ServerResponse {
  status: (code: number) => ResLike;
  json: (data: Record<string, unknown>) => void;
}

const MAX_ENTRIES = 25;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_POSTS = 15;
const postHits = new Map<string, number[]>();

const ALLOWED_HOST_PATTERNS = [
  /^cibik\.dev$/i,
  /^www\.cibik\.dev$/i,
  /^localhost(:\d+)?$/i,
  /^127\.0\.0\.1(:\d+)?$/i,
  /\.vercel\.app$/i,
];

function isAllowedHostAndOrigin(req: ReqLike): boolean {
  const hostHeader = req.headers.host;
  if (typeof hostHeader === 'string' && hostHeader.trim()) {
    const cleanHost = hostHeader.trim().toLowerCase();
    if (!ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(cleanHost))) {
      return false;
    }
  }
  const originHeader = req.headers.origin || req.headers.referer;
  if (!originHeader || typeof originHeader !== 'string') return true;
  try {
    const parsed = new URL(originHeader);
    return ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(parsed.host));
  } catch {
    return false;
  }
}

// Seeded warm leaderboard store (persists across warm serverless invocations)
let leaderboard: ScoreEntry[] = [
  { name: 'Cibi K', score: 420, createdAt: '2026-12-01T10:00:00.000Z' },
  { name: 'ByteCat', score: 280, createdAt: '2026-12-01T10:05:00.000Z' },
  { name: 'IrisDev', score: 165, createdAt: '2026-12-01T10:10:00.000Z' },
];

function rankScores(entries: ScoreEntry[]): RankedScoreEntry[] {
  const sorted = [...entries].sort(
    (a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt)
  );
  return sorted.slice(0, MAX_ENTRIES).map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
  }));
}

function sanitizeName(raw: unknown): string {
  const cleaned = String(raw ?? 'Player')
    .replace(/[<>`"'\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 18);
  return cleaned || 'Player';
}

function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 20);
}

function isPostRateLimited(ipHash: string): boolean {
  const now = Date.now();
  const recent = (postHits.get(ipHash) || []).filter((ts) => ts > now - RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_POSTS) {
    postHits.set(ipHash, recent);
    return true;
  }
  recent.push(now);
  postHits.set(ipHash, recent);
  return false;
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (!isAllowedHostAndOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Request host or origin is not permitted.' });
    return;
  }

  if (req.method === 'GET') {
    res.status(200).json({
      ok: true,
      scores: rankScores(leaderboard),
    });
    return;
  }

  if (req.method === 'POST') {
    const forwarded = req.headers['x-forwarded-for'];
    const ip = Array.isArray(forwarded)
      ? forwarded[0]
      : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

    if (isPostRateLimited(hashIp(ip))) {
      res.status(429).json({ ok: false, error: 'Too many score submissions. Slow down.' });
      return;
    }

    const body = req.body ?? {};
    const name = sanitizeName(body.name);
    const numericScore = Number(body.score);

    if (!Number.isFinite(numericScore) || numericScore < 0 || numericScore > 999999) {
      res.status(400).json({ ok: false, error: 'Invalid score value.' });
      return;
    }

    const score = Math.floor(numericScore);
    const createdAt = new Date().toISOString();

    const existingIdx = leaderboard.findIndex(
      (e) => e.name.toLowerCase() === name.toLowerCase()
    );
    if (existingIdx !== -1) {
      if (score > leaderboard[existingIdx].score) {
        leaderboard[existingIdx] = { name, score, createdAt };
      }
    } else {
      leaderboard.push({ name, score, createdAt });
    }

    const ranked = rankScores(leaderboard);
    leaderboard = ranked.map(({ name: n, score: s, createdAt: c }) => ({
      name: n,
      score: s,
      createdAt: c,
    }));

    const playerEntry = ranked.find(
      (e) => e.name.toLowerCase() === name.toLowerCase()
    );

    res.status(200).json({
      ok: true,
      rank: playerEntry?.rank ?? ranked.length,
      scores: ranked,
    });
    return;
  }

  res.status(405).json({ ok: false, error: 'Method not allowed' });
}
