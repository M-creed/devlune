import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, InfoNote, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Toggle } from '../../components/common/Toggle';
import {
  checkDomain,
  defaultNginxOptions,
  generateNginxConfig,
  nginxWarnings,
} from '../../lib/nginx';
import type { NginxOptions, NginxScenario } from '../../lib/nginx';

export default function NginxHelper() {
  const [options, setOptions] = useState<NginxOptions>(defaultNginxOptions);

  const check = useMemo(() => checkDomain(options.domain), [options.domain]);
  const config = useMemo(() => generateNginxConfig(options), [options]);
  const warnings = useMemo(() => nginxWarnings(options), [options]);

  const update = (patch: Partial<NginxOptions>) =>
    setOptions((current) => ({ ...current, ...patch }));

  return (
    <div className="grid gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <Panel>
        <PanelHeader title="Configuration" />
        <div className="space-y-3">
          <div>
            <label className="label" htmlFor="nginx-scenario">
              Scenario
            </label>
            <select
              id="nginx-scenario"
              className="select"
              value={options.scenario}
              onChange={(event) => update({ scenario: event.target.value as NginxScenario })}
            >
              <option value="static">Static site (HTTP)</option>
              <option value="proxy">Reverse proxy (HTTP)</option>
              <option value="https">HTTPS with redirect (static)</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="nginx-domain">
              Domain
            </label>
            <input
              id="nginx-domain"
              className="input"
              value={options.domain}
              onChange={(event) => update({ domain: event.target.value })}
              placeholder="example.com"
              spellCheck={false}
              aria-invalid={!check.ok}
              aria-describedby="nginx-domain-help"
            />
            {!check.ok ? <ErrorNote>{check.message}</ErrorNote> : null}
            <p id="nginx-domain-help" className="hint mt-1.5">
              The host name only, without https:// or a path.
            </p>
          </div>
          {options.scenario === 'proxy' ? (
            <div className="grid grid-cols-[minmax(0,1fr)_6rem] gap-2">
              <div>
                <label className="label" htmlFor="nginx-upstream">
                  Upstream address
                </label>
                <input
                  id="nginx-upstream"
                  className="input"
                  value={options.upstream}
                  onChange={(event) => update({ upstream: event.target.value })}
                  placeholder="127.0.0.1"
                  spellCheck={false}
                />
              </div>
              <div>
                <label className="label" htmlFor="nginx-port">
                  Port
                </label>
                <input
                  id="nginx-port"
                  className="input"
                  value={options.upstreamPort}
                  onChange={(event) => update({ upstreamPort: event.target.value })}
                  placeholder="3000"
                  inputMode="numeric"
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="label" htmlFor="nginx-root">
                Document root
              </label>
              <input
                id="nginx-root"
                className="input font-mono text-xs"
                value={options.root}
                onChange={(event) => update({ root: event.target.value })}
                placeholder="/var/www/example.com"
                spellCheck={false}
              />
            </div>
          )}
          <div>
            <label className="label" htmlFor="nginx-body">
              Max upload size
            </label>
            <input
              id="nginx-body"
              className="input w-24"
              value={options.clientMaxBody}
              onChange={(event) => update({ clientMaxBody: event.target.value })}
              placeholder="10m"
            />
          </div>
          <Toggle
            id="nginx-www"
            checked={options.redirectWww}
            onChange={(value) => update({ redirectWww: value })}
            label="Redirect www to the bare domain"
          />
          <Toggle
            id="nginx-headers"
            checked={options.addSecurityHeaders}
            onChange={(value) => update({ addSecurityHeaders: value })}
            label="Add security headers"
            description="nosniff, referrer policy and frame options."
          />
        </div>
      </Panel>

      <Panel>
        <PanelHeader
          title="Generated server block"
          actions={<CopyButton value={check.ok ? config : ''} label="Copy" disabled={!check.ok} />}
        />
        {check.ok ? (
          <>
            <Output value={config} label="Nginx configuration" />
            <InfoNote>
              This is a starting template, not a tested configuration. Certificates, upstream health
              and file ownership depend on your server, so run{' '}
              <code className="font-mono">nginx -t</code> before reloading.
            </InfoNote>
            <ul className="mt-3 space-y-1 text-[0.8rem] text-muted">
              {warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          </>
        ) : (
          <div className="rounded-lg border border-dashed border-line px-3 py-6 text-center text-xs leading-relaxed text-muted">
            Fix the domain on the left and the configuration appears here. Nothing is generated from
            a name that cannot work.
          </div>
        )}
      </Panel>
    </div>
  );
}
