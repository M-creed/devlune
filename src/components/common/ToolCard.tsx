import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { ToolMeta } from '../../data/tool-meta';
import { getCategory } from '../../data/tool-meta';
import { toolSizes } from '../../data/tool-sizes';
import { usePreferences } from '../../hooks/usePreferences';
import { useI18n } from '../../i18n';
import { CategoryIcon } from './CategoryIcon';

export function ToolCard({ tool }: { tool: ToolMeta }) {
  const { t, toolName, toolDescription, categoryName } = useI18n();
  const { isFavorite, toggleFavorite } = usePreferences();
  const favorite = isFavorite(tool.slug);
  const category = getCategory(tool.category);
  const size = toolSizes[tool.slug];
  const name = toolName(tool);

  if (tool.status === 'planned') {
    return (
      <div className="card-c opacity-75" aria-disabled="true">
        <div className="flex items-start justify-between">
          <span className="ico">
            <CategoryIcon category={tool.category} size={14} />
          </span>
          <span className="badge">{t.categoriesPage.plannedBadge}</span>
        </div>
        <h3 className="name-mono">{name}</h3>
        <p className="text-[0.78rem] leading-relaxed text-muted">{toolDescription(tool)}</p>
        <p className="status">{tool.plannedNote}</p>
      </div>
    );
  }

  return (
    <div className="card-c group relative">
      <div className="flex items-start justify-between">
        <span className="ico">
          <CategoryIcon category={tool.category} size={14} />
        </span>
        <div className="flex items-center gap-1">
          {tool.isNew ? <span className="badge badge-brand">new</span> : null}
          <button
            type="button"
            onClick={() => toggleFavorite(tool.slug)}
            aria-label={`${favorite ? '\u2212' : '+'} ${name}`}
            aria-pressed={favorite}
            className={`rounded p-1 transition-colors ${
              favorite ? 'text-brand' : 'text-muted opacity-70 hover:text-fg'
            }`}
          >
            <Star size={14} fill={favorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      <h3 className="name-mono">
        <Link to={`/tools/${tool.slug}`} className="after:absolute after:inset-0">
          {name}
        </Link>
      </h3>
      <p className="text-[0.78rem] leading-relaxed text-muted">{toolDescription(tool)}</p>
      <p className="status">
        <span className="dot">●</span> {t.toolPage.runsLocally}
        <span className="opacity-40">·</span>
        {category ? categoryName(category) : null}
        {size ? (
          <>
            <span className="opacity-40">·</span>
            <span title="Approximate size of this tool's source code">{size} kB</span>
          </>
        ) : null}
      </p>
    </div>
  );
}
