import { ExternalLink } from 'lucide-react';
import { renderMarkdown } from '../../lib/markdown';
import { formatReleaseDate } from '../../lib/releases';
import type { ReleaseEntry } from '../../lib/releases';
import { useI18n } from '../../i18n';

export function ReleaseCard({
  release,
  latest,
  anchor,
}: {
  release: ReleaseEntry;
  latest: boolean;
  /** Set on the all-versions page so old /releases#rel-<tag> links still land. */
  anchor?: string;
}) {
  const { t } = useI18n();
  const date = formatReleaseDate(release.publishedAt);

  return (
    <article className="card-c" aria-labelledby={anchor ? anchor : undefined}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id={anchor} className="font-mono text-[0.95rem] font-semibold">
          {release.tag}
        </h2>
        {release.name && release.name !== release.tag ? (
          <span className="text-[0.85rem] text-fg-soft">{release.name}</span>
        ) : null}
        <span className="font-mono text-[0.7rem] text-muted">
          {date || t.releasesPage.unpublished}
        </span>
        {latest ? <span className="badge badge-ok">{t.releasesPage.latest}</span> : null}
        {release.prerelease ? (
          <span className="badge badge-warn">{t.releasesPage.prerelease}</span>
        ) : null}
        <a
          href={release.url}
          target="_blank"
          rel="noreferrer noopener"
          className="ms-auto inline-flex items-center gap-1 font-mono text-[0.7rem] text-brand hover:underline"
        >
          {t.releasesPage.githubRelease}
          <ExternalLink size={12} />
        </a>
      </div>
      {release.notes ? (
        <div className="mt-3 text-[0.78rem] leading-relaxed text-fg-soft" dir="ltr">
          {renderMarkdown(release.notes)}
        </div>
      ) : (
        <p className="mt-2 text-[0.8rem] text-muted">{t.releasesPage.noNotes}</p>
      )}
      <p className="mt-3 font-mono text-[0.62rem] text-muted">{t.releasesPage.notesInEnglish}</p>
    </article>
  );
}
