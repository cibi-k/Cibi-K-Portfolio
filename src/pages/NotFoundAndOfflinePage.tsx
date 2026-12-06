import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, FolderGit2, Mail, RefreshCw, Wifi, WifiOff } from 'lucide-react';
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
    <section className="page-container py-20 sm:py-28 min-h-[72vh] flex items-center justify-center">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl liquid-glass-card p-7 sm:p-10 text-center space-y-7 relative overflow-hidden"
      >
        {/* Telemetry Status Pill */}
        <div className="flex items-center justify-center">
          <span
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
        </div>

        {/* Confused Mouse-Tracking Cat Mascot + 404 Telemetry */}
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex h-24 w-24 items-center justify-center rounded-[28px] liquid-glass border border-iris/35 shadow-studio">
            <ThemeCatMascot confused className="h-20 w-20" />
          </div>

          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-ink-primary">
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
          </h1>

          <p className="text-sm sm:text-base text-ink-secondary max-w-md mx-auto leading-relaxed">
            {isOnline
              ? "Even Cibi's curious AI cat couldn't find this route. Let's get you back to verified projects, credentials, or direct contact."
              : 'Your internet connection appears to be offline. This page is cached via Service Worker and will auto-reconnect as soon as your network returns.'}
          </p>
        </div>

        {/* 1-Click Navigation Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-espresso px-5 font-mono text-xs font-bold text-marigold hover:bg-espresso-charcoal transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface px-5 font-mono text-xs font-semibold text-ink-primary hover:border-iris transition-colors"
          >
            <FolderGit2 className="h-4 w-4 text-iris" aria-hidden="true" />
            <span>Explore Projects</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface px-5 font-mono text-xs font-semibold text-ink-primary hover:border-amber transition-colors"
          >
            <Mail className="h-4 w-4 text-amber" aria-hidden="true" />
            <span>Contact Cibi</span>
          </Link>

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
