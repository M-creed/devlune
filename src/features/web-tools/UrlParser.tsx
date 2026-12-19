import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { parseUrl } from '../../lib/url';
import { useTr } from '../../i18n';

export default function UrlParser() {
  const tr = useTr();
  const [input, setInput] = useState('');
  const result = useMemo(() => (input.trim() ? parseUrl(input) : null), [input]);

  const rows: [string, string][] = result?.ok
    ? [
        ['Protocol', result.value.protocol],
        ['Hostname', result.value.hostname],
        ['Port', result.value.port || '(default)'],
        ['Origin', result.value.origin],
        ['Pathname', result.value.pathname],
        ['Query', result.value.search || '(none)'],
        ['Fragment', result.value.hash || '(none)'],
        ['Username', result.value.username || '(none)'],
      ]
    : [];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('URL')}
          actions={
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setInput('')}
              disabled={!input}
            >
              {tr('Clear')}
            </button>
          }
        />
        <label className="sr-only" htmlFor="url-parse-input">
          {tr('URL')}
        </label>
        <textarea
          id="url-parse-input"
          className="textarea h-24 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="https://api.example.com:8443/v1/users?page=2&sort=name#results"
          spellCheck={false}
        />
        {result?.ok === false ? <ErrorNote>{result.error}</ErrorNote> : null}
        <p className="hint mt-2">
          {tr(
            "Parsing uses the browser's own URL parser, so the components follow the WHATWG URL standard exactly.",
          )}
        </p>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Components')} />
        {result?.ok ? (
          <div className="space-y-3">
            <dl className="grid gap-1.5">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start gap-2 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5"
                >
                  <dt className="w-24 shrink-0 text-[0.7rem] uppercase tracking-wider text-muted">
                    {label}
                  </dt>
                  <dd className="min-w-0 flex-1 break-all font-mono text-[0.78rem] text-fg">
                    {value}
                  </dd>
                  <CopyButton value={value} compact label={`Copy ${label}`} />
                </div>
              ))}
            </dl>
            <div>
              <p className="mb-1 text-[0.7rem] uppercase tracking-wider text-muted">
                {tr('Query parameters (')}
                {result.value.parameters.length})
              </p>
              {result.value.parameters.length === 0 ? (
                <p className="text-sm text-muted">{tr('This URL has no query parameters.')}</p>
              ) : (
                <table className="w-full overflow-hidden rounded-lg border border-line text-sm">
                  <thead>
                    <tr className="bg-surface-2 text-[0.68rem] uppercase tracking-wider text-muted">
                      <th className="px-2.5 py-1.5 text-left font-medium">{tr('Key')}</th>
                      <th className="px-2.5 py-1.5 text-left font-medium">{tr('Value')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.value.parameters.map((parameter, index) => (
                      <tr key={`${parameter.key}-${index}`} className="border-t border-line">
                        <td className="break-all px-2.5 py-1.5 font-mono text-[0.75rem] text-fg">
                          {parameter.decodedKey}
                        </td>
                        <td className="break-all px-2.5 py-1.5 font-mono text-[0.75rem] text-fg-soft">
                          {parameter.decodedValue || '(empty)'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">{tr('Paste a URL to see its parts.')}</p>
        )}
      </Panel>
    </div>
  );
}
