import { useCallback, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, RefreshCw, Tag } from 'lucide-react';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { useApiCall } from '../features/web-tools/network-ui';
import { useI18n } from '../i18n';
import { ReleaseCard } from '../components/common/ReleaseCard';
import type { ReleaseEntry } from '../lib/releases';

function normalizeTag(tag: string): string {
  return tag.trim().replace(/^v/i, '').toLowerCase();
}

/**
 * One published version on its own page. The header's Releases menu sends each
 * version here; "All versions" stays the full list at /releases.
 */
export function ReleaseVersionPage() {
  const { tag = '' } = useParams();
  const { t } = useI18n();

  useSeo({
    title: tag,
    description: t.releasePage.seoDescription(tag),
    path: `/releases/${tag}`,
  });

  const { loading, data, error, run } = useApiCall<{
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
  const index = releases.findIndex((release) => normalizeTag(release.tag) === normalizeTag(tag));
  const release = index >= 0 ? releases[index] : undefined;
  const others = releases.filter((_, position) => position !== index);

  return (
    <div className="container-page py-8 sm:py-10">
      <Link
        to="/releases"
        className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-muted hover:text-fg"
      >
        <ArrowLeft size={13} className="rtl-flip" />
        {t.releasePage.backToAll}
      </Link>

      <div className="mt-4 max-w-3xl" aria-live="polite">
        {loading ? (
          <div className="space-y-3" role="status">
            <div className="flex items-center gap-2 font-mono text-[0.72rem] text-muted">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand" />
              {t.releasesPage.loading}
            </div>
            <div className="card-c">
              <div className="skeleton h-4 w-24" />
              <div className="skeleton mt-3 h-3 w-2/3" />
              <div className="skeleton mt-2 h-3 w-1/2" />
            </div>
          </div>
        ) : null}

        {!loading && error ? (
          <div className="card-c">
            <h1 className="h-section flex items-center gap-2">
              <Tag size={15} className="text-warn" />
              {t.releasePage.loadFailed}
            </h1>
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

        {!loading && !error && !release ? (
          <div className="card-c">
            <p className="font-mono text-[0.7rem] text-muted">releases</p>
            <h1 className="mt-2 h-section">{t.releasePage.notFoundTitle}</h1>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              {t.releasePage.notFoundBody(tag)}
            </p>
            <Link to="/releases" className="btn btn-sm mt-3">
              <ArrowLeft size={14} className="rtl-flip" />
              {t.releasePage.browseAll}
            </Link>
          </div>
        ) : null}

        {!loading && !error && release ? (
          <div className="space-y-5">
            <div>
              <p className="font-mono text-[0.7rem] text-muted">{t.releasesPage.kicker}</p>
              <h1 className="mt-2 font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
                {release.tag}
              </h1>
              {release.name && release.name !== release.tag ? (
                <p className="mt-1 text-[0.95rem] text-fg-soft">{release.name}</p>
              ) : null}
            </div>

            <ReleaseCard release={release} latest={index === 0} />

            {others.length > 0 ? (
              <section className="card-c">
                <h2 className="h-section">{t.releasePage.otherVersions}</h2>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {others.map((other) => (
                    <li key={other.tag}>
                      <Link
                        to={`/releases/${other.tag}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[0.72rem] text-fg-soft transition-colors hover:border-brand-line hover:text-fg"
                      >
                        {other.tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
