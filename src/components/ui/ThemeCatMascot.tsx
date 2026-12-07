import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export type CatMood =
  | 'idle'
  | 'strolling'
  | 'curious'
  | 'sleepy'
  | 'playful'
  | 'alert'
  | 'purr'
  | 'zoom'
  | 'happy';

interface ThemeCatMascotProps {
  mood?: CatMood;
  facingRight?: boolean;
  jiggling?: boolean;
  confused?: boolean;
  showBadge?: boolean;
  className?: string;
}

const MOOD_BADGE: Partial<Record<CatMood, { text: string; tone: string }>> = {
  strolling: { text: 'stroll', tone: 'bg-surface/95 text-ink-primary border-hairline' },
  curious: { text: '?', tone: 'bg-iris text-white border-white/60' },
  sleepy: { text: 'zzz', tone: 'bg-espresso text-iris border-iris/50' },
  playful: { text: '♪', tone: 'bg-marigold text-espresso border-white/70' },
  alert: { text: '!', tone: 'bg-amber text-espresso border-white/80' },
  purr: { text: 'purr ♥', tone: 'bg-iris text-white border-amber/70' },
  zoom: { text: 'zoom!', tone: 'bg-marigold text-espresso border-white/80' },
  happy: { text: '♥ ✦', tone: 'bg-iris text-white border-amber/70' },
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

  const effectiveMood: CatMood = confused ? 'curious' : mood;
  const isWalking =
    effectiveMood === 'strolling' ||
    effectiveMood === 'playful' ||
    effectiveMood === 'zoom';
  const stepDuration =
    effectiveMood === 'zoom' ? 0.2 : effectiveMood === 'playful' ? 0.28 : 0.42;

  const badge = showBadge ? MOOD_BADGE[effectiveMood] : undefined;

  return (
    <div className={`relative shrink-0 ${className}`} aria-hidden="true">
      {/* Floating Reaction Micro-Badge */}
      <AnimatePresence>
        {badge && (
          <motion.span
            key={effectiveMood}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6, scale: 0.7 }}
            animate={{ opacity: 1, y: -5, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.75 }}
            transition={{ duration: 0.22 }}
            className={`pointer-events-none absolute -top-3 right-0 z-20 rounded-full border px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none shadow-sm whitespace-nowrap ${badge.tone}`}
          >
            {badge.text}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : jiggling || effectiveMood === 'happy' || effectiveMood === 'purr'
            ? { y: [0, -10, 0, -6, 0], rotate: [0, -9, 9, -5, 0], scale: [1, 1.14, 0.96, 1.07, 1] }
            : effectiveMood === 'alert'
            ? { y: [0, -11, 0], scale: [1, 1.1, 1] }
            : effectiveMood === 'sleepy'
            ? { y: [0, 2, 0], scaleY: [1, 0.96, 1] }
            : isWalking
            ? { y: [0, -3.5, 0, -3.5, 0] }
            : effectiveMood === 'curious'
            ? { rotate: [-4, 4, -4], y: [0, -2, 0] }
            : { y: [0, -2.5, 0] }
        }
        transition={
          jiggling || effectiveMood === 'happy' || effectiveMood === 'purr'
            ? { duration: 0.55, ease: 'easeInOut' }
            : effectiveMood === 'alert'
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
              duration: effectiveMood === 'zoom' || effectiveMood === 'playful' ? 0.55 : 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Back Left Paw */}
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

          {/* Head Group */}
          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    rotate:
                      effectiveMood === 'curious'
                        ? 10
                        : effectiveMood === 'sleepy'
                        ? 6
                        : effectiveMood === 'alert'
                        ? -5
                        : 0,
                  }
            }
            transition={{ duration: 0.3 }}
            style={{ transformOrigin: '40px 28px' }}
          >
            {/* Left & Right Ears */}
            <path
              d="M25 22 L22 7 L34 15 Z"
              fill="#14162B"
              stroke="#818CF8"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M25.5 19 L24 11 L31 16 Z" fill="#F59E0B" fillOpacity="0.88" />

            <path
              d="M53 22 L56 7 L44 15 Z"
              fill="#14162B"
              stroke="#818CF8"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M52.5 19 L54 11 L47 16 Z" fill="#5856D6" fillOpacity="0.92" />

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
            {effectiveMood === 'happy' || effectiveMood === 'purr' ? (
              <g stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" fill="none">
                <path d="M29 27 Q31.5 23.5 34 27" />
                <path d="M44 27 Q46.5 23.5 49 27" />
              </g>
            ) : effectiveMood === 'sleepy' ? (
              <g stroke="#818CF8" strokeWidth="2" strokeLinecap="round" fill="none">
                <path d="M29 26.5 H34" />
                <path d="M44 26.5 H49" />
              </g>
            ) : (
              <>
                <ellipse cx="31.5" cy="26.5" rx="3.4" ry="3.6" fill="#F59E0B" fillOpacity="0.22" />
                <ellipse cx="46.5" cy="26.5" rx="3.4" ry="3.6" fill="#F59E0B" fillOpacity="0.22" />
                <motion.ellipse
                  cx="31.5"
                  cy="26.5"
                  rx={effectiveMood === 'alert' ? 3 : 2.3}
                  ry={effectiveMood === 'alert' ? 3.5 : 2.7}
                  fill="#F59E0B"
                  animate={
                    shouldReduceMotion || effectiveMood === 'alert'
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
                  rx={effectiveMood === 'alert' ? 3 : 2.3}
                  ry={effectiveMood === 'alert' ? 3.5 : 2.7}
                  fill="#F59E0B"
                  animate={
                    shouldReduceMotion || effectiveMood === 'alert'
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
