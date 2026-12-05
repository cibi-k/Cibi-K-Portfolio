import React from 'react';

export type TechPatternVariant = 'hero' | 'engineering' | 'research' | 'blueprint';

interface TechPatternOverlayProps {
  variant: TechPatternVariant;
  accentColor?: string;
}

export const TechPatternOverlay: React.FC<TechPatternOverlayProps> = ({
  variant,
  accentColor = '#FBA918',
}) => {
  if (variant === 'hero') {
    return (
      <svg
        viewBox="0 0 1200 680"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55 dark:opacity-45"
        aria-hidden="true"
      >
        {/* Architectural Crosshair Ticks (+) */}
        <g stroke="var(--ink-secondary)" strokeOpacity="0.28" strokeWidth="1">
          <path d="M90 80 H114 M102 68 V92" />
          <path d="M580 55 H604 M592 43 V67" />
          <path d="M1080 95 H1104 M1092 83 V107" />
          <path d="M140 580 H164 M152 568 V592" />
          <path d="M620 600 H644 M632 588 V612" />
          <path d="M1040 570 H1064 M1052 558 V582" />
        </g>

        {/* PCB Circuit-Board Trace Lines with Micro-Nodes */}
        <g stroke={accentColor} strokeOpacity="0.28" strokeWidth="1.2">
          <path d="M40 150 H220 L255 185 H430" />
          <circle cx="220" cy="150" r="3" fill={accentColor} fillOpacity="0.55" />
          <circle cx="430" cy="185" r="3" fill={accentColor} fillOpacity="0.55" />

          <path d="M1160 510 H980 L945 475 H790" />
          <circle cx="980" cy="510" r="3" fill={accentColor} fillOpacity="0.55" />
          <circle cx="790" cy="475" r="3" fill={accentColor} fillOpacity="0.55" />

          <path d="M840 120 H980 L1015 155 H1140" />
          <circle cx="840" cy="120" r="2.5" fill={accentColor} fillOpacity="0.45" />
        </g>
      </svg>
    );
  }

  if (variant === 'engineering') {
    return (
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50 dark:opacity-40"
        aria-hidden="true"
      >
        <defs>
          <pattern id="iso-eng-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M48 0 L0 24 L48 48 M0 0 L48 24 L0 48"
              stroke="var(--ink-secondary)"
              strokeOpacity="0.14"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>
        <rect width="1200" height="600" fill="url(#iso-eng-grid)" />
        {/* Coordinate Axis Markers */}
        <g stroke={accentColor} strokeOpacity="0.35" strokeWidth="1.2">
          <path d="M48 40 V88 M24 64 H72" />
          <path d="M1152 512 V560 M1128 536 H1176" />
        </g>
      </svg>
    );
  }

  if (variant === 'research') {
    return (
      <svg
        viewBox="0 0 1200 500"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55 dark:opacity-45"
        aria-hidden="true"
      >
        {/* Sinusoidal Data-Wave Contours */}
        <path
          d="M0 160 Q150 100 300 160 T600 160 T900 160 T1200 160"
          stroke={accentColor}
          strokeOpacity="0.22"
          strokeWidth="1.4"
        />
        <path
          d="M0 205 Q150 145 300 205 T600 205 T900 205 T1200 205"
          stroke="var(--ink-secondary)"
          strokeOpacity="0.16"
          strokeWidth="1.1"
        />
        <path
          d="M0 250 Q150 190 300 250 T600 250 T900 250 T1200 250"
          stroke={accentColor}
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        {/* Geometric Corner Viewfinder Brackets */}
        <g stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.5">
          <path d="M28 52 V28 H52" />
          <path d="M1172 52 V28 H1148" />
          <path d="M28 448 V472 H52" />
          <path d="M1172 448 V472 H1148" />
        </g>
      </svg>
    );
  }

  return <div className="pointer-events-none absolute inset-0 bg-blueprint-hatch" aria-hidden="true" />;
};
