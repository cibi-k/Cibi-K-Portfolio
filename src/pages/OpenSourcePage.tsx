// src/pages/OpenSourcePage.tsx
import React from 'react';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { openSourceContributions } from '@/data/open-source';
import { GitPullRequest, ExternalLink, GitCommit, CheckCircle2, Terminal, Code2, Globe } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const OpenSourcePage: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.08);
  const contribution = openSourceContributions[0];

  return (
    <WorkshopShell>
      <div ref={ref} className="pt-28 pb-32 section-container">
        {/* Header */}
        <div className="space-y-4 mb-14 border-b border-border/70 pb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary font-semibold">// 07 UPSTREAM COMMUNITY</span>
            <span className="w-10 h-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Open Source Engineering
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
            Upstream Open Source Contributions
          </h1>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg font-sans leading-relaxed">
            Concrete engineering contributions accepted upstream into globally adopted software repositories, improving native localization accessibility for thousands of international developers.
          </p>
        </div>

        {/* Featured Contribution Showcase */}
        {contribution && (
          <article className="p-8 sm:p-12 rounded-3xl bg-[#060609] border border-primary/30 space-y-8 relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" />

            {/* Top header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6 relative z-10">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-muted-foreground flex items-center gap-1.5">
                    <GitCommit className="w-4 h-4 text-primary" />
                    <span>{contribution.repository}</span>
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{contribution.status} UPSTREAM</span>
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                  {contribution.project} — {contribution.title}
                </h2>
              </div>

              <a
                href={contribution.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity shrink-0 shadow-lg shadow-primary/20"
              >
                <GitPullRequest className="w-4 h-4" />
                <span>Inspect Upstream PR {contribution.prNumber}</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>

            {/* Contribution Scope and Impact details */}
            <div className="grid lg:grid-cols-12 gap-8 items-start relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                    Engineering Contribution Scope
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed font-sans">
                    {contribution.contribution}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                    Global End-User Impact
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed font-sans">
                    {contribution.impact}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Technologies Exercised
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {contribution.technologies.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-3 py-1 rounded bg-surface-2 text-foreground border border-border/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Code / XML Diff Terminal Simulator */}
              <div className="lg:col-span-5 rounded-xl bg-black/95 border border-border/80 overflow-hidden font-mono text-xs shadow-2xl">
                <div className="px-4 py-3 bg-surface-2/60 border-b border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-2 text-foreground font-semibold">
                    <Terminal className="w-3.5 h-3.5 text-primary" />
                    <span>localization/tamil.xml</span>
                  </span>
                  <span className="text-emerald-400 font-semibold">+68 additions</span>
                </div>
                <div className="p-4 space-y-2 overflow-x-auto text-[11px] leading-relaxed">
                  <p className="text-muted-foreground">@@ -1,5 +1,12 @@</p>
                  <p className="text-muted-foreground"> &lt;NotepadPlus&gt;</p>
                  <p className="text-muted-foreground">   &lt;Native-Langue name="Tamil"&gt;</p>
                  <p className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    +     &lt;Item id="41001" name="புதிய கோப்பு"/&gt;
                  </p>
                  <p className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    +     &lt;Item id="41002" name="திற"/&gt;
                  </p>
                  <p className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    +     &lt;Item id="41006" name="சேமி"/&gt;
                  </p>
                  <p className="text-muted-foreground">   &lt;/Native-Langue&gt;</p>
                  <p className="text-muted-foreground"> &lt;/NotepadPlus&gt;</p>
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </WorkshopShell>
  );
};
