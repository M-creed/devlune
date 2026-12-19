import { Link } from 'react-router-dom';
import { Lock, Sparkles, Wrench } from 'lucide-react';
import { site } from '../config/site';
import { availableTools, categories } from '../data/tool-meta';
import { useSeo } from '../lib/seo';
import { useI18n } from '../i18n';

export function AboutPage() {
  const { t } = useI18n();
  const a = t.aboutPage;

  useSeo({ title: a.seoTitle, description: a.seoDescription, path: '/about' });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="h-page">{a.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-fg-soft">{a.intro}</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="card p-4">
            <Sparkles size={18} className="text-brand" />
            <p className="mt-2 text-2xl font-semibold">{availableTools.length}</p>
            <p className="text-xs text-muted">{a.workingTools}</p>
          </div>
          <div className="card p-4">
            <Wrench size={18} className="text-brand" />
            <p className="mt-2 text-2xl font-semibold">{categories.length}</p>
            <p className="text-xs text-muted">{a.categories}</p>
          </div>
          <div className="card p-4">
            <Lock size={18} className="text-brand" />
            <p className="mt-2 text-2xl font-semibold">
              {availableTools.filter((tool) => tool.processing === 'local').length}
            </p>
            <p className="text-xs text-muted">{a.runInBrowser}</p>
          </div>
        </div>

        <div className="prose-page mt-8">
          <h2>{a.howTitle}</h2>
          <p>{a.howBody1}</p>
          <p>
            {a.howBody2a} <span className="badge ms-1.5 align-middle">{a.serverAssistedBadge}</span>{' '}
            {a.howBody2b}
          </p>

          <h2>{a.principlesTitle}</h2>
          <ul>
            {a.principles.map((principle) => (
              <li key={principle.title}>
                <strong>{principle.title}</strong> {principle.body}
              </li>
            ))}
          </ul>

          <h2>{a.builtInOpenTitle}</h2>
          <p>
            {a.builtInOpenBody1}{' '}
            <a href={site.github} target="_blank" rel="noreferrer noopener">
              github.com/M-creed/devlune
            </a>
            . {a.builtInOpenBody2}
          </p>

          <h2>{a.contactTitle}</h2>
          <p>
            {a.contactBody1} <Link to="/contact">{a.contactLink}</Link> {a.contactBody2}
          </p>
        </div>
      </div>
    </div>
  );
}
