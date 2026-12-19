import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { releases, sectionLabels } from '../data/releases';
import { renderInline } from '../lib/markdown';
import { useSeo } from '../lib/seo';

const tone: Record<string, string> = {
  added: 'badge badge-ok',
  changed: 'badge badge-brand',
  fixed: 'badge',
  security: 'badge badge-warn',
  known: 'badge',
};

export function ChangelogPage() {
  useSeo({
    title: 'Changelog',
    description:
      'Every DevLune release with what changed, what was fixed and what is still missing. The same notes that ship with each GitHub release.',
    path: '/changelog',
  });

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="max-w-2xl">
        <p className="font-mono text-[0.7rem] text-muted">changelog</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">What changed</h1>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
          Every release, with what was added and what is still missing. These are the same notes
          that ship with the GitHub release for each version, generated from one source so the site
          and the repository cannot drift apart.
        </p>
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
                className="ml-auto font-mono text-[0.7rem] text-brand hover:underline"
              >
                GitHub release →
              </a>
            </div>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-fg-soft">
              {renderInline(release.summary)}
            </p>

            <div className="mt-3 space-y-3">
              {release.sections.map((section) => (
                <section key={section.type}>
                  <h3 className={`${tone[section.type] ?? 'badge'} mb-1.5`}>
                    {sectionLabels[section.type]}
                  </h3>
                  <ul className="space-y-1">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-[0.82rem] leading-relaxed text-muted"
                      >
                        <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-line-strong" />
                        <span>{renderInline(item)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-6 text-[0.82rem] text-muted">
        Following the project? Watch the{' '}
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer noopener"
          className="text-brand hover:underline"
        >
          repository
        </a>{' '}
        for releases, or read the{' '}
        <Link to="/guide" className="text-brand hover:underline">
          guide
        </Link>{' '}
        to see what the tools do.
      </p>
    </div>
  );
}
