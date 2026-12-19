import { useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ExternalLink, RefreshCw, Tag } from 'lucide-react';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { useApiCall } from '../features/web-tools/network-ui';

interface ReleaseEntry {
  tag: string;
  name: string | null;
  publishedAt: string | null;
  url: string;
  prerelease: boolean;
  draft: boolean;
  notes: string;
}

/** Renders the release notes as they are: headings, bullets and paragraphs. */
function renderNotes(notes: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let bullets: string[] = [];

  const flush = () => {
    if (bullets.length === 0) return;
    nodes.push(
      <ul key={`ul-${nodes.length}`} className="mt-1.5 list-disc space-y-1 pl-4">
        {bullets.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  for (const raw of notes.split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flush();
      continue;
    }
    if (line.startsWith('### ')) {
      flush();
      nodes.push(
        <h3
          key={`h-${nodes.length}`}
          className="mt-3 text-[0.68rem] uppercase tracking-wider text-muted"
        >
          {line.slice(4)}
        </h3>,
      );
      continue;
    }
    if (line.startsWith('## ') || line.startsWith('# ')) {
      flush();
      const text = line.replace(/^#+\s+/, '');
      nodes.push(
        <h3 key={`h-${nodes.length}`} className="mt-3 text-[0.72rem] font-semibold text-fg">
          {text}
        </h3>,
      );
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      bullets.push(line.slice(2));
      continue;
    }
    flush();
    nodes.push(
      <p key={`p-${nodes.length}`} className="mt-1.5">
        {line}
      </p>,
    );
  }
  flush();
  return nodes;
}

function formatDate(value: string | null): string {
  if (!value) return 'unpublished';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString().slice(0, 10);
}

export function ReleasesPage() {
  useSeo({
    title: 'Releases',
    description:
      'Every published DevLune version, loaded live from GitHub, with the release notes for each tag.',
    path: '/releases',
  });

  const { loading, data, meta, error, run } = useApiCall<{
    releases: ReleaseEntry[];
    repository: string;
  }>();

  const load = useCallback(() => {
    void run('/api/releases', {});
  }, [run]);

  useEffect(() => {
    load();
  }, [load]);

  const releases = data?.releases ?? [];

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <p className="font-mono text-[0.7rem] text-muted">releases</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Versions</h1>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
            Every published version, read live from the repository's GitHub releases. The notes
            below are the release notes themselves, not a summary written for this page.
          </p>
        </div>
        <a href={site.releases} target="_blank" rel="noreferrer noopener" className="btn">
          <ExternalLink size={15} />
          Open on GitHub
        </a>
      </div>

      <div className="mt-8 max-w-3xl" aria-live="polite">
        {loading ? (
          <div className="space-y-3" role="status">
            <div className="flex items-center gap-2 font-mono text-[0.72rem] text-muted">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand" />
              loading versions from GitHub...
            </div>
            {[0, 1].map((row) => (
              <div key={row} className="card-c">
                <div className="skeleton h-4 w-24" />
                <div className="skeleton mt-3 h-3 w-2/3" />
                <div className="skeleton mt-2 h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : null}

        {!loading && error ? (
          <div className="card-c">
            <h2 className="flex items-center gap-2 text-[0.95rem] font-semibold">
              <Tag size={15} className="text-warn" />
              Could not load the versions
            </h2>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{error}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn btn-sm" onClick={load}>
                <RefreshCw size={14} />
                Try again
              </button>
              <a
                href={site.releases}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                <ExternalLink size={14} />
                View on GitHub
              </a>
            </div>
          </div>
        ) : null}

        {!loading && !error && releases.length === 0 ? (
          <div className="card-c">
            <h2 className="flex items-center gap-2 text-[0.95rem] font-semibold">
              <Tag size={15} className="text-muted" />
              No releases yet
            </h2>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              The repository has no published releases at the moment. Tags appear here as soon as a
              release is published on GitHub.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn btn-sm" onClick={load}>
                <RefreshCw size={14} />
                Check again
              </button>
              <a
                href={site.releases}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                <ExternalLink size={14} />
                View on GitHub
              </a>
            </div>
          </div>
        ) : null}

        {!loading && !error && releases.length > 0 ? (
          <div className="space-y-4">
            {releases.map((release, index) => (
              <article key={release.tag} className="card-c" aria-labelledby={`rel-${release.tag}`}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 id={`rel-${release.tag}`} className="font-mono text-[0.95rem] font-semibold">
                    {release.tag}
                  </h2>
                  {release.name && release.name !== release.tag ? (
                    <span className="text-[0.85rem] text-fg-soft">{release.name}</span>
                  ) : null}
                  <span className="font-mono text-[0.7rem] text-muted">
                    {formatDate(release.publishedAt)}
                  </span>
                  {index === 0 ? <span className="badge badge-ok">latest</span> : null}
                  {release.prerelease ? (
                    <span className="badge badge-warn">pre-release</span>
                  ) : null}
                  <a
                    href={release.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ml-auto font-mono text-[0.7rem] text-brand hover:underline"
                  >
                    GitHub release →
                  </a>
                </div>
                {release.notes ? (
                  <div className="mt-3 text-[0.78rem] leading-relaxed text-fg-soft">
                    {renderNotes(release.notes)}
                  </div>
                ) : (
                  <p className="mt-2 text-[0.8rem] text-muted">This release has no notes.</p>
                )}
              </article>
            ))}
            {meta ? (
              <p className="font-mono text-[0.68rem] text-muted">
                loaded from {meta.source} · {meta.durationMs} ms · cached for a few minutes
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
