import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote, Stat } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { decodeJwt } from '../../lib/jwt';
import { useTr } from '../../i18n';

const SAMPLE =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRldkx1bmUiLCJpYXQiOjE3NjYxNjkwMDAsImV4cCI6MTc2NjE3MjYwMH0.7m8V9wq3J0x1z5f2k4p8s6t9u0v3w5x7y9z1a3b5c7d';

export default function JwtDecoder() {
  const tr = useTr();
  const [token, setToken] = useState('');
  const result = useMemo(() => (token.trim() ? decodeJwt(token) : null), [token]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Token')}
          actions={
            <>
              <button type="button" className="btn btn-sm" onClick={() => setToken(SAMPLE)}>
                {tr('Load example')}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setToken('')}
                disabled={!token}
              >
                {tr('Clear')}
              </button>
            </>
          }
        />
        <label className="sr-only" htmlFor="jwt-input">
          {tr('JWT')}
        </label>
        <textarea
          id="jwt-input"
          className="textarea scrollbar-thin h-40 w-full"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          placeholder={tr('Paste a JSON Web Token (header.payload.signature)')}
          spellCheck={false}
          aria-invalid={result?.ok === false}
        />
        {result?.ok === false ? <ErrorNote>{result.error}</ErrorNote> : null}
        <div className="mt-4 rounded-lg border border-warn/40 bg-warn-soft px-3 py-2">
          <p className="text-xs font-semibold text-warn">{tr('Decoding is not verification')}</p>
          <p className="mt-1 text-[0.78rem] leading-relaxed text-warn/90">
            {tr(
              'This page only decodes the Base64URL parts. It does not check the signature, so a token that decodes cleanly can still be forged or tampered with. Never trust a token because it looks valid here.',
            )}
          </p>
        </div>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Decoded')} />
        {!result ? (
          <p className="text-sm text-muted">{tr('Paste a token to see its header and payload.')}</p>
        ) : result.ok ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Stat label={tr('Algorithm')} value={result.value.algorithm} />
              <Stat
                label={tr('Status')}
                value={
                  result.value.expired === undefined
                    ? 'No exp claim'
                    : result.value.expired
                      ? 'Expired'
                      : 'Not expired'
                }
              />
            </div>
            {result.value.expiresAt ? (
              <p className="text-[0.8rem] text-muted">
                {tr('Expires')} {result.value.expiresAt.toUTCString()}
                {result.value.secondsUntilExpiry !== undefined
                  ? ` (${result.value.secondsUntilExpiry > 0 ? 'in' : ''} ${Math.abs(result.value.secondsUntilExpiry)} seconds${result.value.secondsUntilExpiry > 0 ? '' : ' ago'})`
                  : ''}
              </p>
            ) : null}
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[0.7rem] uppercase tracking-wider text-muted">
                  {tr('Header')}
                </span>
                <CopyButton
                  value={JSON.stringify(result.value.header, null, 2)}
                  compact
                  label={tr('Copy header')}
                />
              </div>
              <pre className="tool-output max-h-40">
                {JSON.stringify(result.value.header, null, 2)}
              </pre>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[0.7rem] uppercase tracking-wider text-muted">
                  {tr('Payload')}
                </span>
                <CopyButton
                  value={JSON.stringify(result.value.payload, null, 2)}
                  compact
                  label={tr('Copy payload')}
                />
              </div>
              <pre className="tool-output max-h-64">
                {JSON.stringify(result.value.payload, null, 2)}
              </pre>
            </div>
            <p className="hint break-all">
              {tr('Signature (not verified):')} {result.value.signature.slice(0, 32)}
              {result.value.signature.length > 32 ? '...' : ''}
            </p>
          </div>
        ) : null}
      </Panel>
    </div>
  );
}
