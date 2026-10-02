// src/components/sections/OpenSourceSection.tsx
import React from 'react';
import { openSourceContributions } from '@/data/open-source';
import { GitPullRequest, ExternalLink, GitCommit, CheckCircle2, Terminal } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const OpenSourceSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);
  const contribution = openSourceContributions[0];

  if (!contribution) return null;

  return (
    <section id="opensource" ref={ref} className="section-container border-b border-border-subtle">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="flex items-center gap-3">
          <span className="section-number">09</span>
          <span className="w-8 h-px bg-border" />
          <span className="section-label">Open Source Engineering</span>
        </div>
        <h2 className="section-title">
          Upstream Contributions & Global Commits
        </h2>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base font-sans">
          Tangible contributions to widely adopted open-source software, accepted upstream by project maintainers.
        </p>
      </div>

      {/* Main Open Source Showcase Card */}
      <div
        className={`p-6 sm:p-8 rounded-xl bg-surface-1 border border-border/80 hover:border-primary/40 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="space-y-6">
          {/* PR Header & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground flex items-center gap-1.5">
                  <GitCommit className="w-3.5 h-3.5 text-primary" />
                  <span>{contribution.repository}</span>
                </span>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{contribution.status}</span>
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                {contribution.project} — {contribution.title}
              </h3>
            </div>

            <a
              href={contribution.prUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border text-foreground font-mono text-xs font-semibold transition-colors shrink-0"
            >
              <GitPullRequest className="w-3.5 h-3.5 text-primary" />
              <span>Verify PR {contribution.prNumber}</span>
              <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
            </a>
          </div>

          {/* Narrative & Impact */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold block">
                  Contribution Scope
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {contribution.contribution}
                </p>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold block">
                  Impact on End Users
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {contribution.impact}
                </p>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {contribution.technologies.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-2.5 py-1 rounded bg-black/60 text-muted-foreground border border-border/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Code / Diff Terminal Preview */}
            <div className="lg:col-span-5 rounded-lg bg-black/80 border border-border/80 overflow-hidden font-mono text-xs">
              <div className="px-4 py-2.5 bg-surface-2/60 border-b border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-primary" />
                  <span>localization/tamil.xml</span>
                </span>
                <span className="text-emerald-400 font-semibold">+68 lines</span>
              </div>
              <div className="p-4 space-y-1.5 overflow-x-auto text-[11px] leading-relaxed">
                <p className="text-muted-foreground">@@ -1,5 +1,12 @@</p>
                <p className="text-muted-foreground"> &lt;NotepadPlus&gt;</p>
                <p className="text-muted-foreground">   &lt;Native-Langue name="Tamil"&gt;</p>
                <p className="text-emerald-400 bg-emerald-500/10 px-1 rounded">
                  +     &lt;Item id="41001" name="புதிய கோப்பு"/&gt;
                </p>
                <p className="text-emerald-400 bg-emerald-500/10 px-1 rounded">
                  +     &lt;Item id="41002" name="திற"/&gt;
                </p>
                <p className="text-emerald-400 bg-emerald-500/10 px-1 rounded">
                  +     &lt;Item id="41006" name="சேமி"/&gt;
                </p>
                <p className="text-muted-foreground">   &lt;/Native-Langue&gt;</p>
                <p className="text-muted-foreground"> &lt;/NotepadPlus&gt;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
