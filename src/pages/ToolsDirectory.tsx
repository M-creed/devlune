import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Star, X } from 'lucide-react';
import { availableTools, categories, getCategory, plannedTools } from '../data/tool-meta';
import type { CategoryId } from '../data/tool-meta';
import { searchTools } from '../lib/search';
import { useSeo } from '../lib/seo';
import { usePreferences } from '../hooks/usePreferences';
import { useI18n } from '../i18n';
import { ToolCard } from '../components/common/ToolCard';
import { CategoryIcon } from '../components/common/CategoryIcon';

export function ToolsDirectoryPage() {
  const { t, categoryName, toolName, toolDescription } = useI18n();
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
    title: t.toolsPage.seoTitle,
    description: t.toolsPage.seoDescription,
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
    return searchTools(query, list, (tool) => {
      const meta = getCategory(tool.category);
      return `${toolName(tool)} ${toolDescription(tool)} ${meta ? categoryName(meta) : ''}`;
    });
  }, [query, category, favoritesOnly, favorites, toolName, toolDescription, categoryName]);

  const activeCategory = categories.find((item) => item.id === category);

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.toolsPage.title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {t.counts.toolsAcross(availableTools.length, categories.length)} {t.toolsPage.intro}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.toolsPage.filterPlaceholder}
            aria-label={t.toolsPage.filterAria}
            className="input ps-9 pe-9"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute end-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-fg"
              aria-label={t.toolsPage.clearFilter}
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
            {t.toolsPage.allTools}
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
              {categoryName(item)}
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
            {favorites.length > 0 ? t.counts.favourites(favorites.length) : t.toolsPage.favourites}
          </button>
        </div>
      </div>

      <p className="mt-5 font-mono text-[0.7rem] text-muted" aria-live="polite">
        {t.toolsPage.resultLine(results.length)}
        {activeCategory ? t.toolsPage.inCategory(categoryName(activeCategory)) : ''}
        {query.trim() ? t.toolsPage.matching(query.trim()) : ''}
      </p>

      {results.length === 0 ? (
        <div className="card mt-4 p-8 text-center">
          <p className="text-sm font-medium">{t.toolsPage.noMatchTitle}</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted">{t.toolsPage.noMatchBody}</p>
          <button
            type="button"
            className="btn mt-4"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setFavoritesOnly(false);
            }}
          >
            {t.toolsPage.resetFilters}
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
          <h2 id="planned-heading" className="h-section">
            {t.toolsPage.plannedTitle}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted">{t.toolsPage.plannedBody}</p>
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
