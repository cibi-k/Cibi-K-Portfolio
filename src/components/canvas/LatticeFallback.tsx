// src/components/canvas/LatticeFallback.tsx
import React from 'react';
import { relationshipData } from '@/data/relationships';

export const LatticeFallback: React.FC<{ className?: string }> = ({ className = '' }) => {
  // Pre-calculated normalized 2D spatial positions for static representation
  const nodePositions: Record<string, { x: number; y: number }> = {
    'node-cpp': { x: 30, y: 35 },
    'node-dsa': { x: 50, y: 25 },
    'node-python': { x: 65, y: 40 },
    'node-react': { x: 35, y: 65 },
    'node-supabase': { x: 25, y: 75 },
    'node-rag': { x: 75, y: 55 },
    'node-kce-bus': { x: 30, y: 85 },
    'node-edupulse': { x: 70, y: 75 },
    'node-road-memory': { x: 80, y: 35 },
    'node-nit-trichy': { x: 85, y: 80 },
    'node-iit-madras': { x: 88, y: 20 },
    'node-leetcode': { x: 45, y: 15 },
    'node-codechef': { x: 60, y: 15 },
    'node-codeforces': { x: 20, y: 25 },
  };

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full max-w-[420px] max-h-[420px] opacity-40 dark:opacity-60"
      >
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Edges */}
        {relationshipData.edges.map((edge, i) => {
          const p1 = nodePositions[edge.source] || { x: 50, y: 50 };
          const p2 = nodePositions[edge.target] || { x: 50, y: 50 };
          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="hsl(var(--primary))"
              strokeWidth={edge.weight * 0.4}
              strokeOpacity="0.3"
              strokeDasharray={edge.relationship === 'practiced_on' ? '1 1' : 'none'}
            />
          );
        })}

        {/* Nodes */}
        {relationshipData.nodes.map((node) => {
          const pos = nodePositions[node.id] || { x: 50, y: 50 };
          return (
            <g key={node.id}>
              <circle
                cx={pos.x}
                cy={pos.y}
                r={node.importance * 2.2}
                fill="url(#nodeGlow)"
              />
              <circle
                cx={pos.x}
                cy={pos.y}
                r={node.importance * 1.2}
                fill="hsl(var(--primary))"
                stroke="hsl(var(--surface-2))"
                strokeWidth="0.5"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
