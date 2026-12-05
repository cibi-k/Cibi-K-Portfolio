import React from 'react';

export const ThreeRaySparkle: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6 text-marigold',
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M7 21L19 9M6 12L11 4M16 22L24 17"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

export const FourPointSparkle: React.FC<{ className?: string }> = ({
  className = 'w-3.5 h-3.5 text-marigold',
}) => (
  <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
    <path d="M10 1L12.3 7.7L19 10L12.3 12.3L10 19L7.7 12.3L1 10L7.7 7.7L10 1Z" />
  </svg>
);
