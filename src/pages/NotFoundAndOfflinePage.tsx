import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Award, FolderGit2, Mail, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { ThemeCatMascot } from '@/components/ui/ThemeCatMascot';

export const NotFoundAndOfflinePage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [reconnectedNotice, setReconnectedNotice] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setReconnectedNotice(true);
      window.setTimeout(() => setReconnectedNotice(false), 3500);
    };
    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <section className="page-container relative py-16 sm:py-24 min-h-[75vh] flex items-center justify-center overflow-hidden">
      {/* Floating Liquid Glass Orbs */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [-12, 12, -12], x: [0, 14, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-[8%] h-20 w-20 rounded-[24px] liquid-glass opacity-75 hidden sm:block"
      />
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [10, -14, 10], rotate: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[10%] h-16 w-16 rounded-full border border-amber/40 bg-amber/20 backdrop-blur-md hidden sm:block"
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl liquid-glass-card p-7 sm:p-11 text-center space-y-7 overflow-hidden"
      >
        {/* Telemetry Status Pill */}
        <div className="flex items-center justify-center">
          <motion.span
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.03, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-semibold ${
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
                    : 'HTTP 404 • Signal Lost on Route'}
                </span>
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Network Offline • Waiting for Connection</span>
              </>
            )}
          </motion.span>
        </div>

        {/* Animated Radar / Scan Ring + Confused Mouse-Tracking Cat Mascot */}
        <div className="flex flex-col items-center gap-5">
          <div className="relative h-32 w-32 flex items-center justify-center">
            <motion.div
              animate={shouldReduceMotion ? undefined : { scale: [0.9, 1.35], opacity: [0.55, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-iris/50"
            />
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
              className="absolute inset-1 rounded-full border border-dashed border-amber/50"
            />
            <div className="relative z-10 inline-flex h-24 w-24 items-center justify-center rounded-[28px] liquid-glass border border-iris/35 shadow-studio">
              <ThemeCatMascot confused className="h-20 w-20" />
            </div>
          </div>

          <motion.h1
            animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-ink-primary"
          >
            {isOnline ? (
              <>
                4<span className="text-iris">0</span>
                <span className="text-amber">4</span>
              </>
            ) : (
              <>
                Off<span className="text-amber">line</span>
              </>
            )}
          </motion.h1>

          <p className="text-sm sm:text-base text-ink-secondary max-w-md mx-auto leading-relaxed">
            {isOnline
              ? "Even Cibi's curious AI cat couldn't locate this route. Jump straight back to verified projects, credentials, or direct contact."
              : 'Your internet connection appears to be offline. This page is cached via Service Worker and will auto-reconnect as soon as your network returns.'}
          </p>
        </div>

        {/* Interactive Floating Action Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-espresso px-5 font-mono text-xs font-bold text-marigold hover:bg-espresso-charcoal transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </motion.div>

          <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface px-5 font-mono text-xs font-semibold text-ink-primary hover:border-iris transition-colors"
            >
              <FolderGit2 className="h-4 w-4 text-iris" aria-hidden="true" />
              <span>Projects</span>
            </Link>
          </motion.div>

          <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/certificates"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface px-5 font-mono text-xs font-semibold text-ink-primary hover:border-amber transition-colors"
            >
              <Award className="h-4 w-4 text-amber" aria-hidden="true" />
              <span>Certificates</span>
            </Link>
          </motion.div>

          <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface px-5 font-mono text-xs font-semibold text-ink-primary hover:border-iris transition-colors"
            >
              <Mail className="h-4 w-4 text-iris" aria-hidden="true" />
              <span>Contact</span>
            </Link>
          </motion.div>

          {!isOnline && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-iris/40 bg-iris/15 px-5 font-mono text-xs font-semibold text-iris"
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
