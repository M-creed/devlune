import { Link } from 'react-router-dom';
import { ArrowRight, Keyboard, Lock, Plus, Search, ShieldAlert } from 'lucide-react';
import { site } from '../config/site';
import { availableTools, getTool } from '../data/tool-meta';
import { useSeo } from '../lib/seo';
import { useI18n } from '../i18n';

const startSlugs = [
  'json-formatter',
  'base64-encoder',
  'regex-tester',
  'jwt-decoder',
  'cron-generator',
];

export function GuidePage() {
  const { t, toolName } = useI18n();
  const g = t.guidePage;

  useSeo({ title: g.seoTitle, description: g.seoDescription, path: '/guide' });

  const codeClass = 'rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.78rem]';

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="max-w-3xl">
        <p className="font-mono text-[0.7rem] text-muted">{g.kicker}</p>
        <h1 className="mt-2 h-page">{g.title}</h1>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{g.intro}</p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="space-y-4">
          <section className="card-c" aria-labelledby="what">
            <h2 id="what" className="h-section">
              {g.whatTitle}
            </h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
              {g.whatBody1a(availableTools.length)}
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              {g.whatBody2a}{' '}
              <Link to="/tools" className="text-brand hover:underline">
                {t.search.directory}
              </Link>{' '}
              {g.whatBody2b}
            </p>
          </section>

          <section className="card-c" aria-labelledby="using">
            <h2 id="using" className="h-section">
              {g.usingTitle}
            </h2>
            <ol className="mt-2 space-y-2.5">
              {g.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="font-mono text-[0.72rem] text-brand">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-[0.85rem] font-medium">{step.title}</p>
                    <p className="text-[0.83rem] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="card-c" aria-labelledby="local">
            <h2 id="local" className="h-section flex items-center gap-2">
              <Lock size={15} className="text-ok" /> {g.localTitle}
            </h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
              {g.localBody1a} <code className={codeClass}>JSON.parse</code> {g.localBody1b}{' '}
              <code className={codeClass}>JSON.stringify</code>
              {g.localBody1c}
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{g.localBody2}</p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              {g.localBody3a} <code className={codeClass}>/api</code>
              {g.localBody3b}
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              {g.localBody4a}{' '}
              <Link to="/privacy" className="text-brand hover:underline">
                {t.footer.privacy}
              </Link>{' '}
              {g.localBody4b}
            </p>
          </section>

          <section className="card-c" aria-labelledby="shortcuts">
            <h2 id="shortcuts" className="h-section flex items-center gap-2">
              <Keyboard size={15} className="text-brand" /> {g.shortcutsTitle}
            </h2>
            <table className="mt-2 w-full text-start text-[0.83rem]">
              <thead>
                <tr className="text-[0.68rem] uppercase tracking-wider text-muted">
                  <th className="py-1.5 pe-3 text-start font-medium">{g.shortcutsKeys}</th>
                  <th className="py-1.5 text-start font-medium">{g.shortcutsAction}</th>
                </tr>
              </thead>
              <tbody>
                {g.shortcuts.map((shortcut) => (
                  <tr key={shortcut.keys} className="border-t border-line">
                    <td className="py-1.5 pe-3 font-mono text-[0.75rem] text-fg">
                      {shortcut.keys}
                    </td>
                    <td className="py-1.5 text-muted">{shortcut.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[0.78rem] text-muted">{g.shortcutsNote}</p>
          </section>

          <section className="card-c" aria-labelledby="contribute">
            <h2 id="contribute" className="h-section flex items-center gap-2">
              <Plus size={15} className="text-brand" /> {g.contributeTitle}
            </h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">{g.contributeBody1}</p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              {g.contributeBody2a} <code className={codeClass}>src/lib</code> {g.contributeBody2b}{' '}
              <a
                href={`${site.github}/blob/main/CONTRIBUTING.md`}
                target="_blank"
                rel="noreferrer noopener"
                className="text-brand hover:underline"
              >
                {g.contributionGuide}
              </a>{' '}
              {g.contributeBody2c}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={site.githubIssues}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                {g.openIssue} <ArrowRight size={13} className="rtl-flip" />
              </a>
              <a
                href={`${site.github}/security/advisories/new`}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                <ShieldAlert size={13} /> {g.reportVulnerability}
              </a>
            </div>
          </section>
        </div>

        <aside className="space-y-3">
          <section className="card-c">
            <h2 className="h-section flex items-center gap-2">
              <Search size={14} className="text-brand" /> {g.startTitle}
            </h2>
            <ul className="mt-1.5 space-y-1">
              {startSlugs.map((slug) => {
                const tool = getTool(slug);
                if (!tool) return null;
                return (
                  <li key={slug}>
                    <Link
                      to={`/tools/${slug}`}
                      className="block rounded px-1 py-1 font-mono text-[0.75rem] text-fg-soft hover:bg-surface-2 hover:text-fg"
                    >
                      {toolName(tool)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
          <section className="card-c">
            <h2 className="h-section">{g.changedTitle}</h2>
            <p className="text-[0.8rem] leading-relaxed text-muted">
              {g.changedBody1}{' '}
              <Link to="/changelog" className="text-brand hover:underline">
                {g.changelogLink}
              </Link>
              {g.changedBody2}
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
