// src/pages/HackathonDetailPage.tsx
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { hackathons } from '@/data/hackathons';
import { projects } from '@/data/projects';
import { MediaLightbox } from '@/components/modals/MediaLightbox';
import {
  ArrowLeft,
  Trophy,
  Calendar,
  Building,
  Presentation,
  ExternalLink,
  Layers,
  FolderKanban,
  Maximize2,
} from 'lucide-react';
import { FloatingMediaPiece } from '@/components/media/FloatingMediaPiece';

export const HackathonDetailPage: React.FC = () => {
  const { hackathonId } = useParams<{ hackathonId: string }>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hackathon = hackathons.find((h) => h.id === hackathonId);

  if (!hackathon) {
    return (
      <WorkshopShell>
        <div className="section-container pt-36 pb-32 text-center space-y-4">
          <p className="font-mono text-xs text-primary uppercase tracking-widest">// 404 RECORD NOT FOUND</p>
          <h1 className="font-display text-4xl font-bold text-foreground">Hackathon Record Unavailable</h1>
          <p className="text-muted-foreground text-sm font-sans max-w-md mx-auto">
            The hackathon identifier "{hackathonId}" does not match any verified record in the arena database.
          </p>
          <Link
            to="/arena"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border font-mono text-xs text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Arena Index</span>
          </Link>
        </div>
      </WorkshopShell>
    );
  }

  const relatedProject = projects.find((p) => p.id === hackathon.projectBuiltId);
  const isWinner = hackathon.status === 'WINNER';

  return (
    <WorkshopShell>
      <article className="pt-28 pb-32 section-container">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-6 mb-12">
          <Link
            to="/arena"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-primary" />
            <span>Back to Arena Index</span>
          </Link>

          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className={isWinner ? 'text-amber-400 font-semibold' : 'text-primary font-semibold'}>
              {hackathon.status}
            </span>
            <span>/</span>
            <span>{hackathon.date}</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="space-y-6 max-w-4xl mb-14">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`font-mono text-xs uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded border ${
                isWinner
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  : 'bg-primary/15 text-primary border-primary/30'
              }`}
            >
              {hackathon.status}
            </span>
            <span className="font-mono text-xs text-muted-foreground px-2.5 py-0.5 rounded bg-surface-1 border border-border/60">
              {hackathon.duration}
            </span>
            {hackathon.teamName && (
              <span className="font-mono text-xs text-muted-foreground px-2.5 py-0.5 rounded bg-surface-1 border border-border/60">
                Team: {hackathon.teamName}
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            {hackathon.name}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-primary" />
              <span>{hackathon.institution}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span>{hackathon.date}</span>
            </span>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-sans pt-2">
            {hackathon.description}
          </p>

          {/* Pitch deck action */}
          {hackathon.presentationUrl && (
            <div className="pt-2">
              <a
                href={hackathon.presentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-1 hover:bg-surface-2 border border-border text-foreground font-mono text-xs font-semibold transition-colors"
              >
                <Presentation className="w-4 h-4 text-primary" />
                <span>Open Official Pitch Deck (Google Slides)</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
              </a>
            </div>
          )}
        </div>

        {/* Verified Standing Outcome Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#060609] border border-border/80 mb-14 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold uppercase tracking-wider pb-2 border-b border-border/40">
            <Trophy className="w-4 h-4" />
            <span>Official Placement & Outcome Record</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
            {hackathon.outcome.awardTitle || hackathon.outcome.standing}
          </h2>
          {hackathon.outcome.domainRank && (
            <p className="font-mono text-sm text-primary font-semibold">
              {hackathon.outcome.domainRank}
            </p>
          )}
          <p className="text-sm text-muted-foreground leading-relaxed font-sans max-w-3xl">
            {hackathon.outcome.details}
          </p>
        </div>

        {/* Photographic Evidence & Media Gallery */}
        {hackathon.media.gallery && hackathon.media.gallery.length > 0 && (
          <div className="space-y-6 mb-16">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="font-display text-2xl font-bold text-foreground">
                Documented Field Evidence & Photographs
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {hackathon.media.gallery.length} verified records
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hackathon.media.gallery.map((media, idx) => (
                <FloatingMediaPiece
                  key={media.id}
                  src={media.url}
                  alt={media.altText}
                  caption={media.label}
                  tag={media.type.toUpperCase()}
                  motionVariant={idx === 0 ? 'slow' : idx === 1 ? 'reverse' : 'drift'}
                  onClick={() => setLightboxIndex(idx)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Linked Project Relationship Box */}
        {relatedProject && (
          <div className="p-8 rounded-2xl bg-[#060609] border border-primary/30 mb-14 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold uppercase tracking-wider pb-2 border-b border-border/40">
              <FolderKanban className="w-4 h-4" />
              <span>Project Built During Competition</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {relatedProject.title}
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  {relatedProject.subtitle}
                </p>
              </div>
              <Link
                to={`/work/${relatedProject.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity shrink-0"
              >
                <span>Explore Full Case Study</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        )}

        {/* Technical Technologies Used */}
        <div className="p-6 rounded-2xl bg-surface-1 border border-border/80 space-y-3">
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Technologies Engineered During Sprint
          </p>
          <div className="flex flex-wrap gap-2">
            {hackathon.technologies.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-3 py-1 rounded bg-surface-2 text-foreground border border-border/60"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Lightbox for Gallery Inspection */}
        <MediaLightbox
          open={lightboxIndex !== null}
          onOpenChange={(open) => !open && setLightboxIndex(null)}
          title={hackathon.name}
          issuer={hackathon.institution}
          description={hackathon.outcome.details}
          verificationUrl={hackathon.presentationUrl}
          mediaItems={hackathon.media.gallery}
        />
      </article>
    </WorkshopShell>
  );
};
