import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const AmbientBackdrop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const orb1Y = useTransform(scrollY, [0, 2400], [0, -140]);
  const orb2Y = useTransform(scrollY, [0, 2400], [0, 160]);
  const orb3Y = useTransform(scrollY, [0, 2400], [0, -90]);
  const gridShiftY = useTransform(scrollY, [0, 2400], [0, -48]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Persistent full-viewport architectural dot-matrix + subtle geometric grid */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: gridShiftY }}
        className="absolute -inset-y-16 inset-x-0 bg-ambient-grid opacity-100"
      />

      {/* Subtle Figma-style studio crosshairs & coordinate guides */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-40 dark:opacity-30"
      >
        <g stroke="var(--iris)" strokeOpacity="0.24" strokeWidth="1">
          <path d="M96 120 H116 M106 110 V130" />
          <path d="M1320 140 H1340 M1330 130 V150" />
          <path d="M180 760 H200 M190 750 V770" />
          <path d="M1240 740 H1260 M1250 730 V750" />
          <path d="M710 90 H730 M720 80 V100" />
        </g>
        <circle
          cx="1260"
          cy="220"
          r="150"
          stroke="var(--amber)"
          strokeOpacity="0.14"
          strokeDasharray="4 8"
        />
        <circle
          cx="180"
          cy="680"
          r="180"
          stroke="var(--iris)"
          strokeOpacity="0.12"
          strokeDasharray="5 10"
        />
      </svg>

      {/* Slow-drifting Iris & Warm Amber Aurora Orbs with subtle scroll parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb1Y }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 32, -18, 0], scale: [1, 1.06, 0.97, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-24 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full blur-[95px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(88, 86, 214, 0.22) 0%, rgba(129, 140, 248, 0.08) 52%, transparent 75%)',
          }}
        />
      </motion.div>

      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb2Y }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -28, 22, 0], scale: [1, 0.95, 1.07, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[28%] -right-28 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full blur-[95px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, rgba(251, 191, 36, 0.06) 55%, transparent 76%)',
          }}
        />
      </motion.div>

      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb3Y }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 24, -20, 0], scale: [1, 1.05, 0.98, 1] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 left-[22%] h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] rounded-full blur-[100px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(88, 86, 214, 0.14) 0%, rgba(245, 158, 11, 0.11) 50%, transparent 75%)',
          }}
        />
      </motion.div>
    </div>
  );
};
