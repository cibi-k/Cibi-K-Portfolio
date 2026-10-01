// src/components/practice/CodingHeatmap.tsx
import React, { useMemo, useState } from 'react';
import { generateCodingHeatmapData } from '@/data/coding-activity';
import { HeatmapDay } from '@/data/types';

export const CodingHeatmap: React.FC = () => {
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);
  const data = useMemo(() => generateCodingHeatmapData(), []);

  // Organize 112 days into 16 weeks of 7 days
  const weeks = useMemo(() => {
    const res: HeatmapDay[][] = [];
    for (let i = 0; i < data.length; i += 7) {
      res.push(data.slice(i, i + 7));
    }
    return res;
  }, [data]);

  const getColorClass = (count: number) => {
    if (count === 0) return 'bg-surface-1 border border-border-subtle';
    if (count <= 2) return 'bg-primary/25 border border-primary/30';
    if (count <= 4) return 'bg-primary/55 border border-primary/60';
    return 'bg-primary border border-primary text-primary-foreground';
  };

  return (
    <div className="workshop-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
        <div>
          <h3 className="font-serif text-lg font-bold text-foreground">
            Continuous Practice Log
          </h3>
          <p className="font-mono text-xs text-muted-foreground">
            16-Week Algorithmic Consistency Index
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-surface-1 border border-border-subtle" />
          <span className="w-2.5 h-2.5 rounded-sm bg-primary/25 border border-primary/30" />
          <span className="w-2.5 h-2.5 rounded-sm bg-primary/55 border border-primary/60" />
          <span className="w-2.5 h-2.5 rounded-sm bg-primary border border-primary" />
          <span>More</span>
        </div>
      </div>

      {/* Heatmap Grid Wrapper */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[620px]">
          <div className="flex gap-1.5">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5 flex-1">
                {week.map((day) => (
                  <button
                    key={day.date}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onClick={() => setHoveredDay(day)}
                    aria-label={`${day.date}: ${day.count} problems solved`}
                    className={`h-3.5 w-full rounded-sm transition-transform duration-150 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-primary ${getColorClass(
                      day.count
                    )}`}
                  />
                ))}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-3 font-mono text-[10px] text-muted-foreground px-1">
            <span>~4 Months Ago</span>
            <span>2 Months Ago</span>
            <span>Current Week</span>
          </div>
        </div>
      </div>

      {/* Hover Info Banner */}
      <div className="min-h-[28px] p-2 rounded-lg bg-surface-1 border border-border-subtle flex items-center justify-between text-xs font-mono">
        {hoveredDay ? (
          <>
            <span className="text-foreground font-semibold">
              {new Date(hoveredDay.date).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span className="text-primary font-medium">{hoveredDay.details}</span>
          </>
        ) : (
          <span className="text-muted-foreground text-[11px]">
            Hover or tap any day cell to inspect problem solving volume.
          </span>
        )}
      </div>
    </div>
  );
};
