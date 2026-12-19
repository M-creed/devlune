import { useState } from 'react';
import { Search } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { EmptyNote, LoadingNote, MetaLine, Rows, ServerNote, useApiCall } from './network-ui';
import { useTr } from '../../i18n';

interface ChainEntry {
  subject: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  selfSigned: boolean;
}

interface CertificateResult {
  host: string;
  port: number;
  address: string;
  subject: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  daysRemaining: number;
  expired: boolean;
  serialNumber: string;
  fingerprintSha256: string;
  subjectAltName: string;
  chainTrusted: boolean;
  chainError: string | null;
  hostnameMatches: boolean;
  hostnameError: string | null;
  chain: ChainEntry[];
  protocol: string | null;
}

function formatDate(value: string): string {
  if (!value) return 'unknown';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
}

export default function SslCertificateChecker() {
  const tr = useTr();
  const [host, setHost] = useState('');
  const { loading, data, meta, error, run } = useApiCall<CertificateResult>();

  const submit = () => {
    void run('/api/ssl-certificate', { host: host.trim() });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Host')}
          actions={
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={submit}
              disabled={loading || !host.trim()}
            >
              <Search size={14} />
              {loading ? 'Checking...' : 'Check'}
            </button>
          }
        />
        <label className="sr-only" htmlFor="ssl-check-host">
          {tr('Host name')}
        </label>
        <input
          id="ssl-check-host"
          className="input h-9 w-full font-mono text-sm"
          value={host}
          onChange={(event) => setHost(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && host.trim() && !loading) submit();
          }}
          placeholder="example.com"
          spellCheck={false}
          autoComplete="off"
        />
        <p className="hint mt-2">{tr('The host name only. Port 443 is always used.')}</p>
        <ServerNote>
          {tr(
            'Our server opens a real TLS connection to the host and reads the certificate it presents. The host name is the only thing sent, and private or internal addresses are refused.',
          )}
        </ServerNote>
        <MetaLine meta={meta} />
      </Panel>

      <Panel>
        <PanelHeader title={tr('Certificate')} />
        {loading ? <LoadingNote label={tr('Completing the TLS handshake...')} /> : null}
        {!loading && error ? <ErrorNote>{error}</ErrorNote> : null}
        {!loading && !error && data ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`badge ${data.expired ? 'badge-danger' : 'badge-ok'}`}>
                {data.expired ? 'expired' : `${data.daysRemaining} days left`}
              </span>
              <span className={`badge ${data.chainTrusted ? 'badge-ok' : 'badge-warn'}`}>
                {tr('chain')} {data.chainTrusted ? 'trusted' : 'not verified'}
              </span>
              <span className={`badge ${data.hostnameMatches ? 'badge-ok' : 'badge-danger'}`}>
                {tr('hostname')} {data.hostnameMatches ? 'matches' : 'mismatch'}
              </span>
            </div>

            <Rows
              rows={[
                ['Host', `${data.host}:${data.port}`],
                ['Address', data.address],
                ['Subject', data.subject],
                ['Issuer', data.issuer],
                ['Valid from', formatDate(data.validFrom)],
                ['Valid to', formatDate(data.validTo)],
                ['Serial', data.serialNumber],
                ['SHA-256', data.fingerprintSha256],
                ['Subject alt names', data.subjectAltName || 'not provided'],
                ['Protocol', data.protocol ?? 'unknown'],
              ]}
            />

            {!data.chainTrusted ? (
              <p className="hint">
                {tr("The chain could not be verified against the server's trust store")}
                {data.chainError ? ` (${data.chainError})` : ''}
                {tr(
                  '. That can mean a self-signed certificate, a missing intermediate, or an expired root. The details above are still what the server presented.',
                )}
              </p>
            ) : null}
            {!data.hostnameMatches && data.hostnameError ? (
              <p className="hint">
                {tr('Hostname check failed:')} {data.hostnameError}
              </p>
            ) : null}

            <div>
              <p className="mb-1.5 text-[0.7rem] uppercase tracking-wider text-muted">
                {tr('Chain (')}
                {data.chain.length})
              </p>
              <ol className="space-y-1.5">
                {data.chain.map((entry, index) => (
                  <li
                    key={`${entry.subject}-${index}`}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-[0.72rem]"
                  >
                    <p className="font-mono break-all text-fg">{entry.subject}</p>
                    <p className="mt-0.5 break-all text-muted">
                      {tr('issued by')} {entry.issuer}
                    </p>
                    <p className="mt-0.5 text-muted">
                      {formatDate(entry.validFrom)} → {formatDate(entry.validTo)}
                      {entry.selfSigned ? ' · self-signed' : ''}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : null}
        {!loading && !error && !data ? (
          <EmptyNote>{tr('Enter a host name to read its certificate.')}</EmptyNote>
        ) : null}
      </Panel>
    </div>
  );
}
