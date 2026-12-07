import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  FolderGit2,
  Mail,
  Play,
  RefreshCw,
  RotateCcw,
  Trophy,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { getResumeSpot } from '@/lib/resumeSpot';

interface Obstacle {
  x: number;
  kind: 'cone' | '404' | 'crystal';
  width: number;
  height: number;
}

interface RankedScoreEntry {
  rank: number;
  name: string;
  score: number;
  createdAt?: string;
}

const BEST_SCORE_KEY = 'cibik_cat_runner_best';
const PLAYER_NAME_KEY = 'cibik_cat_runner_name';
const LOCAL_BOARD_KEY = 'cibik_cat_runner_board';

const DEFAULT_BOARD: RankedScoreEntry[] = [
  { rank: 1, name: 'Cibi K', score: 420 },
  { rank: 2, name: 'ByteCat', score: 280 },
  { rank: 3, name: 'IrisDev', score: 165 },
];

function rankEntries(entries: { name: string; score: number }[]): RankedScoreEntry[] {
  const byName = new Map<string, { name: string; score: number }>();
  for (const item of entries) {
    const cleanName = item.name.trim().slice(0, 18) || 'Player';
    const key = cleanName.toLowerCase();
    const prev = byName.get(key);
    if (!prev || item.score > prev.score) {
      byName.set(key, { name: cleanName, score: Math.floor(item.score) });
    }
  }
  return Array.from(byName.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, 15)
    .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
}

