import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

interface ThemeCatMascotProps {
  jiggling?: boolean;
  confused?: boolean;
  className?: string;
}

export const ThemeCatMascot: React.FC<ThemeCatMascotProps> = ({
  jiggling = false,
  confused = false,
  className = 'h-10 w-10',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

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
      const cx = rect ? rect.left + rect.width / 2 : window.innerWidth - 80;
      const cy = rect ? rect.top + rect.height / 2 : window.innerHeight - 60;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.4, 240)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.4, 240)));
      rawX.set(dx);
      rawY.set(dy);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [rawX, rawY, shouldReduceMotion]);

  return (
    <div ref={containerRef} className={`relative shrink-0 ${className}`} aria-hidden="true">
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : jiggling
            ? { rotate: [0, -14, 14, -10, 8, 0], scale: [1, 1.16, 0.96, 1.08, 1] }
            : confused
            ? { rotate: [-4, 5, -4], y: [0, -3, 0] }
            : { y: [0, -3.5, 0] }
        }
        transition={
          jiggling
            ? { duration: 0.52, ease: 'easeInOut' }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className="h-full w-full"
      >
        <svg viewBox="0 0 64 64" fill="none" className="h-full w-full drop-shadow-sm">
          {/* Swaying Tail */}
          <motion.path
            d="M46 47 C55 46, 59 37, 54 31"
            stroke="#F59E0B"
            strokeWidth="4.5"
            strokeLinecap="round"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    d: [
                      'M46 47 C55 46, 59 37, 54 31',
                      'M46 47 C57 43, 60 33, 52 28',
                      'M46 47 C55 46, 59 37, 54 31',
                    ],
                  }
            }
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Cat Body */}
          <rect
            x="16"
            y="33"
            width="30"
            height="22"
            rx="11"
            fill="#14162B"
            stroke="#818CF8"
            strokeWidth="1.6"
          />

          {/* Tilting Head Group */}
          <motion.g
            style={
              shouldReduceMotion
                ? undefined
                : { rotate: headRotate, transformOrigin: '31px 30px' }
            }
          >
            {/* Left & Right Ears tracking cursor angle */}
            <motion.g
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotate: earSkew, transformOrigin: '20px 20px' }
              }
            >
              <path
                d="M17 24 L14 10 L26 17 Z"
                fill="#14162B"
                stroke="#818CF8"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M17.5 21 L16 13.5 L23 18 Z" fill="#F59E0B" fillOpacity="0.88" />
            </motion.g>

            <motion.g
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotate: earSkew, transformOrigin: '42px 20px' }
              }
            >
              <path
                d="M45 24 L48 10 L36 17 Z"
                fill="#14162B"
                stroke="#818CF8"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M44.5 21 L46 13.5 L39 18 Z" fill="#5856D6" fillOpacity="0.92" />
            </motion.g>

            {/* Cat Head */}
            <rect
              x="13"
              y="16"
              width="36"
              height="26"
              rx="13"
              fill="#14162B"
              stroke="#818CF8"
              strokeWidth="1.6"
            />

            {/* Forehead Iris Gem */}
            <circle cx="31" cy="21.5" r="2.1" fill="#5856D6" />

            {/* Eye Sockets */}
            <ellipse cx="23.5" cy="28.5" rx="3.2" ry="3.4" fill="#F59E0B" fillOpacity="0.24" />
            <ellipse cx="38.5" cy="28.5" rx="3.2" ry="3.4" fill="#F59E0B" fillOpacity="0.24" />

            {/* Mouse-Tracking & Blinking Pupils */}
            <motion.g
              style={shouldReduceMotion ? undefined : { x: pupilX, y: pupilY }}
            >
              <motion.ellipse
                cx="23.5"
                cy="28.5"
                rx="2.3"
                ry="2.7"
                fill="#F59E0B"
                animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  times: [0, 0.88, 0.92, 0.96, 1],
                }}
                style={{ transformOrigin: '23.5px 28.5px' }}
              />
              <motion.ellipse
                cx="38.5"
                cy="28.5"
                rx="2.3"
                ry="2.7"
                fill="#F59E0B"
                animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  times: [0, 0.88, 0.92, 0.96, 1],
                }}
                style={{ transformOrigin: '38.5px 28.5px' }}
              />
              <circle cx="24.1" cy="27.6" r="0.8" fill="#FFFFFF" />
              <circle cx="39.1" cy="27.6" r="0.8" fill="#FFFFFF" />
            </motion.g>

            {/* Nose & Whiskers */}
            <polygon points="31,32 29.3,34 32.7,34" fill="#FBBF24" />
            <path
              d="M16 31.5 H20 M16 34 H20 M42 31.5 H46 M42 34 H46"
              stroke="#9CA3C4"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Confused Question Mark when 404/Offline */}
          {confused && (
            <text
              x="51"
              y="14"
              fill="#F59E0B"
              fontSize="13"
              fontWeight="800"
              fontFamily="monospace"
            >
              ?
            </text>
          )}
        </svg>
      </motion.div>
    </div>
  );
};
