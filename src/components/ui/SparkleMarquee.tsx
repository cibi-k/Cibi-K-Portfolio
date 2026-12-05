import React from 'react';
import { MARQUEE_ITEMS } from '@/data/portfolio';
import { FourPointSparkle } from './SparkleAccent';

export const SparkleMarquee: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="w-full overflow-hidden border-y border-espresso-charcoal bg-espresso py-4 text-cream"
      aria-label="Engineering capabilities ticker"
    >
      <div className="marquee-track flex items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="px-6 font-display text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap">
              {item}
            </span>
            <FourPointSparkle className="h-4 w-4 text-marigold shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
