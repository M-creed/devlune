import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { releases } from '../data/releases';
import { renderInline } from '../lib/markdown';
import { useSeo } from '../lib/seo';
import { useI18n } from '../i18n';

export function ChangelogPage() {
  const { t, tr } = useI18n();
  const c = t.changelogPage;

  useSeo({ title: c.seoTitle, description: c.seoDescription, path: '/changelog' });

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="max-w-2xl">
        <p className="font-mono text-[0.7rem] text-muted">{c.kicker}</p>
        <h1 className="mt-2 h-page">{c.title}</h1>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{c.intro}</p>
      </div>

      <div className="mt-8 max-w-3xl space-y-4">
        {releases.map((release) => (
          <article
            key={release.version}
            className="card-c"
            aria-labelledby={`release-${release.version}`}
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2
                id={`release-${release.version}`}
                className="font-mono text-[0.95rem] font-semibold"
              >
                v{release.version}
              </h2>
              <span className="font-mono text-[0.7rem] text-muted">{release.date}</span>
              <a
                href={`${site.github}/releases/tag/v${release.version}`}
                target="_blank"
                rel="noreferrer noopener"
                className="ms-auto font-mono text-[0.7rem] text-brand hover:underline"
              >
                {c.githubRelease}
              </a>
            </div>
            <div dir="ltr">
              {release.title ? (
                <p className="mt-2 text-[0.9rem] font-semibold text-fg">{tr(release.title)}</p>
              ) : null}
              <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
                {renderInline(tr(release.summary))}
              </p>

              <div className="mt-3 space-y-3">
                {release.sections.map((section) => (
                  <section key={section.type}>
                    <h3 className="h-sub mb-1.5">{c.sections[section.type]}</h3>
                    <ul className="space-y-1.5">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-[0.85rem] leading-relaxed text-muted"
                        >
                          <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-line-strong" />
                          <span>{renderInline(tr(item))}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-6 text-[0.82rem] text-muted">
        {c.following}{' '}
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer noopener"
          className="text-brand hover:underline"
        >
          {c.followingRepository}
        </a>{' '}
        {c.followingMiddle}{' '}
        <Link to="/guide" className="text-brand hover:underline">
          {c.followingGuide}
        </Link>{' '}
        {c.followingEnd}
      </p>
    </div>
  );
}
