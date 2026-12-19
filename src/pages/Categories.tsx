import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories, toolsInCategory } from '../data/tool-meta';
import { useSeo } from '../lib/seo';
import { useI18n } from '../i18n';
import { CategoryIcon } from '../components/common/CategoryIcon';

export function CategoriesPage() {
  const { t, categoryName, categoryDescription, toolName } = useI18n();

  useSeo({
    title: t.categoriesPage.seoTitle,
    description: t.categoriesPage.seoDescription,
    path: '/categories',
  });

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold sm:text-3xl">{t.categoriesPage.title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t.categoriesPage.intro}</p>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {categories.map((category) => {
          const tools = toolsInCategory(category.id);
          const available = tools.filter((tool) => tool.status === 'available');
          return (
            <section
              key={category.id}
              className="card p-5"
              aria-labelledby={`category-${category.id}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line bg-brand-soft text-brand">
                  <CategoryIcon category={category.id} size={19} />
                </span>
                <div>
                  <h2 id={`category-${category.id}`} className="h-section">
                    {categoryName(category)}
                  </h2>
                  <p className="text-xs text-muted">
                    {t.counts.toolsInCategory(available.length)}
                    {tools.length > available.length
                      ? t.counts.plannedInCategory(tools.length - available.length)
                      : ''}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{categoryDescription(category)}</p>
              <ul className="mt-3 space-y-1.5">
                {tools.map((tool) => (
                  <li key={tool.slug}>
                    {tool.status === 'available' ? (
                      <Link
                        to={`/tools/${tool.slug}`}
                        className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-fg-soft hover:bg-surface-2 hover:text-fg"
                      >
                        <span>{toolName(tool)}</span>
                        <ArrowRight
                          size={14}
                          className="text-muted opacity-0 transition-opacity group-hover:opacity-100 rtl-flip"
                        />
                      </Link>
                    ) : (
                      <div className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-muted">
                        <span>{toolName(tool)}</span>
                        <span className="badge">{t.categoriesPage.plannedBadge}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
