import { useCallback, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { EmptyNote, LoadingNote, MetaLine, Rows, ServerNote, useApiCall } from './network-ui';
import { useTr } from '../../i18n';

interface PublicIpData {
  ip: string;
  version: string;
}

export default function MyPublicIp() {
  const tr = useTr();
  const { loading, data, meta, error, run } = useApiCall<PublicIpData>();

  const lookup = useCallback(() => {
    void run('/api/public-ip', {});
  }, [run]);

  useEffect(() => {
    lookup();
  }, [lookup]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Your connection')}
          actions={
            <button type="button" className="btn btn-sm" onClick={lookup} disabled={loading}>
              <RefreshCw size={14} className={loading ? 'animate-spin' : undefined} />
              {loading ? 'Checking...' : 'Check again'}
            </button>
          }
        />
        <p className="text-xs leading-relaxed text-muted">
          {tr(
            'This page asks the DevLune endpoint what address your request came from. That is the public address the rest of the internet sees, which may be a router, a mobile network or a VPN, not your device.',
          )}
        </p>
        <ServerNote>
          {tr(
            'The only thing sent is the request itself. The address is not logged or stored: the endpoint reads it from the connection and returns it in the same response.',
          )}
        </ServerNote>
        <MetaLine meta={meta} />
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Public IP')}
          actions={<CopyButton value={data?.ip ?? ''} label={tr('Copy')} disabled={!data} />}
        />
        {loading ? (
          <LoadingNote label={tr('Reading the address your request came from...')} />
        ) : null}
        {!loading && error ? <ErrorNote>{error}</ErrorNote> : null}
        {!loading && !error && data ? (
          <div className="space-y-3">
            <p className="rounded-lg border border-line bg-code px-3 py-4 text-center font-mono text-lg break-all text-fg">
              {data.ip}
            </p>
            <Rows
              rows={[
                ['Version', data.version],
                ['Type', 'Public'],
              ]}
            />
          </div>
        ) : null}
        {!loading && !error && !data ? (
          <EmptyNote>{tr('Press "Check again" to read your public address.')}</EmptyNote>
        ) : null}
      </Panel>
    </div>
  );
}
