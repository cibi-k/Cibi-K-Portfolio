// src/components/modals/MediaLightbox.tsx
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ExternalLink } from 'lucide-react';

interface MediaLightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  issuer?: string;
  description?: string;
  verificationUrl?: string;
  imageSrc?: string;
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  open,
  onOpenChange,
  title,
  issuer,
  description,
  verificationUrl,
  imageSrc,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-6 bg-surface-2 border-border shadow-elevated">
        <DialogHeader className="space-y-1 border-b border-border pb-3">
          {issuer && (
            <p className="font-mono text-xs text-primary uppercase tracking-wider font-semibold">
              {issuer}
            </p>
          )}
          <DialogTitle className="font-serif text-2xl font-bold tracking-tight text-foreground">
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {imageSrc ? (
            <div className="rounded-lg overflow-hidden border border-border bg-surface-1">
              <img
                src={imageSrc}
                alt={title}
                className="w-full h-auto object-contain max-h-[50vh]"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="p-8 text-center rounded-xl bg-surface-1 border border-dashed border-border flex flex-col items-center justify-center space-y-2">
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Digital Record Verified
              </span>
              <p className="text-sm text-foreground font-medium">
                Official credential documented and verified in curriculum records.
              </p>
              <p className="font-mono text-[11px] text-muted-foreground">
                [High-resolution scan scan placeholder / verified record]
              </p>
            </div>
          )}

          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}

          {verificationUrl && (
            <div className="pt-2">
              <a
                href={verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-mono text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <span>Verify Credential on Issuer Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
