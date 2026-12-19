import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories, toolsInCategory } from '../data/tool-meta';
import { useSeo } from '../lib/seo';
import { CategoryIcon } from '../components/common/CategoryIcon';

export function CategoriesPage() {
  useSeo({
    title: 'Tool categories',
    description:
      'Every DevLune category in one view: JSON, encoding, generators, regex, database, Linux, security, and web and network tools.',
    path: '/categories',
  });

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold sm:text-3xl">Tool categories</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Tools are grouped by the problem they solve. Pick a category to see everything inside it.
        </p>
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
                  <h2 id={`category-${category.id}`} className="text-base font-semibold">
                    {category.name}
                  </h2>
                  <p className="text-xs text-muted">
                    {available.length} {available.length === 1 ? 'tool' : 'tools'}
                    {tools.length > available.length
                      ? `, ${tools.length - available.length} planned`
                      : ''}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{category.description}</p>
              <ul className="mt-3 space-y-1.5">
                {tools.map((tool) => (
                  <li key={tool.slug}>
                    {tool.status === 'available' ? (
                      <Link
                        to={`/tools/${tool.slug}`}
                        className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-fg-soft hover:bg-surface-2 hover:text-fg"
                      >
                        <span>{tool.name}</span>
                        <ArrowRight
                          size={14}
                          className="text-muted opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </Link>
                    ) : (
                      <div className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-muted">
                        <span>{tool.name}</span>
                        <span className="badge">Planned</span>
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