function loadLocalBoard(): RankedScoreEntry[] {
  if (typeof window === 'undefined') return DEFAULT_BOARD;
  try {
    const raw = window.localStorage.getItem(LOCAL_BOARD_KEY);
    if (!raw) return DEFAULT_BOARD;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return rankEntries(parsed);
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_BOARD;
}

function drawCat(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  legPhase: number,
  isAirborne: boolean,
  isDead: boolean,
  isDark: boolean
) {
  ctx.save();
  ctx.translate(x, y);

  // Tail
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(6, 26);
  const tailWag = isDead ? 0 : Math.sin(legPhase * 0.7) * 5;
  ctx.quadraticCurveTo(-4, 22 + tailWag, 2, 12 + tailWag);
  ctx.stroke();

  // Legs (alternating stride)
  const stride = isAirborne || isDead ? 0 : Math.sin(legPhase) * 6;
  ctx.fillStyle = '#14162B';
  ctx.strokeStyle = '#818CF8';
  ctx.lineWidth = 1.4;

  const drawPaw = (px: number, offset: number, accent?: string) => {
    ctx.save();
    ctx.translate(px, 34);
    ctx.rotate((offset * Math.PI) / 48);
    ctx.beginPath();
    ctx.roundRect(-3, 0, 6, 11, 3);
    ctx.fill();
    ctx.strokeStyle = accent || '#818CF8';
    ctx.stroke();
    ctx.restore();
  };

  drawPaw(13, -stride);
  drawPaw(20, stride);
  drawPaw(29, stride);
  drawPaw(35, -stride, '#F59E0B');

  // Body
  ctx.fillStyle = '#14162B';
  ctx.strokeStyle = '#818CF8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(8, 19, 30, 18, 9);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.roundRect(18, 4, 30, 22, 11);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.beginPath();
  ctx.moveTo(21, 9);
  ctx.lineTo(19, -2);
  ctx.lineTo(29, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(45, 9);
  ctx.lineTo(47, -2);
  ctx.lineTo(37, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Eyes
  if (isDead) {
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(25, 13);
    ctx.lineTo(29, 17);
    ctx.moveTo(29, 13);
    ctx.lineTo(25, 17);
    ctx.moveTo(37, 13);
    ctx.lineTo(41, 17);
    ctx.moveTo(41, 13);
    ctx.lineTo(37, 17);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(27, 15, 2.4, 0, Math.PI * 2);
    ctx.arc(39, 15, 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isDark ? '#F5F7FF' : '#FFFFFF';
    ctx.beginPath();
    ctx.arc(27.8, 14.2, 0.9, 0, Math.PI * 2);
    ctx.arc(39.8, 14.2, 0.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nose
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.moveTo(33, 18);
  ctx.lineTo(31.5, 20);
  ctx.lineTo(34.5, 20);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawObstacle(ctx: CanvasRenderingContext2D, obs: Obstacle, groundY: number) {
  const topY = groundY - obs.height;
  ctx.save();
  ctx.translate(obs.x, topY);

  ctx.fillStyle = '#14162B';
  ctx.strokeStyle = obs.kind === '404' ? '#818CF8' : '#F59E0B';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(0, 0, obs.width, obs.height, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = obs.kind === '404' ? '#818CF8' : '#F59E0B';
  ctx.font = 'bold 11px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const label = obs.kind === '404' ? '404' : obs.kind === 'cone' ? '!' : '◆';
  ctx.fillText(label, obs.width / 2, obs.height / 2 + 1);

  ctx.restore();
}

interface NotFoundAndOfflinePageProps {
  onResumeOnline?: () => void;
}

export const NotFoundAndOfflinePage: React.FC<NotFoundAndOfflinePageProps> = ({
  onResumeOnline,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [reconnectedNotice, setReconnectedNotice] = useState(false);
  const [savedSpot] = useState(() => getResumeSpot());

  const [gameState, setGameState] = useState<'ready' | 'running' | 'gameover'>('ready');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    try {
      return Number(window.localStorage.getItem(BEST_SCORE_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  });
  const [playerName, setPlayerName] = useState<string>(() => {
    if (typeof window === 'undefined') return 'Player';
    try {
      return window.localStorage.getItem(PLAYER_NAME_KEY) || 'Player';
    } catch {
      return 'Player';
    }
  });
  const [leaderboard, setLeaderboard] = useState<RankedScoreEntry[]>(() => loadLocalBoard());
  const [lastSubmittedRank, setLastSubmittedRank] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const engineRef = useRef({
    status: 'ready' as 'ready' | 'running' | 'gameover',
    catY: 0,
    vy: 0,
    jumpsUsed: 0,
    score: 0,
    speed: 280,
    legPhase: 0,
    groundOffset: 0,
    nextSpawnIn: 0.75,
    obstacles: [] as Obstacle[],
  });

  const handleResumeWhereLeftOff = useCallback(() => {
    if (onResumeOnline) onResumeOnline();
    if (savedSpot) {
      navigate(savedSpot.path);
      window.setTimeout(() => {
        window.scrollTo({ top: savedSpot.scrollY, behavior: 'smooth' });
      }, 120);
    } else {
      navigate('/');
    }
  }, [onResumeOnline, savedSpot, navigate]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setReconnectedNotice(true);
      window.setTimeout(() => setReconnectedNotice(false), 3500);
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(190, container.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.classList.contains('dark');
    const groundY = height - 30;
    const s = engineRef.current;

    // Subtle starry dots
    ctx.fillStyle = isDark ? 'rgba(129, 140, 248, 0.35)' : 'rgba(88, 86, 214, 0.25)';
    for (let i = 0; i < 12; i += 1) {
      const sx = ((i * 97 - s.groundOffset * 0.25) % width + width) % width;
      const sy = 22 + ((i * 37) % (groundY - 56));
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 2) + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Horizon line
    ctx.strokeStyle = isDark ? 'rgba(129, 140, 248, 0.45)' : 'rgba(88, 86, 214, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Scrolling dashed ground track
    ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.35)' : 'rgba(245, 158, 11, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 16]);
    ctx.lineDashOffset = s.groundOffset;
    ctx.beginPath();
    ctx.moveTo(0, groundY + 11);
    ctx.lineTo(width, groundY + 11);
    ctx.stroke();
    ctx.setLineDash([]);

    // Obstacles
    for (const obs of s.obstacles) {
      drawObstacle(ctx, obs, groundY);
    }

    // Cat Player
    const catBaseY = groundY - 45 - s.catY;
    drawCat(
      ctx,
      34,
      catBaseY,
      s.legPhase,
      s.catY > 1,
      s.status === 'gameover',
      isDark
    );

    ctx.restore();
  }, []);

  // Fetch live leaderboard when online
  useEffect(() => {
    if (!isOnline) return;
    fetch('/api/scores')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.ok && Array.isArray(data.scores) && data.scores.length > 0) {
          const merged = rankEntries([...loadLocalBoard(), ...data.scores]);
          setLeaderboard(merged);
          try {
            window.localStorage.setItem(LOCAL_BOARD_KEY, JSON.stringify(merged));
          } catch {
            // ignore storage errors
          }
        }
      })
      .catch(() => {
        // ignore in local Vite dev without /api/scores
      });
  }, [isOnline]);

  const submitFinalScore = useCallback(
    async (finalScore: number) => {
      const cleanName = playerName.trim().slice(0, 18) || 'Player';
      const localUpdated = rankEntries([...loadLocalBoard(), { name: cleanName, score: finalScore }]);
      setLeaderboard(localUpdated);
      try {
        window.localStorage.setItem(LOCAL_BOARD_KEY, JSON.stringify(localUpdated));
      } catch {
        // ignore storage errors
      }
      const localRank =
        localUpdated.find((e) => e.name.toLowerCase() === cleanName.toLowerCase())?.rank ??
        localUpdated.length;
      setLastSubmittedRank(localRank);

      if (!isOnline) return;
      try {
        const res = await fetch('/api/scores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: cleanName, score: finalScore }),
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = await res.json();
          if (data?.ok && Array.isArray(data.scores)) {
            const merged = rankEntries([...localUpdated, ...data.scores]);
            setLeaderboard(merged);
            const mergedRank =
              merged.find((e) => e.name.toLowerCase() === cleanName.toLowerCase())?.rank ??
              data.rank;
            if (typeof mergedRank === 'number') setLastSubmittedRank(mergedRank);
            try {
              window.localStorage.setItem(LOCAL_BOARD_KEY, JSON.stringify(merged));
            } catch {
              // ignore storage errors
            }
          }
        }
      } catch {
        // fallback cleanly to localStorage leaderboard
      }
    },
    [playerName, isOnline]
  );

  // Live dynamic rank calculated against leaderboard as score climbs
  const liveRank =
    leaderboard.filter(
      (entry) =>
        entry.name.toLowerCase() !== (playerName.trim() || 'Player').toLowerCase() &&
        entry.score > score
    ).length + 1;

  const startGame = useCallback(() => {
    engineRef.current = {
      status: 'running',
      catY: 0,
      vy: 0,
      jumpsUsed: 0,
      score: 0,
      speed: 280,
      legPhase: 0,
      groundOffset: 0,
      nextSpawnIn: 0.65,
      obstacles: [],
    };
    setScore(0);
    setGameState('running');
  }, []);

  const triggerJump = useCallback(() => {
    const s = engineRef.current;
    if (s.status !== 'running') {
      startGame();
      return;
    }
    if (s.jumpsUsed < 2) {
      s.vy = s.jumpsUsed === 0 ? 550 : 475;
      s.jumpsUsed += 1;
    }
  }, [startGame]);

  // Initial paint + resize listener
  useEffect(() => {
    renderFrame();
    const onResize = () => renderFrame();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [renderFrame]);

  // Keyboard controls: Space, ArrowUp, W
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        triggerJump();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerJump]);

  // Main Canvas Animation Loop
  useEffect(() => {
    if (gameState !== 'running') {
      renderFrame();
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = engineRef.current;
      if (s.status !== 'running') return;

      // Physics
      s.vy -= 1520 * dt;
      s.catY += s.vy * dt;
      if (s.catY <= 0) {
        s.catY = 0;
        s.vy = 0;
        s.jumpsUsed = 0;
      }

      s.speed = Math.min(580, 280 + s.score * 0.35);
      s.score += dt * 16;
      s.legPhase += dt * (s.speed * 0.065);
      s.groundOffset = (s.groundOffset + s.speed * dt) % 28;

      const arenaWidth = containerRef.current?.clientWidth || 640;

      s.nextSpawnIn -= dt;
      if (s.nextSpawnIn <= 0) {
        const kinds: Obstacle['kind'][] = ['cone', '404', 'crystal'];
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        s.obstacles.push({
          x: arenaWidth + 20,
          kind,
          width: kind === '404' ? 34 : 28,
          height: kind === 'cone' ? 36 : 30,
        });
        s.nextSpawnIn = Math.max(0.65, 1.4 - (s.speed - 280) / 520 + Math.random() * 0.55);
      }

      s.obstacles = s.obstacles
        .map((obs) => ({ ...obs, x: obs.x - s.speed * dt }))
        .filter((obs) => obs.x > -50);

      // Forgiving AABB collision
      const catLeft = 44;
      const catRight = 76;
      const catBottom = s.catY;
      let crashed = false;

      for (const obs of s.obstacles) {
        const obsLeft = obs.x + 5;
        const obsRight = obs.x + obs.width - 5;
        const obsTop = obs.height - 6;
        if (catRight > obsLeft && catLeft < obsRight && catBottom < obsTop) {
          crashed = true;
          break;
        }
      }

      const intScore = Math.floor(s.score);
      setScore(intScore);

      if (crashed) {
        s.status = 'gameover';
        setGameState('gameover');
        if (intScore > bestScore) {
          setBestScore(intScore);
          try {
            window.localStorage.setItem(BEST_SCORE_KEY, String(intScore));
          } catch {
            // ignore storage errors
          }
        }
        submitFinalScore(intScore);
        renderFrame();
        return;
      }

      renderFrame();
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [gameState, bestScore, renderFrame, submitFinalScore]);

  return (
    <section className="page-container relative py-12 sm:py-16 min-h-[78vh] flex items-center justify-center overflow-hidden">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl liquid-glass-card p-5 sm:p-9 space-y-6 overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold ${
                isOnline
                  ? 'border-iris/35 bg-iris/10 text-iris'
                  : 'border-amber/50 bg-amber/15 text-amber'
              }`}
            >
              {isOnline ? (
                <>
                  <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {reconnectedNotice
                      ? 'Connection Restored • Back Online'
                      : 'HTTP 404 • Route Not Found'}
                  </span>
                </>
              ) : (
                <>
                  <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Network Offline • Waiting for Connection</span>
                </>
              )}
            </span>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
              {isOnline ? (
                <>
                  4<span className="text-iris">0</span>
                  <span className="text-amber">4</span> — Cat Runner
                </>
              ) : (
                <>
                  Off<span className="text-amber">line</span> — Cat Runner
                </>
              )}
            </h1>
            <p className="text-xs sm:text-sm text-ink-secondary">
              Press <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px]">Space</kbd>,{' '}
              <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px]">↑</kbd>,{' '}
              <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px]">W</kbd>, or tap the canvas to jump &amp; double-jump!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-center">
            <div className="rounded-2xl border border-hairline bg-surface-inset/80 px-3 py-1.5">
              <label
                htmlFor="runner-player-name"
                className="block font-mono text-[9px] uppercase tracking-wider text-ink-secondary"
              >
                Player Tag
              </label>
              <input
                id="runner-player-name"
                type="text"
                maxLength={18}
                value={playerName}
                onChange={(e) => {
                  const val = e.target.value;
                  setPlayerName(val);
                  try {
                    window.localStorage.setItem(PLAYER_NAME_KEY, val);
                  } catch {
                    // ignore storage errors
                  }
                }}
                placeholder="Player"
                className="w-24 bg-transparent font-mono text-xs font-bold text-ink-primary focus:outline-none"
              />
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-inset/80 px-3.5 py-2 text-right">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                Score · #{liveRank}
              </span>
              <span className="font-display text-xl font-bold tabular-nums text-iris">
                {String(score).padStart(4, '0')}
              </span>
            </div>
            <div className="rounded-2xl border border-amber/35 bg-amber/10 px-3.5 py-2 text-right">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                <Trophy className="h-3 w-3 text-amber" aria-hidden="true" /> Best
              </span>
              <span className="block font-display text-xl font-bold tabular-nums text-amber">
                {String(bestScore).padStart(4, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Self-Contained HTML5 Canvas Cat Runner */}
        <div
          ref={containerRef}
          onPointerDown={(e) => {
            e.preventDefault();
            triggerJump();
          }}
          role="application"
          aria-label="Cat Runner Game Canvas — Click, tap, or press Space to jump"
          className="relative h-56 sm:h-64 w-full rounded-[24px] border border-iris/30 bg-gradient-to-b from-iris/10 via-surface-inset/60 to-surface/90 overflow-hidden cursor-pointer select-none shadow-inner"
        >
          <canvas ref={canvasRef} className="block h-full w-full" />

          {/* Live Translucent In-Game HUD Scoreboard (Top-Right, never blocks Cat or ground) */}
          <div className="pointer-events-none absolute top-2.5 right-2.5 z-10 w-44 sm:w-52 rounded-2xl liquid-glass px-3 py-2 text-[10px] font-mono shadow-sm">
            <div className="flex items-center justify-between border-b border-hairline pb-1 mb-1">
              <span className="font-bold text-ink-primary truncate">
                {playerName.trim() || 'Player'}
              </span>
              <span className="rounded-full bg-iris/15 px-1.5 py-0.5 font-bold text-iris">
                Live #{liveRank}
              </span>
            </div>
            <div className="space-y-0.5">
              {leaderboard.slice(0, 3).map((entry) => (
                <div key={`${entry.rank}-${entry.name}`} className="flex items-center justify-between gap-2">
                  <span className="text-ink-secondary truncate">
                    <span className={entry.rank === 1 ? 'text-amber font-bold' : 'text-iris font-semibold'}>
                      #{entry.rank}
                    </span>{' '}
                    {entry.name}
                  </span>
                  <span className="font-bold tabular-nums text-ink-primary">{entry.score}</span>
                </div>
              ))}
            </div>
          </div>

          {gameState !== 'running' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-canvas/50 backdrop-blur-[2px] p-4 text-center gap-3">
              <p className="font-display text-lg sm:text-xl font-bold text-ink-primary">
                {gameState === 'ready'
                  ? 'Ready to Run?'
                  : score >= bestScore && score > 0
                  ? `New High Score: ${score} · Rank #${lastSubmittedRank ?? liveRank}!`
                  : `Game Over · Score ${score} (Rank #${lastSubmittedRank ?? liveRank})`}
              </p>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  startGame();
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  startGame();
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-espresso px-5 font-mono text-xs font-bold text-marigold shadow-sm hover:scale-105 transition-transform"
              >
                {gameState === 'ready' ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Start / Jump</span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play Again</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          {savedSpot && (
            <button
              type="button"
              disabled={!isOnline}
              onClick={handleResumeWhereLeftOff}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 font-mono text-xs font-bold transition-all ${
                isOnline
                  ? 'bg-iris text-white shadow-sm hover:scale-[1.03]'
                  : 'border border-iris/30 bg-iris/10 text-iris/70 cursor-not-allowed'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Continue Where You Left Off ({savedSpot.path})
              </span>
            </button>
          )}

          <Link
            to="/"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-espresso px-5 font-mono text-xs font-bold text-marigold hover:bg-espresso-charcoal transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </Link>

          <Link
            to="/projects"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-hairline bg-surface px-4 font-mono text-xs font-semibold text-ink-primary hover:border-iris transition-colors"
          >
            <FolderGit2 className="h-4 w-4 text-iris" aria-hidden="true" />
            <span>Projects</span>
          </Link>

          <Link
            to="/certificates"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-hairline bg-surface px-4 font-mono text-xs font-semibold text-ink-primary hover:border-amber transition-colors"
          >
            <Award className="h-4 w-4 text-amber" aria-hidden="true" />
            <span>Certificates</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-hairline bg-surface px-4 font-mono text-xs font-semibold text-ink-primary hover:border-iris transition-colors"
          >
            <Mail className="h-4 w-4 text-iris" aria-hidden="true" />
            <span>Contact</span>
          </Link>

          {!isOnline && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-iris/40 bg-iris/15 px-4 font-mono text-xs font-semibold text-iris"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Back Online — Reload</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default NotFoundAndOfflinePage;
