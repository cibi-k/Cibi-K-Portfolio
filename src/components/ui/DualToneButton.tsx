import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface DualToneButtonProps {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  onClick?: () => void;
  variant?: 'light' | 'dark';
  type?: 'button' | 'submit';
  className?: string;
}

export const DualToneButton: React.FC<DualToneButtonProps> = ({
  label,
  to,
  href,
  external = false,
  download = false,
  onClick,
  variant = 'light',
  type = 'button',
  className = '',
}) => {
  const isDarkSurface = variant === 'dark';

  const capsuleClasses = isDarkSurface
    ? 'bg-marigold text-espresso group-hover:bg-marigold-gold'
    : 'bg-espresso text-cream group-hover:bg-espresso-soft';

  const circleClasses = isDarkSurface
    ? 'bg-white text-espresso border-espresso'
    : 'bg-marigold text-espresso border-canvas';

  const content = (
    <span className={`group inline-flex items-center select-none rounded-full pill-3d ${className}`}>
      <span
        className={`inline-flex min-h-[44px] items-center rounded-full pl-5 pr-7 py-2.5 text-sm font-semibold tracking-tight transition-colors duration-200 ${capsuleClasses}`}
      >
        {label}
      </span>
      <span
        className={`-ml-4 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover:translate-x-0.5 ${circleClasses}`}
      >
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className="inline-flex focus-visible:rounded-full">
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        download={download ? true : undefined}
        className="inline-flex focus-visible:rounded-full"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className="inline-flex focus-visible:rounded-full"
    >
      {content}
    </button>
  );
};
