import { useCallback, useEffect } from 'react';
import { ExternalLink, RefreshCw, Tag } from 'lucide-react';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { useApiCall } from '../features/web-tools/network-ui';
import { useI18n } from '../i18n';
import { ReleaseCard } from '../components/common/ReleaseCard';
import type { ReleaseEntry } from '../lib/releases';

export function ReleasesPage() {
  const { t } = useI18n();
  useSeo({
    title: t.releasesPage.seoTitle,
    description: t.releasesPage.seoDescription,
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
          <p className="font-mono text-[0.7rem] text-muted">{t.releasesPage.kicker}</p>
          <h1 className="mt-2 h-page">{t.releasesPage.title}</h1>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{t.releasesPage.intro}</p>
        </div>
        <a href={site.releases} target="_blank" rel="noreferrer noopener" className="btn">
          <ExternalLink size={15} />
          {t.releasesPage.openOnGitHub}
        </a>
      </div>

      <div className="mt-8 max-w-3xl" aria-live="polite">
        {loading ? (
          <div className="space-y-3" role="status">
            <div className="flex items-center gap-2 font-mono text-[0.72rem] text-muted">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand" />
              {t.releasesPage.loading}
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
            <h2 className="h-section flex items-center gap-2">
              <Tag size={15} className="text-warn" />
              {t.releasesPage.couldNotLoadTitle}
            </h2>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{error}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn btn-sm" onClick={load}>
                <RefreshCw size={14} />
                {t.releasesPage.tryAgain}
              </button>
              <a
                href={site.releases}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                <ExternalLink size={14} />
                {t.releasesPage.viewOnGitHub}
              </a>
            </div>
          </div>
        ) : null}

        {!loading && !error && releases.length === 0 ? (
          <div className="card-c">
            <h2 className="h-section flex items-center gap-2">
              <Tag size={15} className="text-muted" />
              {t.releasesPage.noReleasesTitle}
            </h2>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              {t.releasesPage.noReleasesBody}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn btn-sm" onClick={load}>
                <RefreshCw size={14} />
                {t.releasesPage.checkAgain}
              </button>
              <a
                href={site.releases}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                <ExternalLink size={14} />
                {t.releasesPage.viewOnGitHub}
              </a>
            </div>
          </div>
        ) : null}

        {!loading && !error && releases.length > 0 ? (
          <div className="space-y-4">
            {releases.map((release, index) => (
              <ReleaseCard
                key={release.tag}
                release={release}
                latest={index === 0}
                anchor={`rel-${release.tag}`}
              />
            ))}
            {meta ? (
              <p className="font-mono text-[0.68rem] text-muted">
                {t.releasesPage.loadedFrom(meta.source, meta.durationMs)}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
