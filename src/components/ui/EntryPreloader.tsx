import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { WEB_LOGO_URL } from '@/lib/webLogo';

export const EntryPreloader: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (/bot|crawl|spider|googlebot|bingbot|slurp|duckduckbot/i.test(navigator.userAgent)) {
      return false;
    }
    try {
      return !window.sessionStorage.getItem('cibik_preloaded');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const duration = shouldReduceMotion ? 200 : 950;
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem('cibik_preloaded', '1');
      } catch {
        // ignore storage restrictions
      }
    }, duration);
    return () => window.clearTimeout(timer);
  }, [visible, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="entry-preloader"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.04, filter: 'blur(8px)' }
          }
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas overflow-hidden px-6"
          role="status"
          aria-live="polite"
          aria-label="Initializing cibik.dev"
        >
          {/* Architectural grid + Iris & Amber light sweeps */}
          <div className="pointer-events-none absolute inset-0 bg-ambient-grid opacity-95" />
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: 360, scale: [1, 1.08, 1] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full blur-[90px]"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(88, 86, 214, 0.28), rgba(245, 158, 11, 0.22), rgba(88, 86, 214, 0.28))',
            }}
          />

          {/* Rotating / Pulsing Liquid Glass Ring + Web Logo */}
          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="relative h-28 w-28 flex items-center justify-center">
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-transparent"
                style={{
                  borderTopColor: '#5856D6',
                  borderRightColor: '#F59E0B',
                }}
              />
              <motion.div
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-22 w-22 rounded-[26px] liquid-glass p-3 shadow-studio-dark flex items-center justify-center"
              >
                <img
                  src={WEB_LOGO_URL}
                  alt="Cibi K Logo"
                  className="h-14 w-14 object-contain rounded-xl"
                />
              </motion.div>
            </div>

            <div className="text-center space-y-2">
              <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-ink-primary">
                Initializing <span className="text-iris">cibik.dev</span> ·{' '}
                <span className="text-amber">Systems &amp; AI</span>
              </p>
              <div className="mx-auto h-1 w-40 overflow-hidden rounded-full bg-surface-inset border border-hairline">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: shouldReduceMotion ? 0.15 : 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-iris via-amber to-iris"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
