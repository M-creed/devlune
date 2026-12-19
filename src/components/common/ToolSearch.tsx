import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { availableTools, getCategory } from '../../data/tool-meta';
import { useI18n } from '../../i18n';
import { searchTools } from '../../lib/search';

export function ToolSearch({
  autoFocus,
  size = 'md',
  onNavigate,
  placeholder,
}: {
  autoFocus?: boolean;
  size?: 'md' | 'lg';
  onNavigate?: () => void;
  placeholder?: string;
}) {
  const { t, toolName, toolDescription, categoryName } = useI18n();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const list = searchTools(query, availableTools, (tool) => {
      const category = getCategory(tool.category);
      return `${toolName(tool)} ${toolDescription(tool)} ${category ? categoryName(category) : ''}`;
    });
    return query.trim() ? list.slice(0, 7) : [];
  }, [query, toolName, toolDescription, categoryName]);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const go = (slug: string) => {
    setOpen(false);
    setQuery('');
    onNavigate?.();
    navigate(`/tools/${slug}`);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActive((value) => (results.length ? (value + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((value) => (results.length ? (value - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter') {
      const picked = results[active];
      if (picked) {
        event.preventDefault();
        go(picked.slug);
      } else if (query.trim()) {
        setOpen(false);
        onNavigate?.();
        navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
      }
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="relative w-full" ref={wrapRef}>
      <div className="relative">
        <Search
          size={size === 'lg' ? 19 : 16}
          className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls="tool-search-results"
          aria-autocomplete="list"
          value={query}
          placeholder={placeholder ?? t.search.placeholder}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className={`input w-full ${size === 'lg' ? 'h-13 ps-11 pe-4 text-base' : 'ps-9'}`}
          style={size === 'lg' ? { height: '3.25rem', fontSize: '1rem' } : undefined}
        />
      </div>
      {open && query.trim() ? (
        <div
          id="tool-search-results"
          role="listbox"
          className="absolute start-0 end-0 top-[calc(100%+0.4rem)] z-50 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-xl"
        >
          {results.length === 0 ? (
            <p className="px-3 py-3 text-sm text-muted">
              {t.search.noMatch} &quot;{query}&quot;. {t.search.tryShorter}{' '}
              <Link className="text-brand underline" to="/tools">
                {t.search.directory}
              </Link>
              .
            </p>
          ) : (
            results.map((tool, index) => (
              <button
                key={tool.slug}
                type="button"
                role="option"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => go(tool.slug)}
                className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-start ${
                  index === active ? 'bg-surface-2' : ''
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-fg">
                    {toolName(tool)}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {getCategory(tool.category)
                      ? `${categoryName(getCategory(tool.category)!)} - `
                      : ''}
                    {toolDescription(tool)}
                  </span>
                </span>
                <ArrowRight size={14} className="shrink-0 text-muted rtl-flip" />
              </button>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
