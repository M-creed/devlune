import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Star, X } from 'lucide-react';
import { availableTools, categories, plannedTools } from '../data/tool-meta';
import type { CategoryId } from '../data/tool-meta';
import { searchTools } from '../lib/search';
import { useSeo } from '../lib/seo';
import { usePreferences } from '../hooks/usePreferences';
import { ToolCard } from '../components/common/ToolCard';
import { CategoryIcon } from '../components/common/CategoryIcon';

export function ToolsDirectoryPage() {
  const [params, setParams] = useSearchParams();
  const initialQuery = params.get('q') ?? '';
  const initialCategory = params.get('category');
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryId | 'all'>(
    categories.some((item) => item.id === initialCategory)
      ? (initialCategory as CategoryId)
      : 'all',
  );
  const [favoritesOnly, setFavoritesOnly] = useState(params.get('favorites') === '1');
  const { favorites } = usePreferences();

  useSeo({
    title: 'All tools',
    description:
      'Browse every DevLune tool: JSON formatters, encoders, generators, a regex tester, SQL and Linux helpers, security utilities and network lookups. All free, and most run entirely in your browser.',
    path: '/tools',
  });

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (category !== 'all') next.set('category', category);
    if (favoritesOnly) next.set('favorites', '1');
    setParams(next, { replace: true });
  }, [query, category, favoritesOnly, setParams]);

  const results = useMemo(() => {
    let list = availableTools;
    if (category !== 'all') list = list.filter((tool) => tool.category === category);
    if (favoritesOnly) list = list.filter((tool) => favorites.includes(tool.slug));
    return searchTools(query, list);
  }, [query, category, favoritesOnly, favorites]);

  const activeCategory = categories.find((item) => item.id === category);

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">All tools</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {availableTools.length} working tools across {categories.length} categories. No account,
          no tracking, and nothing you type is stored. Most run entirely in your browser; the five
          network tools use one endpoint on our server, and each of those says so on its page.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter tools by name, keyword or category"
            aria-label="Filter tools"
            className="input pl-9 pr-9"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-fg"
              aria-label="Clear filter"
            >
              <X size={15} />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.7rem] transition-colors ${
              category === 'all'
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-line bg-surface text-muted hover:text-fg'
            }`}
          >
            All tools
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.7rem] transition-colors ${
                category === item.id
                  ? 'border-brand bg-brand-soft text-brand'
                  : 'border-line bg-surface text-muted hover:text-fg'
              }`}
            >
              <CategoryIcon category={item.id} size={13} />
              {item.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setFavoritesOnly((value) => !value)}
            aria-pressed={favoritesOnly}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.7rem] transition-colors ${
              favoritesOnly
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-line bg-surface text-muted hover:text-fg'
            }`}
          >
            <Star size={13} fill={favoritesOnly ? 'currentColor' : 'none'} />
            Favourites {favorites.length > 0 ? `(${favorites.length})` : ''}
          </button>
        </div>
      </div>

      <p className="mt-5 font-mono text-[0.7rem] text-muted" aria-live="polite">
        {results.length} {results.length === 1 ? 'tool' : 'tools'}
        {activeCategory ? ` in ${activeCategory.name}` : ''}
        {query.trim() ? ` matching "${query.trim()}"` : ''}
      </p>

      {results.length === 0 ? (
        <div className="card mt-4 p-8 text-center">
          <p className="text-sm font-medium">No tools match that filter.</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
            Try a different keyword, clear the category filter, or turn off the favourites filter.
          </p>
          <button
            type="button"
            className="btn mt-4"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setFavoritesOnly(false);
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}

      {plannedTools.length > 0 ? (
        <section className="mt-12" aria-labelledby="planned-heading">
          <h2 id="planned-heading" className="text-lg font-semibold">
            Planned tools
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            These need a server to make network requests safely. They will be added with a
            server-side proxy that validates input, blocks private addresses and rate-limits
            requests. Until then they are listed as planned, not shipped.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {plannedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
