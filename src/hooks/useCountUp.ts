// src/hooks/useCountUp.ts
import { useEffect, useState } from 'react';

export function useCountUp(
  target: number,
  isVisible: boolean,
  duration = 1200,
  decimals = 0
): string {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    let start = 0;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * easeOut;

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    };

    const id = requestAnimationFrame(update);
    return () => cancelAnimationFrame(id);
  }, [target, isVisible, duration]);

  return count.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
