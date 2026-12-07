import React, { useEffect, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

export type CatMood =
  | 'idle'
  | 'walking'
  | 'curious'
  | 'excited'
  | 'surprised'
  | 'happy'
  | 'scrollDown'
  | 'zoom'
  | 'perk';

interface ThemeCatMascotProps {
  mood?: CatMood;
  facingRight?: boolean;
  jiggling?: boolean;
  confused?: boolean;
  showBadge?: boolean;
  className?: string;
}

const MOOD_BADGE: Partial<Record<CatMood, { text: string; tone: string }>> = {
  curious: { text: '?', tone: 'bg-iris text-white border-white/60' },
  excited: { text: '♪', tone: 'bg-marigold text-espresso border-white/70' },
  surprised: { text: '!', tone: 'bg-amber text-espresso border-white/80' },
  happy: { text: '♥ ✦', tone: 'bg-iris text-white border-amber/70' },
  scrollDown: { text: '↓', tone: 'bg-espresso text-marigold border-iris/60' },
  zoom: { text: 'wheee!', tone: 'bg-marigold text-espresso border-white/80' },
  perk: { text: '↑ ?', tone: 'bg-iris text-white border-white/60' },
};

export const ThemeCatMascot: React.FC<ThemeCatMascotProps> = ({
  mood = 'idle',
  facingRight = true,
  jiggling = false,
  confused = false,
  showBadge = false,
  className = 'h-14 w-14',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const effectiveMood: CatMood = confused ? 'curious' : mood;
  const isWalking =
    effectiveMood === 'walking' ||
    effectiveMood === 'excited' ||
    effectiveMood === 'zoom';
  const stepDuration =
    effectiveMood === 'zoom' ? 0.2 : effectiveMood === 'excited' ? 0.28 : 0.42;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 24 });

  const pupilX = useTransform(smoothX, [-1, 1], [-1.8, 1.8]);
  const pupilY = useTransform(smoothY, [-1, 1], [-1.5, 1.5]);
  const headRotate = useTransform(smoothX, [-1, 1], [-6, 6]);
  const earSkew = useTransform(smoothX, [-1, 1], [-5, 5]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      const cx = rect ? rect.left + rect.width / 2 : window.innerWidth - 120;
      const cy = rect ? rect.top + rect.height / 2 : window.innerHeight - 60;
      const dx = Math.max(
        -1,
        Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.35, 220))
      );
      const dy = Math.max(
        -1,
        Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.35, 220))
      );
      // Flip horizontal pupil offset when sprite is mirrored horizontally
      rawX.set(facingRight ? dx : -dx);
      rawY.set(dy);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [rawX, rawY, shouldReduceMotion, facingRight]);

  const badge = showBadge ? MOOD_BADGE[effectiveMood] : undefined;

  return (
    <div ref={containerRef} className={`relative shrink-0 ${className}`} aria-hidden="true">
      {/* Floating Reaction Micro-Badge */}
      <AnimatePresence>
        {badge && (
          <motion.span
            key={effectiveMood}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6, scale: 0.7 }}
            animate={{ opacity: 1, y: -4, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.75 }}
            transition={{ duration: 0.22 }}
            className={`pointer-events-none absolute -top-3 right-0 z-20 rounded-full border px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none shadow-sm ${badge.tone}`}
          >
            {badge.text}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : jiggling || effectiveMood === 'happy'
            ? { y: [0, -10, 0, -6, 0], rotate: [0, -10, 10, -6, 0], scale: [1, 1.14, 0.96, 1.08, 1] }
            : effectiveMood === 'surprised' || effectiveMood === 'perk'
            ? { y: [0, -11, 0], scale: [1, 1.12, 1] }
            : effectiveMood === 'scrollDown'
            ? { y: [0, 3, 0], rotate: [0, 6, 0] }
            : isWalking
            ? { y: [0, -3.5, 0, -3.5, 0] }
            : effectiveMood === 'curious'
            ? { rotate: [-4, 4, -4], y: [0, -2, 0] }
            : { y: [0, -2.5, 0] }
        }
        transition={
          jiggling || effectiveMood === 'happy'
            ? { duration: 0.55, ease: 'easeInOut' }
            : effectiveMood === 'surprised'
            ? { duration: 0.36, ease: 'easeOut' }
            : isWalking
            ? { duration: stepDuration * 2, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
        }
        className="h-full w-full"
        style={{ transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)' }}
      >
        <svg viewBox="0 0 72 68" fill="none" className="h-full w-full drop-shadow-md">
          {/* Swaying Tail */}
          <motion.path
            d="M16 42 C7 40, 4 30, 10 24"
            stroke="#F59E0B"
            strokeWidth="4.2"
            strokeLinecap="round"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    d: isWalking
                      ? [
                          'M16 42 C7 40, 4 30, 10 24',
                          'M16 42 C6 35, 8 24, 15 21',
                          'M16 42 C7 40, 4 30, 10 24',
                        ]
                      : [
                          'M16 42 C7 40, 4 30, 10 24',
                          'M16 42 C5 38, 6 27, 12 22',
                          'M16 42 C7 40, 4 30, 10 24',
                        ],
                  }
            }
            transition={{
              duration: effectiveMood === 'excited' ? 0.55 : 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Back Left Paw (walks opposite to Front Left) */}
          <motion.rect
            x="20"
            y="49"
            width="6"
            height="12"
            rx="3"
            fill="#14162B"
            stroke="#818CF8"
            strokeWidth="1.3"
            animate={
              shouldReduceMotion
                ? undefined
                : isWalking
                ? { rotate: [-22, 22, -22], y: [0, -2, 0] }
                : { rotate: 0, y: 0 }
            }
            transition={
              isWalking
                ? { duration: stepDuration, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            style={{ transformOrigin: '23px 49px' }}
          />

          {/* Back Right Paw */}
          <motion.rect
            x="27"
            y="49"
            width="6"
            height="12"
            rx="3"
            fill="#1D203D"
            stroke="#818CF8"
            strokeWidth="1.3"
            animate={
              shouldReduceMotion
                ? undefined
                : isWalking
                ? { rotate: [22, -22, 22], y: [-2, 0, -2] }
                : { rotate: 0, y: 0 }
            }
            transition={
              isWalking
                ? { duration: stepDuration, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            style={{ transformOrigin: '30px 49px' }}
          />

          {/* Cat Body */}
          <rect
            x="16"
            y="34"
            width="32"
            height="20"
            rx="10"
            fill="#14162B"
            stroke="#818CF8"
            strokeWidth="1.6"
          />

          {/* Front Left Paw */}
          <motion.rect
            x="36"
            y="49"
            width="6"
            height="12"
            rx="3"
            fill="#1D203D"
            stroke="#818CF8"
            strokeWidth="1.3"
            animate={
              shouldReduceMotion
                ? undefined
                : isWalking
                ? { rotate: [24, -24, 24], y: [-2, 0, -2] }
                : { rotate: 0, y: 0 }
            }
            transition={
              isWalking
                ? { duration: stepDuration, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            style={{ transformOrigin: '39px 49px' }}
          />

          {/* Front Right Paw */}
          <motion.rect
            x="42"
            y="49"
            width="6"
            height="12"
            rx="3"
            fill="#14162B"
            stroke="#F59E0B"
            strokeWidth="1.3"
            animate={
              shouldReduceMotion
                ? undefined
                : isWalking
                ? { rotate: [-24, 24, -24], y: [0, -2, 0] }
                : { rotate: 0, y: 0 }
            }
            transition={
              isWalking
                ? { duration: stepDuration, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            style={{ transformOrigin: '45px 49px' }}
          />

          {/* Tilting Head Group */}
          <motion.g
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotate:
                      effectiveMood === 'curious'
                        ? 10
                        : effectiveMood === 'scrollDown'
                        ? 14
                        : effectiveMood === 'perk'
                        ? -8
                        : effectiveMood === 'surprised'
                        ? -4
                        : headRotate,
                    transformOrigin: '40px 28px',
                  }
            }
          >
            {/* Left & Right Ears */}
            <motion.g
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotate: earSkew, transformOrigin: '29px 18px' }
              }
            >
              <path
                d="M25 22 L22 7 L34 15 Z"
                fill="#14162B"
                stroke="#818CF8"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M25.5 19 L24 11 L31 16 Z" fill="#F59E0B" fillOpacity="0.88" />
            </motion.g>

            <motion.g
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotate: earSkew, transformOrigin: '51px 18px' }
              }
            >
              <path
                d="M53 22 L56 7 L44 15 Z"
                fill="#14162B"
                stroke="#818CF8"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M52.5 19 L54 11 L47 16 Z" fill="#5856D6" fillOpacity="0.92" />
            </motion.g>

            {/* Cat Head */}
            <rect
              x="21"
              y="14"
              width="36"
              height="26"
              rx="13"
              fill="#14162B"
              stroke="#818CF8"
              strokeWidth="1.6"
            />

            {/* Forehead Iris Gem */}
            <circle cx="39" cy="19.5" r="2.1" fill="#5856D6" />

            {/* Eyes by Mood */}
            {effectiveMood === 'happy' ? (
              <g stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" fill="none">
                <path d="M29 27 Q31.5 23.5 34 27" />
                <path d="M44 27 Q46.5 23.5 49 27" />
              </g>
            ) : (
              <>
                <ellipse cx="31.5" cy="26.5" rx="3.4" ry="3.6" fill="#F59E0B" fillOpacity="0.22" />
                <ellipse cx="46.5" cy="26.5" rx="3.4" ry="3.6" fill="#F59E0B" fillOpacity="0.22" />
                <motion.g style={shouldReduceMotion ? undefined : { x: pupilX, y: pupilY }}>
                  <motion.ellipse
                    cx="31.5"
                    cy="26.5"
                    rx={effectiveMood === 'surprised' ? 3 : 2.3}
                    ry={effectiveMood === 'surprised' ? 3.5 : 2.7}
                    fill="#F59E0B"
                    animate={
                      shouldReduceMotion || effectiveMood === 'surprised'
                        ? undefined
                        : { scaleY: [1, 1, 0.1, 1, 1] }
                    }
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      times: [0, 0.88, 0.92, 0.96, 1],
                    }}
                    style={{ transformOrigin: '31.5px 26.5px' }}
                  />
                  <motion.ellipse
                    cx="46.5"
                    cy="26.5"
                    rx={effectiveMood === 'surprised' ? 3 : 2.3}
                    ry={effectiveMood === 'surprised' ? 3.5 : 2.7}
                    fill="#F59E0B"
                    animate={
                      shouldReduceMotion || effectiveMood === 'surprised'
                        ? undefined
                        : { scaleY: [1, 1, 0.1, 1, 1] }
                    }
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      times: [0, 0.88, 0.92, 0.96, 1],
                    }}
                    style={{ transformOrigin: '46.5px 26.5px' }}
                  />
                  <circle cx="32.2" cy="25.6" r="0.85" fill="#FFFFFF" />
                  <circle cx="47.2" cy="25.6" r="0.85" fill="#FFFFFF" />
                </motion.g>
              </>
            )}

            {/* Nose & Whiskers */}
            <polygon points="39,30 37.3,32 40.7,32" fill="#FBBF24" />
            <path
              d="M24 29.5 H28 M24 32 H28 M50 29.5 H54 M50 32 H54"
              stroke="#9CA3C4"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
};
