import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export const ScenicThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to Aurora Mist Light Mode' : 'Switch to Velvet Night Dark Mode'}
      onClick={toggleTheme}
      className="relative inline-flex h-10 w-20 shrink-0 cursor-pointer items-center rounded-full border border-hairline p-1 transition-colors duration-300"
      style={{
        backgroundColor: isDark ? 'rgba(9, 10, 20, 0.85)' : 'rgba(229, 227, 248, 0.9)',
        boxShadow: isDark
          ? 'inset 0 2px 6px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(255, 255, 255, 0.08)'
          : 'inset 0 2px 6px rgba(20, 22, 43, 0.14), 0 1px 0 rgba(255, 255, 255, 0.9)',
      }}
    >
      {/* Subtle track icons */}
      <span className="pointer-events-none absolute left-2.5 text-amber/60" aria-hidden="true">
        <Sun className="h-3.5 w-3.5" />
      </span>
      <span className="pointer-events-none absolute right-2.5 text-iris/70" aria-hidden="true">
        <Moon className="h-3.5 w-3.5" />
      </span>

      {/* Sculpted 3D Gliding Disc Thumb */}
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full ${
          isDark ? 'ml-auto' : 'ml-0'
        }`}
        style={{
          backgroundColor: isDark ? '#5856D6' : '#F59E0B',
          backdropFilter: isDark ? 'blur(12px)' : undefined,
          boxShadow: isDark
            ? '0 3px 0 #3730A3, 0 6px 14px rgba(88, 86, 214, 0.45)'
            : '0 3px 0 #B45309, 0 6px 14px rgba(245, 158, 11, 0.4)',
        }}
      >
        {isDark ? (
          <Moon className="h-4 w-4 text-white" aria-hidden="true" />
        ) : (
          <Sun className="h-4 w-4 text-white" aria-hidden="true" />
        )}
      </motion.span>
    </button>
  );
};
