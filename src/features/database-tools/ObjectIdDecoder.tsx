import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote, Stat } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { decodeObjectId } from '../../lib/objectid';
import { useTr } from '../../i18n';

export default function ObjectIdDecoder() {
  const tr = useTr();
  const [input, setInput] = useState('');
  const result = useMemo(() => (input.trim() ? decodeObjectId(input) : null), [input]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('ObjectId')}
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
        <label className="label" htmlFor="objectid-input">
          {tr('24-character hex id')}
        </label>
        <input
          id="objectid-input"
          className="input font-mono text-xs"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="507f1f77bcf86cd799439011"
          spellCheck={false}
          aria-invalid={result?.ok === false}
        />
        {result?.ok === false ? <ErrorNote>{result.error}</ErrorNote> : null}
        <div className="mt-5 space-y-2 text-[0.82rem] text-muted">
          <p className="font-semibold text-fg-soft">{tr('Structure of an ObjectId')}</p>
          <p>
            <span className="font-mono text-fg">{tr('4 bytes')}</span>{' '}
            {tr('- seconds since the Unix epoch.')}
          </p>
          <p>
            <span className="font-mono text-fg">{tr('5 bytes')}</span>{' '}
            {tr('- a random value per process.')}
          </p>
          <p>
            <span className="font-mono text-fg">{tr('3 bytes')}</span>{' '}
            {tr('- an incrementing counter, starting at a random value.')}
          </p>
        </div>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Decoded')} />
        {result?.ok ? (
          <div className="space-y-2">
            <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
              <p className="text-[0.68rem] uppercase tracking-wider text-muted">
                {tr('Timestamp (UTC)')}
              </p>
              <p className="mt-0.5 font-mono text-sm text-fg">
                {result.value.timestamp.toISOString()}
              </p>
            </div>
            <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
              <p className="text-[0.68rem] uppercase tracking-wider text-muted">
                {tr('Local time')}
              </p>
              <p className="mt-0.5 text-sm text-fg">
                {result.value.timestamp.toLocaleString(undefined, {
                  dateStyle: 'full',
                  timeStyle: 'medium',
                })}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Stat label={tr('Unix seconds')} value={String(result.value.timestampSeconds)} />
              <Stat label={tr('Counter')} value={String(result.value.counter)} />
              <Stat label={tr('Random value')} value={result.value.randomValue} />
              <Stat label={tr('Hex')} value={result.value.hex} />
            </div>
            <div className="flex justify-end">
              <CopyButton
                value={result.value.timestamp.toISOString()}
                label={tr('Copy ISO date')}
              />
            </div>
            <p className="hint">
              {tr(
                'The timestamp is accurate to the second and records when the id was generated. That is usually when the document was inserted, but not guaranteed: an id can be generated earlier and written later, or provided by the client.',
              )}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted">
            {tr('Paste an ObjectId to decode its timestamp and parts.')}
          </p>
        )}
      </Panel>
    </div>
  );
}
