// src/components/media/FloatingMediaPiece.tsx
import React from 'react';

interface FloatingMediaPieceProps {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
  className?: string;
  motionVariant?: 'slow' | 'reverse' | 'drift' | 'none';
  onClick?: () => void;
  aspect?: string;
}

export const FloatingMediaPiece: React.FC<FloatingMediaPieceProps> = ({
  src,
  alt,
  caption,
  tag,
  className = '',
  motionVariant = 'slow',
  onClick,
  aspect = 'aspect-[16/10]',
}) => {
  const motionClass =
    motionVariant === 'slow'
      ? 'float-slow'
      : motionVariant === 'reverse'
      ? 'float-reverse'
      : motionVariant === 'drift'
      ? 'float-drift'
      : '';

  return (
    <figure
      onClick={onClick}
      className={`group relative rounded-xl border border-border/80 overflow-hidden bg-[#060608] shadow-2xl transition-all duration-500 ${
        onClick ? 'cursor-pointer hover:border-primary/60 hover:shadow-[0_16px_36px_-8px_rgba(109,74,255,0.25)] hover:scale-[1.02]' : ''
      } ${motionClass} ${className}`}
    >
      <div className={`relative w-full ${aspect} overflow-hidden bg-black/40`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover object-center filter grayscale-[25%] contrast-[1.08] group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {tag && (
          <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-primary/30 font-mono text-[9px] uppercase tracking-wider text-primary font-semibold">
            {tag}
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="p-2.5 border-t border-border/60 bg-[#060609] flex items-center justify-between text-[11px] font-mono text-muted-foreground group-hover:text-foreground transition-colors">
          <span className="truncate pr-2">{caption}</span>
          <span className="text-primary text-[10px] shrink-0 font-semibold">↗</span>
        </figcaption>
      )}
    </figure>
  );
};
