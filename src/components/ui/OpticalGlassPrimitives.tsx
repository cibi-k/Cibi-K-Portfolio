import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';

export interface LiquidTabOption<T extends string> {
  id: T;
  label: string;
  count?: string | number;
}

interface LiquidGlassTabsProps<T extends string> {
  options: LiquidTabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  ariaLabel: string;
  className?: string;
}

export function LiquidGlassTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  className = '',
}: LiquidGlassTabsProps<T>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-full smoked-optical-glass p-1.5 ${className}`}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative shrink-0 min-h-[38px] rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
              active ? 'text-espresso' : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 380, damping: 28, mass: 0.85 }
                }
                className="absolute inset-0 rounded-full bg-marigold shadow-sm"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
              <span>{opt.label}</span>
              {opt.count !== undefined && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-espresso/15 text-espresso' : 'bg-surface-inset text-ink-secondary'
                  }`}
                >
                  {opt.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface MagneticActionProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticAction: React.FC<MagneticActionProps> = ({
  children,
  className = '',
  strength = 0.22,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, dx * strength)));
    rawY.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface SplitConfirmButtonProps {
  idleLabel: string;
  confirmedLabel?: string;
  onAction: () => Promise<void> | void;
  icon?: React.ReactNode;
  className?: string;
}

export const SplitConfirmButton: React.FC<SplitConfirmButtonProps> = ({
  idleLabel,
  confirmedLabel = 'Done',
  onAction,
  icon,
  className = '',
}) => {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'verified'>('idle');

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (phase === 'loading') return;
    setPhase('loading');
    try {
      await onAction();
      setPhase('verified');
      window.setTimeout(() => setPhase('idle'), 1600);
    } catch {
      setPhase('idle');
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold transition-all duration-200 ${
        phase === 'verified'
          ? 'border-iris bg-iris text-white'
          : 'border-hairline bg-surface text-ink-primary hover:border-iris'
      } ${className}`}
    >
      {phase === 'loading' ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : phase === 'verified' ? (
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        icon
      )}
      <span>
        {phase === 'loading' ? 'Working...' : phase === 'verified' ? confirmedLabel : idleLabel}
      </span>
    </button>
  );
};

export const OpticalGlassSheenCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`liquid-glass-card optical-sheen relative overflow-hidden ${className}`}>
    {children}
  </div>
);
