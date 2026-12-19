import { useState } from 'react';
import { Panel, PanelHeader, Output } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { hashAll, hashAlgorithms } from '../../lib/hash';
import type { HashAlgorithm } from '../../lib/hash';
import { useTr } from '../../i18n';

export default function HashGenerator() {
  const tr = useTr();
  const [input, setInput] = useState('');
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>('SHA-256');
  const [digests, setDigests] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    setError(null);
    try {
      if (algorithm === 'SHA-256') {
        const all = await hashAll(input);
        setDigests(all);
      } else {
        const all = await hashAll(input);
        setDigests({ [algorithm]: all[algorithm] });
      }
    } catch {
      setError('The browser could not compute this hash.');
      setDigests({});
    } finally {
      setBusy(false);
    }
  };

  const output = Object.entries(digests)
    .map(([name, digest]) => `${name}\n${digest}`)
    .join('\n\n');

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Text to hash')}
          actions={
            <button type="button" className="btn btn-sm btn-primary" onClick={run} disabled={busy}>
              {busy ? 'Hashing...' : 'Hash'}
            </button>
          }
        />
        <label className="sr-only" htmlFor="hash-input">
          {tr('Text to hash')}
        </label>
        <textarea
          id="hash-input"
          className="textarea scrollbar-thin h-48 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={tr('Paste the text to hash')}
          spellCheck={false}
        />
        <div className="mt-3 flex items-center gap-2">
          <label className="text-xs text-muted" htmlFor="hash-algorithm">
            {tr('Algorithm')}
          </label>
          <select
            id="hash-algorithm"
            className="select h-8 w-40 text-xs"
            value={algorithm}
            onChange={(event) => setAlgorithm(event.target.value as HashAlgorithm)}
          >
            {hashAlgorithms.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <span className="hint ml-auto">{tr('SHA-256 computes all three digests')}</span>
        </div>
        {error ? (
          <p className="mt-2 text-xs text-danger" role="alert">
            {error}
          </p>
        ) : null}
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Digests')}
          actions={<CopyButton value={output} label={tr('Copy')} disabled={!output} />}
        />
        {output ? (
          <div className="space-y-2">
            {Object.entries(digests).map(([name, digest]) => (
              <div key={name} className="rounded-lg border border-line bg-code px-2.5 py-2">
                <div className="flex items-center justify-between">
                  <span className="text-[0.7rem] uppercase tracking-wider text-muted">{name}</span>
                  <CopyButton value={digest} compact label={`Copy ${name}`} />
                </div>
                <code className="mt-1 block break-all text-[0.78rem] text-fg">{digest}</code>
              </div>
            ))}
          </div>
        ) : (
          <Output value="" empty={tr('Digests appear here after you press Hash.')} />
        )}
        <p className="hint mt-3">
          {tr(
            'Hashing is one-way: it cannot be reversed. It is not encryption, and a bare hash is not a safe way to store passwords; use bcrypt, scrypt or Argon2 for that.',
          )}
        </p>
      </Panel>
    </div>
  );
}
