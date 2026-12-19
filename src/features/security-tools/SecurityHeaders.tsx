import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Panel, PanelHeader } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { securityHeaders } from '../../data/security-headers';
import { useTr } from '../../i18n';

export default function SecurityHeaders() {
  const tr = useTr();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return securityHeaders;
    return securityHeaders.filter(
      (header) =>
        header.name.toLowerCase().includes(term) ||
        header.summary.toLowerCase().includes(term) ||
        header.protects.toLowerCase().includes(term),
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <Panel>
        <PanelHeader title={tr('Find a header')} />
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            className="input pl-9"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tr('Search headers, for example CSP or frame')}
            aria-label={tr('Search headers')}
          />
        </div>
      </Panel>

      <div className="grid gap-3 lg:grid-cols-2">
        {results.map((header) => (
          <section key={header.name} className="card p-4">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-mono text-sm font-semibold text-brand">{header.name}</h2>
              <span className="badge">{header.category}</span>
            </div>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-fg-soft">{header.summary}</p>
            <div className="mt-2">
              <div className="flex items-center justify-between">
                <span className="text-[0.68rem] uppercase tracking-wider text-muted">
                  {tr('Example')}
                </span>
                <CopyButton value={header.example} compact label={tr('Copy example')} />
              </div>
              <pre className="mt-1 overflow-x-auto rounded-lg border border-line bg-code px-2.5 py-2 font-mono text-[0.72rem] text-fg">
                {header.example}
              </pre>
            </div>
            <p className="mt-2 text-[0.8rem] text-muted">
              <span className="font-medium text-fg-soft">{tr('Protects against:')} </span>
              {header.protects}
            </p>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{header.notes}</p>
          </section>
        ))}
      </div>
      {results.length === 0 ? (
        <div className="card p-6 text-center text-sm text-muted">
          {tr('No header matches that search.')}
        </div>
      ) : null}
    </div>
  );
}
