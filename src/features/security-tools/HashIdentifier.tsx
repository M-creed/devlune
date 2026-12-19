import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { identifyHash } from '../../lib/hash-identify';
import { useTr } from '../../i18n';

export default function HashIdentifier() {
  const tr = useTr();
  const [input, setInput] = useState('');
  const result = useMemo(() => (input.trim() ? identifyHash(input) : null), [input]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Hash')}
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
        <label className="sr-only" htmlFor="hash-identify-input">
          {tr('Hash')}
        </label>
        <textarea
          id="hash-identify-input"
          className="textarea scrollbar-thin h-32 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="5d41402abc4b2a76b9719d911017c592"
          spellCheck={false}
        />
        {result?.ok === false ? <ErrorNote>{result.error}</ErrorNote> : null}
        <p className="hint mt-2">
          {tr(
            'Paste a hash digest, a crypt-format string such as $2b$12$... or a hex value. Nothing is cracked or looked up online.',
          )}
        </p>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Possible algorithms')} />
        {!result ? (
          <p className="text-sm text-muted">
            {tr('Paste a hash to see which algorithms could produce it.')}
          </p>
        ) : result.ok ? (
          <div className="space-y-2">
            <p className="text-xs text-muted">
              {tr('Length:')} <span className="font-mono text-fg">{result.length}</span>{' '}
              {tr('characters')}
            </p>
            {result.guesses.length === 0 ? (
              <p className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-muted">
                {tr(
                  'No common algorithm matches this length. It may be a truncated digest, a custom format, or not a hash at all.',
                )}
              </p>
            ) : (
              <ul className="space-y-2">
                {result.guesses.map((guess) => (
                  <li
                    key={guess.algorithm}
                    className="rounded-lg border border-line bg-surface-2 px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm text-fg">{guess.algorithm}</span>
                      <span
                        className={`badge ${guess.confidence === 'likely' ? 'badge-brand' : ''}`}
                      >
                        {guess.confidence}
                      </span>
                    </div>
                    {guess.note ? (
                      <p className="mt-1 text-[0.78rem] text-muted">{guess.note}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
            <p className="hint">
              {tr(
                'Length narrows the field but never proves the algorithm: several algorithms produce the same output size, and a salt or pepper changes the value without changing the length.',
              )}
            </p>
          </div>
        ) : null}
      </Panel>
    </div>
  );
}
