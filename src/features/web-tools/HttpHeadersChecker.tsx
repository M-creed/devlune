import { useState } from 'react';
import { Search } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { EmptyNote, LoadingNote, MetaLine, Rows, ServerNote, useApiCall } from './network-ui';
import { useTr } from '../../i18n';

interface HeaderRow {
  name: string;
  value: string;
}

interface HeadersResult {
  requestedUrl: string;
  finalUrl: string;
  status: number;
  statusText: string;
  contentType: string | null;
  server: string | null;
  redirects: Array<{ from: string; to: string; status: number }>;
  security: HeaderRow[];
  missingSecurity: string[];
  headers: HeaderRow[];
  cookieNames: string[];
  elapsedMs: number;
}

function headersToText(result: HeadersResult): string {
  const lines = [`HTTP ${result.status} ${result.statusText}`, `final URL: ${result.finalUrl}`, ''];
  for (const header of result.headers) lines.push(`${header.name}: ${header.value}`);
  return lines.join('\n');
}

export default function HttpHeadersChecker() {
  const tr = useTr();
  const [url, setUrl] = useState('');
  const { loading, data, meta, error, run } = useApiCall<HeadersResult>();

  const submit = () => {
    void run('/api/http-headers', { url: url.trim() });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('URL to check')}
          actions={
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={submit}
              disabled={loading || !url.trim()}
            >
              <Search size={14} />
              {loading ? 'Checking...' : 'Check'}
            </button>
          }
        />
        <label className="sr-only" htmlFor="headers-check-url">
          {tr('URL to check')}
        </label>
        <input
          id="headers-check-url"
          className="input h-9 w-full font-mono text-sm"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && url.trim() && !loading) submit();
          }}
          placeholder="https://example.com"
          spellCheck={false}
          autoComplete="off"
        />
        <p className="hint mt-2">
          {tr('A bare host name is upgraded to https. Only http and https are accepted.')}
        </p>
        <ServerNote>
          {tr(
            "Your browser cannot read another site's response headers, so our server makes the request and returns only the status line and headers. The page body is never downloaded, cookie values are never returned (only their names), and private or internal addresses are refused.",
          )}
        </ServerNote>
        <MetaLine meta={meta} />
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Response')}
          actions={
            <CopyButton
              value={data ? headersToText(data) : ''}
              label={tr('Copy')}
              disabled={!data}
            />
          }
        />
        {loading ? <LoadingNote label={tr('Requesting the URL from our server...')} /> : null}
        {!loading && error ? <ErrorNote>{error}</ErrorNote> : null}
        {!loading && !error && data ? (
          <div className="space-y-3">
            <Rows
              rows={[
                ['Status', `${data.status} ${data.statusText}`.trim()],
                ['Final URL', data.finalUrl],
                ['Content type', data.contentType ?? 'not sent'],
                ['Server', data.server ?? 'not sent'],
                ['Answered in', `${data.elapsedMs} ms`],
                ['Redirects', data.redirects.length === 0 ? 'none' : String(data.redirects.length)],
              ]}
            />

            {data.redirects.length > 0 ? (
              <div>
                <p className="mb-1.5 text-[0.7rem] uppercase tracking-wider text-muted">
                  {tr('Redirect chain')}
                </p>
                <ol className="space-y-1 font-mono text-[0.72rem] text-fg-soft">
                  {data.redirects.map((hop, index) => (
                    <li key={`${hop.to}-${index}`} className="break-all">
                      {hop.status} → {hop.to}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            <div>
              <p className="mb-1.5 text-[0.7rem] uppercase tracking-wider text-muted">
                {tr('Security headers')}
              </p>
              {data.security.length === 0 ? (
                <EmptyNote>
                  {tr('None of the common security headers are set on this response.')}
                </EmptyNote>
              ) : (
                <ul className="space-y-1">
                  {data.security.map((header) => (
                    <li
                      key={header.name}
                      className="rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[0.72rem]"
                    >
                      <span className="text-fg">{header.name}</span>
                      <span className="block break-all text-muted">{header.value}</span>
                    </li>
                  ))}
                </ul>
              )}
              {data.missingSecurity.length > 0 ? (
                <p className="hint mt-2">
                  {tr('Not set:')} {data.missingSecurity.join(', ')}
                </p>
              ) : null}
            </div>

            {data.cookieNames.length > 0 ? (
              <p className="hint">
                {tr('Cookies set (names only):')} {data.cookieNames.join(', ')}
              </p>
            ) : null}

            <details className="rounded-lg border border-line bg-surface-2 px-2.5 py-2">
              <summary className="cursor-pointer text-[0.72rem] font-medium text-fg-soft">
                {tr('All')} {data.headers.length} {tr('headers')}
              </summary>
              <pre className="scrollbar-thin mt-2 max-h-72 overflow-auto font-mono text-[0.7rem] leading-relaxed text-fg-soft">
                {data.headers.map((header) => `${header.name}: ${header.value}`).join('\n')}
              </pre>
            </details>
          </div>
        ) : null}
        {!loading && !error && !data ? (
          <EmptyNote>{tr('Enter a URL to see the headers it returns.')}</EmptyNote>
        ) : null}
      </Panel>
    </div>
  );
}
