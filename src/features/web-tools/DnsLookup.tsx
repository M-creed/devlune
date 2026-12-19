import { useState } from 'react';
import { Search } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { EmptyNote, LoadingNote, MetaLine, ServerNote, useApiCall } from './network-ui';
import { useTr } from '../../i18n';

interface DnsRecord {
  name: string;
  type: string;
  ttl: number | null;
  value: string;
}

interface DnsResult {
  name: string;
  type: string;
  status: string;
  records: DnsRecord[];
  authority: DnsRecord[];
}

const TYPES = ['A', 'AAAA', 'CNAME', 'MX', 'TXT', 'NS', 'SOA', 'CAA', 'SRV', 'PTR'] as const;

function recordsToText(result: DnsResult): string {
  return result.records
    .map((record) => `${record.name}\t${record.ttl ?? ''}\t${record.type}\t${record.value}`)
    .join('\n');
}

export default function DnsLookup() {
  const tr = useTr();
  const [name, setName] = useState('');
  const [type, setType] = useState<string>('A');
  const { loading, data, meta, error, run } = useApiCall<DnsResult>();

  const submit = () => {
    void run('/api/dns-lookup', { name: name.trim(), type });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Domain')}
          actions={
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={submit}
              disabled={loading || !name.trim()}
            >
              <Search size={14} />
              {loading ? 'Looking up...' : 'Look up'}
            </button>
          }
        />
        <label className="sr-only" htmlFor="dns-lookup-name">
          {tr('Domain name')}
        </label>
        <input
          id="dns-lookup-name"
          className="input h-9 w-full font-mono text-sm"
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && name.trim() && !loading) submit();
          }}
          placeholder="example.com"
          spellCheck={false}
          autoComplete="off"
        />
        <div className="mt-3 flex items-center gap-2">
          <label className="text-xs text-muted" htmlFor="dns-lookup-type">
            {tr('Record type')}
          </label>
          <select
            id="dns-lookup-type"
            className="select h-8 w-28 text-xs"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            {TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <ServerNote>
          {tr(
            'Browsers cannot make DNS queries, so the lookup goes through our endpoint to a DNS-over-HTTPS resolver (Google Public DNS, with Cloudflare as a fallback). Only the domain and record type are sent.',
          )}
        </ServerNote>
        <MetaLine meta={meta} />
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Records')}
          actions={
            <CopyButton
              value={data ? recordsToText(data) : ''}
              label={tr('Copy')}
              disabled={!data}
            />
          }
        />
        {loading ? <LoadingNote label={tr('Asking the resolver...')} /> : null}
        {!loading && error ? <ErrorNote>{error}</ErrorNote> : null}
        {!loading && !error && data ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`badge ${data.status === 'NOERROR' ? 'badge-ok' : 'badge-warn'}`}>
                {data.status}
              </span>
              <span className="badge">{data.type}</span>
              <span className="text-muted">
                {data.records.length} {tr('record(s)')}
              </span>
            </div>

            {data.records.length > 0 ? (
              <div className="scrollbar-thin overflow-x-auto rounded-lg border border-line">
                <table className="w-full text-left text-[0.75rem]">
                  <thead className="bg-surface-2 text-[0.68rem] uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-2.5 py-2 font-medium">{tr('Name')}</th>
                      <th className="px-2.5 py-2 font-medium">{tr('Type')}</th>
                      <th className="px-2.5 py-2 font-medium">{tr('TTL')}</th>
                      <th className="px-2.5 py-2 font-medium">{tr('Value')}</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {data.records.map((record, index) => (
                      <tr
                        key={`${record.name}-${record.type}-${index}`}
                        className="border-t border-line"
                      >
                        <td className="px-2.5 py-2 align-top break-all">{record.name}</td>
                        <td className="px-2.5 py-2 align-top">{record.type}</td>
                        <td className="px-2.5 py-2 align-top">{record.ttl ?? '—'}</td>
                        <td className="px-2.5 py-2 align-top break-all">{record.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyNote>
                {data.status === 'NOERROR'
                  ? `No ${data.type} records were returned for ${data.name}.`
                  : `The resolver answered ${data.status} for ${data.name}.`}
              </EmptyNote>
            )}

            {data.authority.length > 0 ? (
              <div>
                <p className="mb-1.5 text-[0.7rem] uppercase tracking-wider text-muted">
                  {tr('Authority section')}
                </p>
                <ul className="space-y-1 font-mono text-[0.72rem] text-fg-soft">
                  {data.authority.slice(0, 6).map((record, index) => (
                    <li key={`${record.name}-${index}`} className="break-all">
                      {record.type} · {record.value}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
        {!loading && !error && !data ? (
          <EmptyNote>{tr('Enter a domain and pick a record type.')}</EmptyNote>
        ) : null}
      </Panel>
    </div>
  );
}
