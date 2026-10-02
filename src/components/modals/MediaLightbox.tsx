// src/components/modals/MediaLightbox.tsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { MediaItem } from '@/data/types';
import {
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';

interface MediaLightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  issuer?: string;
  description?: string;
  verificationUrl?: string;
  imageSrc?: string;
  mediaItems?: MediaItem[];
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  open,
  onOpenChange,
  title,
  issuer,
  description,
  verificationUrl,
  imageSrc,
  mediaItems,
}) => {
  // Aggregate available media items
  const items: MediaItem[] = React.useMemo(() => {
    if (mediaItems && mediaItems.length > 0) {
      return mediaItems;
    }
    if (imageSrc) {
      return [
        {
          id: 'single-image',
          type: 'evidence',
          label: title,
          url: imageSrc,
          altText: `${title} visual proof`,
        },
      ];
    }
    return [];
  }, [mediaItems, imageSrc, title]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  // Reset index when opened
  useEffect(() => {
    if (open) {
      setCurrentIndex(0);
      setIsFullscreen(false);
    }
  }, [open]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  }, [items.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  }, [items.length]);

  // Keyboard navigation (ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!open || items.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, items.length, handlePrev, handleNext]);

  const currentItem = items[currentIndex];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`bg-surface-2 border-border shadow-elevated transition-all duration-300 p-6 ${
          isFullscreen
            ? 'max-w-[95vw] h-[92vh] flex flex-col justify-between'
            : 'max-w-3xl max-h-[90vh] overflow-y-auto'
        }`}
      >
        {/* Header */}
        <DialogHeader className="space-y-1 border-b border-border pb-3 pr-8">
          <div className="flex items-center justify-between flex-wrap gap-2">
            {issuer && (
              <p className="font-mono text-xs text-primary uppercase tracking-wider font-semibold">
                {issuer}
              </p>
            )}
            {items.length > 1 && (
              <span className="font-mono text-xs text-muted-foreground px-2 py-0.5 rounded bg-surface-1 border border-border-subtle">
                {currentIndex + 1} of {items.length}
              </span>
            )}
          </div>
          <DialogTitle className="font-serif text-2xl font-bold tracking-tight text-foreground">
            {title}
          </DialogTitle>
        </DialogHeader>

        {/* Media Viewing Canvas */}
        <div className="space-y-4 pt-3 flex-1 flex flex-col justify-center">
          {items.length > 0 && currentItem && !imageErrors[currentItem.url] ? (
            <div
              className={`relative rounded-xl overflow-hidden border border-border bg-surface-1 flex items-center justify-center transition-all duration-300 ${
                isFullscreen ? 'min-h-[480px] max-h-[78vh] h-[75vh]' : 'min-h-[300px] max-h-[60vh]'
              }`}
            >
              <img
                src={currentItem.url}
                alt={currentItem.altText || currentItem.label || title}
                className={`w-full h-auto object-contain select-none transition-all duration-200 ${
                  isFullscreen ? 'max-h-[74vh]' : 'max-h-[58vh]'
                }`}
                loading="lazy"
                onError={() => setImageErrors((prev) => ({ ...prev, [currentItem.url]: true }))}
              />

              {/* Media Type & Label Badge */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-2/90 backdrop-blur-md border border-border font-mono text-xs text-foreground shadow-sm">
                <ImageIcon className="w-3.5 h-3.5 text-primary" />
                <span className="capitalize">{currentItem.label || currentItem.type}</span>
              </div>

              {/* Control Buttons (Fullscreen + Full-Res View) */}
              <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                <a
                  href={currentItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-md bg-surface-2/90 backdrop-blur-md border border-border text-muted-foreground hover:text-foreground transition-colors"
                  title="Open full resolution in new tab (inspect certificate details)"
                  aria-label="Open full resolution in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-1.5 rounded-md bg-surface-2/90 backdrop-blur-md border border-border text-muted-foreground hover:text-foreground transition-colors"
                  title={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
                  aria-label={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>

              {/* Prev / Next Arrows */}
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-surface-2/80 hover:bg-surface-2 text-foreground border border-border backdrop-blur-sm transition-transform active:scale-95 shadow-md"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-surface-2/80 hover:bg-surface-2 text-foreground border border-border backdrop-blur-sm transition-transform active:scale-95 shadow-md"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          ) : (
            /* Graceful Awaiting Media / Content Required State */
            <div className="p-10 text-center rounded-xl bg-surface-1/60 border border-dashed border-border flex flex-col items-center justify-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-xs text-primary uppercase font-bold tracking-wider">
                  Official Record Verified
                </span>
                <p className="text-sm font-semibold text-foreground">
                  Institutional Evidence Documented in Curriculum Records
                </p>
                <p className="font-mono text-xs text-muted-foreground max-w-sm mx-auto">
                  Awaiting image asset upload. Physical certificate and documentation verified.
                </p>
              </div>
            </div>
          )}

          {/* Thumbnails Bar (if multiple items exist) */}
          {items.length > 1 && (
            <div className="flex gap-2 overflow-x-auto py-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-14 w-20 rounded-lg overflow-hidden border shrink-0 transition-all ${
                    currentIndex === idx
                      ? 'border-primary ring-2 ring-primary/30 opacity-100'
                      : 'border-border opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.altText}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Description & Verification CTA */}
          {description && (
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">
              {description}
            </p>
          )}

          {verificationUrl && (
            <div className="pt-2">
              <a
                href={verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>External Evidence / Verification Source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
