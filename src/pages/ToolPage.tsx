import { Suspense, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { availableTools, getTool } from '../data/tool-meta';
import { toolComponents } from '../data/tool-components';
import { toolGuides } from '../data/tool-guides';
import { toolSizes } from '../data/tool-sizes';
import { useSeo } from '../lib/seo';
import { usePreferences } from '../hooks/usePreferences';
import { CategoryIcon } from '../components/common/CategoryIcon';
import { NotFoundPage } from './NotFound';

function ToolSkeleton() {
  return (
    <div className="p-4" aria-busy="true" aria-label="Loading tool">
      <div className="skeleton h-5 w-40" />
      <div className="skeleton mt-3 h-28 w-full" />
      <div className="mt-3 flex gap-2">
        <div className="skeleton h-9 w-24" />
        <div className="skeleton h-9 w-24" />
      </div>
    </div>
  );
}

export function ToolPage() {
  const { slug = '' } = useParams();
  const tool = getTool(slug);
  const { recordVisit, isFavorite, toggleFavorite } = usePreferences();
  const available = tool?.status === 'available';

  useEffect(() => {
    if (available) recordVisit(slug);
  }, [available, slug, recordVisit]);

  useSeo({
    title: tool ? tool.name : 'Tool not found',
    description: tool ? tool.summary : 'This tool does not exist on DevLune.',
    path: `/tools/${slug}`,
    noindex: !tool || tool.status === 'planned',
  });

  if (!tool) return <NotFoundPage />;

  const guide = toolGuides[tool.slug];
  const Component = toolComponents[tool.slug];
  const size = toolSizes[tool.slug];
  const related = availableTools
    .filter((item) => item.category === tool.category && item.slug !== tool.slug)
    .slice(0, 3);
  const favorite = isFavorite(tool.slug);

  return (
    <div className="container-page py-6 sm:py-8">
      <nav aria-label="Breadcrumb" className="font-mono text-[0.7rem] text-muted">
        <Link to="/tools" className="hover:text-fg">
          tools
        </Link>
        <span className="px-1.5 opacity-50">/</span>
        <Link to={`/tools?category=${tool.category}`} className="hover:text-fg">
          {tool.category}
        </Link>
        <span className="px-1.5 opacity-50">/</span>
        <span className="text-fg-soft">{tool.slug}</span>
      </nav>

      <header className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-line bg-brand-soft text-brand">
            <CategoryIcon category={tool.category} size={19} />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{tool.name}</h1>
            <p className="mt-1 max-w-2xl text-[0.85rem] leading-relaxed text-muted">
              {tool.summary}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {available ? (
                tool.processing === 'local' ? (
                  <span className="badge badge-ok">● runs in your browser</span>
                ) : (
                  <span className="badge badge-ok">● server-assisted</span>
                )
              ) : (
                <span className="badge badge-warn">planned</span>
              )}
              <span className="badge">{tool.category}</span>
              {size ? <span className="badge">{size} kB</span> : null}
            </div>
          </div>
        </div>
        {available ? (
          <button
            type="button"
            onClick={() => toggleFavorite(tool.slug)}
            className={`btn ${favorite ? 'text-brand' : ''}`}
            aria-pressed={favorite}
          >
            <Star size={15} fill={favorite ? 'currentColor' : 'none'} />
            {favorite ? 'Saved' : 'Save to favourites'}
          </button>
        ) : null}
      </header>

      <div className="window mt-5">
        <div className="window-bar">
          <span className="chrome-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="window-tabs">
            <span className="on">{tool.slug}</span>
            {related[0] ? <span>{related[0].slug}</span> : null}
          </span>
          <span className="ml-auto hidden sm:inline">
            {tool.processing === 'local' ? 'runs locally' : 'server-assisted'} · v0.1
          </span>
        </div>
        {available && Component ? (
          <div className="p-3 sm:p-4">
            <Suspense fallback={<ToolSkeleton />}>
              <Component />
            </Suspense>
          </div>
        ) : (
          <div className="p-6">
            <h2 className="text-base font-semibold">This tool is not available yet</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {tool.plannedNote} It is listed here so the roadmap is honest about what exists. Every
              tool marked as available works fully today.
            </p>
            <Link to="/tools" className="btn mt-4">
              Browse available tools
            </Link>
          </div>
        )}
      </div>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div>
          {guide ? (
            <section className="card-c" aria-labelledby="how-to-use">
              <h2 id="how-to-use" className="text-[0.9rem] font-semibold">
                How to use it
              </h2>
              <ol className="mt-2 space-y-1.5">
                {guide.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-2.5 text-[0.82rem] leading-relaxed text-fg-soft"
                  >
                    <span className="font-mono text-[0.72rem] text-brand">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              {guide.notes && guide.notes.length > 0 ? (
                <ul className="mt-3 space-y-1.5 border-t border-line pt-2.5">
                  {guide.notes.map((note) => (
                    <li key={note} className="text-[0.78rem] leading-relaxed text-muted">
                      {note}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ) : null}
        </div>

        <aside className="space-y-3">
          <section className="card-c">
            <h2 className="text-[0.85rem] font-semibold">Privacy</h2>
            <p className="text-[0.78rem] leading-relaxed text-muted">
              {!available
                ? 'When this tool ships, requests will go through the DevLune backend proxy, and the page will say exactly which external service is contacted.'
                : tool.processing === 'local'
                  ? 'Processing happens in this tab. Nothing is uploaded, logged or stored by DevLune.'
                  : 'This tool asks a DevLune endpoint on this domain, which makes the request and keeps no copy of it. The input panel above says exactly what is sent and which service answers.'}
            </p>
          </section>

          {related.length > 0 ? (
            <section className="card-c">
              <h2 className="text-[0.85rem] font-semibold">Related</h2>
              <ul className="space-y-1">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/tools/${item.slug}`}
                      className="group flex items-center justify-between gap-2 rounded px-1 py-1 font-mono text-[0.75rem] text-fg-soft hover:bg-surface-2 hover:text-fg"
                    >
                      <span className="truncate">{item.name}</span>
                      <ArrowRight
                        size={12}
                        className="shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
