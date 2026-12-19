import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Panel, PanelHeader, Stat } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { generateUuids, inspectUuid } from '../../lib/uuid';
import { useTr } from '../../i18n';

export default function UuidGenerator() {
  const tr = useTr();
  const [count, setCount] = useState('5');
  const [values, setValues] = useState<string[]>(() => generateUuids(5));
  const [candidate, setCandidate] = useState('');

  const numericCount = Math.max(1, Math.min(Number(count) || 1, 500));
  const info = candidate.trim() ? inspectUuid(candidate) : null;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Generate UUIDs')}
          actions={
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => setValues(generateUuids(numericCount))}
            >
              <RefreshCw size={13} /> {tr('Generate')}
            </button>
          }
        />
        <label className="label" htmlFor="uuid-count">
          {tr('How many')}
        </label>
        <div className="flex items-center gap-2">
          <input
            id="uuid-count"
            type="number"
            min={1}
            max={500}
            value={count}
            onChange={(event) => setCount(event.target.value)}
            className="input w-24"
          />
          <span className="hint">{tr('1 to 500 at a time')}</span>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              {values.length} {tr('generated')}
            </span>
            <CopyButton value={values.join('\n')} label={tr('Copy all')} />
          </div>
          <ul className="scrollbar-thin max-h-72 space-y-1 overflow-auto rounded-lg border border-line bg-code p-2">
            {values.map((value) => (
              <li
                key={value}
                className="flex items-center gap-2 rounded px-1 py-1 hover:bg-surface-2"
              >
                <code className="flex-1 break-all text-[0.8rem] text-fg">{value}</code>
                <CopyButton value={value} compact label={tr('Copy UUID')} />
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Validate a UUID')} />
        <label className="label" htmlFor="uuid-candidate">
          {tr('UUID')}
        </label>
        <input
          id="uuid-candidate"
          className="input font-mono text-xs"
          value={candidate}
          onChange={(event) => setCandidate(event.target.value)}
          placeholder="f47ac10b-58cc-4372-a567-0e02b2c3d479"
          spellCheck={false}
        />
        {info ? (
          info.valid ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Stat label={tr('Status')} value="Valid" />
              <Stat label={tr('Version')} value={String(info.version)} />
              <Stat label={tr('Variant')} value={info.variant ?? '-'} />
            </div>
          ) : (
            <p className="mt-2 text-xs text-danger" role="alert">
              {info.reason}
            </p>
          )
        ) : (
          <p className="hint mt-2">
            {tr('Paste a UUID to check its structure, version and variant.')}
          </p>
        )}

        <div className="mt-6 rounded-lg border border-line bg-surface-2 p-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
            {tr('What is a version 4 UUID?')}
          </h3>
          <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">
            {tr(
              'A 128-bit identifier built from 122 random bits, with fixed bits marking the version (4) and the RFC 4122 variant. Generated here with crypto.randomUUID or crypto.getRandomValues, so the values are suitable for identifiers. They are not secret, so do not use one as a password or a bearer token.',
            )}
          </p>
        </div>
      </Panel>
    </div>
  );
}
