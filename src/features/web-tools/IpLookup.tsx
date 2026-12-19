import { useState } from 'react';
import { Search } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { EmptyNote, LoadingNote, MetaLine, Rows, ServerNote, useApiCall } from './network-ui';
import { useTr } from '../../i18n';

interface IpReport {
  ip: string;
  version: string;
  country: string | null;
  countryCode: string | null;
  region: string | null;
  city: string | null;
  asn: string | null;
  organization: string | null;
  isp: string | null;
  timezone: string | null;
  latitude: number | null;
  longitude: number | null;
  approximate: boolean;
}

function place(report: IpReport): string {
  return [report.city, report.region, report.country].filter(Boolean).join(', ');
}

export default function IpLookup() {
  const tr = useTr();
  const [input, setInput] = useState('');
  const { loading, data, meta, error, run } = useApiCall<IpReport>();

  const submit = () => {
    void run('/api/ip-lookup', { ip: input.trim() });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('IP address')}
          actions={
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={submit}
              disabled={loading || !input.trim()}
            >
              <Search size={14} />
              {loading ? 'Looking up...' : 'Look up'}
            </button>
          }
        />
        <label className="sr-only" htmlFor="ip-lookup-input">
          {tr('IPv4 or IPv6 address')}
        </label>
        <input
          id="ip-lookup-input"
          className="input h-9 w-full font-mono text-sm"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && input.trim() && !loading) submit();
          }}
          placeholder="1.1.1.1 or 2606:4700:4700::1111"
          spellCheck={false}
          autoComplete="off"
        />
        <p className="hint mt-2">
          {tr('IPv4 and IPv6 are both accepted. The address is validated before anything is sent.')}
        </p>
        <ServerNote>
          {tr(
            'The address you enter is sent to a public IP information service (ipwho.is, with ip-api.com as a fallback) and nothing else is. The service is named under the result so you know where the answer came from.',
          )}
        </ServerNote>
        <MetaLine meta={meta} />
      </Panel>

      <Panel>
        <PanelHeader title={tr('Network information')} />
        {loading ? <LoadingNote label={tr('Asking the IP information service...')} /> : null}
        {!loading && error ? <ErrorNote>{error}</ErrorNote> : null}
        {!loading && !error && data ? (
          <div className="space-y-3">
            <Rows
              rows={[
                ['Address', data.ip],
                ['Version', data.version],
                [
                  'Country',
                  data.country
                    ? `${data.country}${data.countryCode ? ` (${data.countryCode})` : ''}`
                    : 'not provided',
                ],
                ['Region', data.region ?? 'not provided'],
                ['City', data.city ?? 'not provided'],
                ['Place', place(data) || 'not provided'],
                ['ASN', data.asn ?? 'not provided'],
                ['Organisation', data.organization ?? 'not provided'],
                ['ISP', data.isp ?? 'not provided'],
                ['Timezone', data.timezone ?? 'not provided'],
                [
                  'Coordinates',
                  data.latitude !== null && data.longitude !== null
                    ? `${data.latitude.toFixed(3)}, ${data.longitude.toFixed(3)}`
                    : 'not provided',
                ],
              ]}
            />
            <p className="hint">
              {tr(
                'Geolocation is approximate. It usually points at a city or an ISP, never at a street address, and it is often wrong for mobile networks and VPNs.',
              )}
            </p>
          </div>
        ) : null}
        {!loading && !error && !data ? (
          <EmptyNote>
            {tr('Enter an IPv4 or IPv6 address to see its public network information.')}
          </EmptyNote>
        ) : null}
      </Panel>
    </div>
  );
}
