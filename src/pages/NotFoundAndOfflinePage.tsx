import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  FolderGit2,
  Gem,
  Mail,
  Play,
  RefreshCw,
  RotateCcw,
  TriangleAlert,
  Trophy,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { ThemeCatMascot, type CatMood } from '@/components/ui/ThemeCatMascot';

interface Obstacle {
  id: number;
  x: number;
  kind: 'cone' | 'bug' | 'crystal';
  width: number;
  height: number;
}

const BEST_SCORE_KEY = 'cibik_cat_runner_best';
const GROUND_Y = 0;

export const NotFoundAndOfflinePage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [reconnectedNotice, setReconnectedNotice] = useState(false);

  // Cat Runner Game State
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
  const [catY, setCatY] = useState(0);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [runnerMood, setRunnerMood] = useState<CatMood>('curious');

  const arenaRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    status: 'ready' as 'ready' | 'running' | 'gameover',
    y: 0,
    vy: 0,
    jumpsUsed: 0,
    score: 0,
    speed: 270,
    nextSpawnIn: 0.9,
    obstacleId: 1,
    obstacles: [] as Obstacle[],
  });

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

  const startGame = useCallback(() => {
    stateRef.current = {
      status: 'running',
      y: 0,
      vy: 0,
      jumpsUsed: 0,
      score: 0,
      speed: 270,
      nextSpawnIn: 0.75,
      obstacleId: 1,
      obstacles: [],
    };
    setCatY(0);
    setObstacles([]);
    setScore(0);
    setRunnerMood('strolling');
    setGameState('running');
  }, []);

  const triggerJump = useCallback(() => {
    const s = stateRef.current;
    if (s.status !== 'running') {
      startGame();
      return;
    }
    if (s.jumpsUsed < 2) {
      s.vy = s.jumpsUsed === 0 ? 540 : 470;
      s.jumpsUsed += 1;
      setRunnerMood(s.jumpsUsed === 2 ? 'playful' : 'strolling');
    }
  }, [startGame]);

  // Keyboard controls: Space, ArrowUp, or W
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

  // Game Loop
  useEffect(() => {
    if (gameState !== 'running') return;
    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      if (s.status !== 'running') return;

      // Gravity & jump physics (y is height above ground >= 0)
      s.vy -= 1480 * dt;
      s.y += s.vy * dt;
      if (s.y <= GROUND_Y) {
        s.y = GROUND_Y;
        s.vy = 0;
        s.jumpsUsed = 0;
      }

      // Speed progression & score
      s.speed = Math.min(560, 270 + s.score * 0.35);
      s.score += dt * 16;
      const intScore = Math.floor(s.score);

      // Spawn obstacles
      s.nextSpawnIn -= dt;
      if (s.nextSpawnIn <= 0) {
        const arenaW = arenaRef.current?.clientWidth || 620;
        const kinds: Obstacle['kind'][] = ['cone', 'bug', 'crystal'];
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        s.obstacles.push({
          id: s.obstacleId++,
          x: arenaW + 24,
          kind,
          width: kind === 'crystal' ? 28 : 30,
          height: kind === 'cone' ? 36 : 30,
        });
        s.nextSpawnIn = Math.max(0.68, 1.45 - (s.speed - 270) / 500 + Math.random() * 0.55);
      }

      // Move obstacles & check AABB collision
      const catLeft = 44;
      const catRight = 84;
      const catBottom = s.y;

      let crashed = false;
      s.obstacles = s.obstacles
        .map((obs) => ({ ...obs, x: obs.x - s.speed * dt }))
        .filter((obs) => obs.x > -50);

      for (const obs of s.obstacles) {
        const obsLeft = obs.x + 4;
        const obsRight = obs.x + obs.width - 4;
        const obsTop = obs.height - 6;
        if (catRight > obsLeft && catLeft < obsRight && catBottom < obsTop) {
          crashed = true;
          break;
        }
      }

      setCatY(s.y);
      setObstacles([...s.obstacles]);
      setScore(intScore);

      if (intScore > 120 && s.jumpsUsed === 0) {
        setRunnerMood('playful');
      }

      if (crashed) {
        s.status = 'gameover';
        setGameState('gameover');
        setRunnerMood(intScore > bestScore ? 'happy' : 'alert');
        if (intScore > bestScore) {
          setBestScore(intScore);
          try {
            window.localStorage.setItem(BEST_SCORE_KEY, String(intScore));
          } catch {
            // ignore storage errors
          }
        }
        return;
      }

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [gameState, bestScore]);

  return (
    <section className="page-container relative py-12 sm:py-16 min-h-[78vh] flex items-center justify-center overflow-hidden">
      {/* Floating Liquid Glass Orbs */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [-12, 12, -12], x: [0, 14, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-[6%] h-20 w-20 rounded-[24px] liquid-glass opacity-75 hidden sm:block"
      />
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [10, -14, 10], rotate: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[8%] h-16 w-16 rounded-full border border-amber/40 bg-amber/20 backdrop-blur-md hidden sm:block"
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl liquid-glass-card p-5 sm:p-9 space-y-6 overflow-hidden"
      >
        {/* Header Row: Status Badge + 404/Offline Title + Scoreboard */}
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
              <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px]">W</kbd>, or tap the arena to jump &amp; double-jump!
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-center">
            <div className="rounded-2xl border border-hairline bg-surface-inset/80 px-4 py-2 text-right">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                Score
              </span>
              <span className="font-display text-xl font-bold tabular-nums text-iris">
                {String(score).padStart(4, '0')}
              </span>
            </div>
            <div className="rounded-2xl border border-amber/35 bg-amber/10 px-4 py-2 text-right">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                <Trophy className="h-3 w-3 text-amber" aria-hidden="true" /> Best
              </span>
              <span className="block font-display text-xl font-bold tabular-nums text-amber">
                {String(bestScore).padStart(4, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Chrome-Dino-Style Liquid Glass Cat Runner Arena */}
        <div
          ref={arenaRef}
          onClick={triggerJump}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              triggerJump();
            }
          }}
          aria-label="Cat Runner Mini-Game — Click or press Space to jump"
          className="relative h-52 sm:h-60 w-full rounded-[24px] border border-iris/30 bg-gradient-to-b from-iris/10 via-surface-inset/60 to-surface/90 overflow-hidden cursor-pointer select-none shadow-inner"
        >
          {/* Ambient Stars */}
          <div className="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">
            <span className="absolute top-6 left-[18%] text-iris text-xs">✦</span>
            <span className="absolute top-12 left-[48%] text-amber text-xs">✧</span>
            <span className="absolute top-8 left-[78%] text-iris text-sm">✦</span>
          </div>

          {/* Ground Horizon & Scrolling Track */}
          <div className="absolute bottom-7 inset-x-0 h-px bg-iris/40" aria-hidden="true" />
          <div
            aria-hidden="true"
            className={`absolute bottom-3 inset-x-0 h-2 opacity-40 ${
              gameState === 'running' ? 'animate-[marquee_1.8s_linear_infinite]' : ''
            }`}
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, var(--iris) 0 12px, transparent 12px 28px)',
              width: '200%',
            }}
          />

          {/* Cat Player */}
          <div
            className="absolute left-9 sm:left-10 bottom-7 will-change-transform"
            style={{ transform: `translateY(${-catY}px)` }}
          >
            <ThemeCatMascot
              mood={runnerMood}
              facingRight
              showBadge={gameState !== 'running'}
              className="h-14 w-14 sm:h-16 sm:w-16"
            />
          </div>

          {/* Obstacles */}
          {obstacles.map((obs) => (
            <div
              key={obs.id}
              className="absolute bottom-7 flex items-center justify-center rounded-xl border border-hairline bg-espresso/90 text-marigold shadow-sm"
              style={{
                left: `${obs.x}px`,
                width: `${obs.width}px`,
                height: `${obs.height}px`,
              }}
              aria-hidden="true"
            >
              {obs.kind === 'cone' && <TriangleAlert className="h-4 w-4 text-amber" />}
              {obs.kind === 'bug' && <span className="font-mono text-[10px] font-bold text-iris">404</span>}
              {obs.kind === 'crystal' && <Gem className="h-4 w-4 text-marigold" />}
            </div>
          ))}

          {/* Start / Game Over Overlay */}
          {gameState !== 'running' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-canvas/55 backdrop-blur-[3px] p-4 text-center gap-3">
              <p className="font-display text-lg sm:text-xl font-bold text-ink-primary">
                {gameState === 'ready'
                  ? 'Ready to Run?'
                  : score >= bestScore && score > 0
                  ? `New High Score: ${score}!`
                  : `Game Over · Score ${score}`}
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  startGame();
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-espresso px-5 font-mono text-xs font-bold text-marigold shadow-sm hover:scale-105 transition-transform"
              >
                {gameState === 'ready' ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Start Cat Runner</span>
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

        {/* Instant Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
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
              <span>Retry</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default NotFoundAndOfflinePage;
