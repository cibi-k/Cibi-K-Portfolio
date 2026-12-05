import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, GitFork, Search, Star } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { FALLBACK_GITHUB_REPOS, GitHubRepoItem } from '@/data/projects';

const LANGUAGE_FILTERS = ['All', 'Python', 'TypeScript', 'JavaScript', 'HTML', 'C++'] as const;

export const GitHubRepoExplorer: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(FALLBACK_GITHUB_REPOS);
  const [sourceMode, setSourceMode] = useState<'loading' | 'live' | 'cached'>('loading');
  const [language, setLanguage] = useState<string>('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/cibi-k/repos?sort=updated&per_page=100')
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API rate limit or error');
        return res.json();
      })
      .then((data: GitHubRepoItem[]) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        setRepos(data);
        setSourceMode('live');
      })
      .catch(() => {
        if (!active) return;
        setSourceMode('cached');
      });

    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return repos.filter((repo) => {
      const matchesLang =
        language === 'All' ||
        (repo.language && repo.language.toLowerCase() === language.toLowerCase());
      const matchesSearch =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description && repo.description.toLowerCase().includes(q));
      return matchesLang && matchesSearch;
    });
  }, [repos, language, search]);

  return (
    <section className="border-t border-hairline bg-surface-inset/45 py-16 sm:py-20" aria-labelledby="github-explorer-heading">
      <div className="page-container space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-secondary mb-2">
              Open Source &amp; Public Repositories
            </p>
            <h2 id="github-explorer-heading" className="font-display text-3xl font-extrabold text-ink-primary">
              Live GitHub <span className="text-marigold">Repo Explorer</span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-[11px] text-ink-secondary">
            <span
              className={`h-2 w-2 rounded-full ${
                sourceMode === 'live' ? 'bg-emerald-500' : 'bg-marigold'
              }`}
              aria-hidden="true"
            />
            <span>
              {sourceMode === 'live'
                ? `Synced Live (${repos.length} repos)`
                : `Verified Cache (${repos.length} repos)`}
            </span>
          </span>
        </div>

        {/* Search + Language Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {LANGUAGE_FILTERS.map((lang) => {
              const active = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`min-h-[38px] rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-espresso text-marigold'
                      : 'border border-hairline bg-surface text-ink-secondary hover:border-marigold hover:text-ink-primary'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-marigold"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search repositories..."
              aria-label="Search GitHub repositories"
              className="w-full rounded-full border border-hairline bg-surface pl-10 pr-4 py-2 text-sm text-ink-primary placeholder:text-ink-secondary/70"
            />
          </div>
        </div>

        {/* Repo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group tech-card p-5 flex flex-col justify-between gap-4 hover:border-iris"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-mono text-sm font-bold text-ink-primary group-hover:text-marigold transition-colors break-all">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-secondary group-hover:text-marigold" aria-hidden="true" />
                </div>

                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-3">
                  {repo.description || 'Public engineering repository by Cibi K.'}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-hairline font-mono text-[11px] text-ink-secondary">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-inset px-2.5 py-0.5 font-semibold text-ink-primary">
                      <BrandLogo name={repo.language} className="h-3 w-3" />
                      <span>{repo.language}</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{repo.forks_count}</span>
                  </span>
                </div>
                <span>{new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
