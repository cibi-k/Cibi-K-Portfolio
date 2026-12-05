import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Brain, Code2, Cpu, Flag, GitPullRequest, Rocket, Sparkles } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

interface PrideMilestone {
  label: string;
  to: string;
  tone: 'iris' | 'amber';
  thumbSrc?: string;
  fallbackIcon: React.ReactNode;
}

const PRIDE_ROW_1: PrideMilestone[] = [
  {
    label: "TECHRAGA '26 — 1st Prize (FoodBridge)",
    to: '/achievements',
    tone: 'amber',
    thumbSrc: '/images/achievements/tech raga img 1.jpeg',
    fallbackIcon: <Award className="h-3.5 w-3.5 text-amber" aria-hidden="true" />,
  },
  {
    label: "Google Bengaluru — HAC'KP 2026 National Finalist",
    to: '/achievements',
    tone: 'iris',
    thumbSrc: '/images/achievements/hackp img 1.jpg',
    fallbackIcon: <Rocket className="h-3.5 w-3.5 text-iris" aria-hidden="true" />,
  },
  {
    label: 'NIT Trichy — AI For ALL Top 55 / 650+',
    to: '/achievements',
    tone: 'amber',
    thumbSrc: '/images/achievements/nit img 1.jpg',
    fallbackIcon: <Cpu className="h-3.5 w-3.5 text-amber" aria-hidden="true" />,
  },
  {
    label: 'Google Student Ambassador & GDG Core Member',
    to: '/experience',
    tone: 'iris',
    thumbSrc: '/images/achievements/Google ambasdor img 1.jpeg',
    fallbackIcon: <Sparkles className="h-3.5 w-3.5 text-iris" aria-hidden="true" />,
  },
];

const PRIDE_ROW_2: PrideMilestone[] = [
  {
    label: '2,847+ Algorithmic Problems Solved • 214-Day Streak',
    to: '/achievements',
    tone: 'iris',
    fallbackIcon: <Code2 className="h-3.5 w-3.5 text-iris" aria-hidden="true" />,
  },
  {
    label: 'ConG-MoE v2 Research — 74.49% Mixed Recall @ 0.33 ms',
    to: '/research',
    tone: 'amber',
    fallbackIcon: <Brain className="h-3.5 w-3.5 text-amber" aria-hidden="true" />,
  },
  {
    label: 'Open-Source Contributor — is-a-dev/register',
    to: '/achievements',
    tone: 'iris',
    thumbSrc: '/images/achievements/is-a-dev-accepted-mail.png',
    fallbackIcon: <GitPullRequest className="h-3.5 w-3.5 text-iris" aria-hidden="true" />,
  },
  {
    label: 'Smart India Hackathon (SIH) 2026 Institutional Nominee',
    to: '/achievements',
    tone: 'amber',
    fallbackIcon: <Flag className="h-3.5 w-3.5 text-amber" aria-hidden="true" />,
  },
];

const ThumbnailOrIcon: React.FC<{ item: PrideMilestone }> = ({ item }) => {
  const [failed, setFailed] = useState(false);

  if (item.thumbSrc && !failed) {
    return (
      <img
        src={item.thumbSrc}
        alt=""
        onError={() => setFailed(true)}
        className="h-6 w-6 rounded-full object-cover border border-hairline shrink-0"
      />
    );
  }

  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-inset border border-hairline">
      {item.fallbackIcon}
    </span>
  );
};

export const PrideMarqueeRunner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const renderTrack = (items: PrideMilestone[], reverse = false) => {
    const doubled = [...items, ...items];
    return (
      <div className="group relative overflow-hidden">
        <div
          className={`flex w-max gap-3 ${
            shouldReduceMotion
              ? 'flex-wrap w-full'
              : reverse
              ? 'animate-[marquee_42s_linear_infinite_reverse] group-hover:[animation-play-state:paused]'
              : 'animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused]'
          }`}
        >
          {(shouldReduceMotion ? items : doubled).map((item, idx) => (
            <Link
              key={`${item.label}-${idx}`}
              to={item.to}
              className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border pl-1.5 pr-4 py-1.5 font-mono text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                item.tone === 'amber'
                  ? 'border-amber/35 bg-surface text-ink-primary hover:border-amber'
                  : 'border-iris/35 bg-surface text-ink-primary hover:border-iris'
              }`}
            >
              <ThumbnailOrIcon item={item} />
              <span className="whitespace-nowrap">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      className="pt-3 space-y-2.5 w-full max-w-2xl overflow-x-hidden"
      aria-label="Highlighted achievements and pride showcase"
    >
      {renderTrack(PRIDE_ROW_1, false)}
      {renderTrack(PRIDE_ROW_2, true)}
    </div>
  );
};
