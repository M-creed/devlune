import { useMemo, useState } from 'react';
import { Search, TriangleAlert } from 'lucide-react';
import { Panel, PanelHeader } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { linuxCommands } from '../../data/linux-commands';
import { useTr } from '../../i18n';

const CATEGORIES = [
  'all',
  'files',
  'search',
  'text',
  'process',
  'network',
  'permissions',
  'system',
] as const;

export default function LinuxCommandReference() {
  const tr = useTr();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('all');
  const [open, setOpen] = useState<string | null>('ls');

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return linuxCommands.filter((command) => {
      if (category !== 'all' && command.category !== category) return false;
      if (!term) return true;
      return (
        command.name.includes(term) ||
        command.summary.toLowerCase().includes(term) ||
        command.examples.some((example) => example.command.toLowerCase().includes(term)) ||
        command.options.some((option) => option.description.toLowerCase().includes(term))
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-4">
      <Panel>
        <PanelHeader title={tr('Find a command')} />
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            className="input pl-9"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tr('Search by command or task, for example chmod or find files')}
            aria-label={tr('Search commands')}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-2.5 py-1 text-xs capitalize ${
                category === item
                  ? 'border-brand bg-brand-soft text-brand'
                  : 'border-line bg-surface text-muted hover:text-fg'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">
          {results.length} {tr('commands')}
        </p>
      </Panel>

      <div className="space-y-2">
        {results.map((command) => {
          const isOpen = open === command.name;
          return (
            <section key={command.name} className="card overflow-hidden">
              <button
                type="button"
                className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-surface-2"
                onClick={() => setOpen(isOpen ? null : command.name)}
                aria-expanded={isOpen}
              >
                <code className="font-mono text-sm font-semibold text-brand">{command.name}</code>
                <span className="flex-1 text-[0.82rem] text-muted">{command.summary}</span>
                {command.warning ? (
                  <TriangleAlert size={14} className="shrink-0 text-warn" />
                ) : null}
              </button>
              {isOpen ? (
                <div className="border-t border-line px-4 py-3">
                  <p className="font-mono text-xs text-fg-soft">{command.syntax}</p>
                  {command.warning ? (
                    <p className="mt-2 rounded-lg border border-warn/40 bg-warn-soft px-2.5 py-2 text-xs text-warn">
                      {command.warning}
                    </p>
                  ) : null}
                  {command.options.length > 0 ? (
                    <dl className="mt-3 grid gap-1.5 sm:grid-cols-2">
                      {command.options.map((option) => (
                        <div key={option.flag} className="flex gap-2 text-[0.8rem]">
                          <dt className="shrink-0 font-mono text-fg">{option.flag}</dt>
                          <dd className="text-muted">{option.description}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  <div className="mt-3 space-y-1.5">
                    {command.examples.map((example) => (
                      <div
                        key={example.command}
                        className="flex items-start gap-2 rounded-lg border border-line bg-code px-2.5 py-2"
                      >
                        <div className="min-w-0 flex-1">
                          <code className="block break-all font-mono text-[0.78rem] text-fg">
                            {example.command}
                          </code>
                          <p className="mt-0.5 text-[0.72rem] text-muted">{example.description}</p>
                        </div>
                        <CopyButton value={example.command} compact label={tr('Copy command')} />
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </section>
          );
        })}
        {results.length === 0 ? (
          <div className="card p-6 text-center text-sm text-muted">
            {tr('No command matches that search. Try a shorter word.')}
          </div>
        ) : null}
      </div>
    </div>
  );
}
