import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Panel, PanelHeader, Output } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Toggle } from '../../components/common/Toggle';
import {
  DEFAULT_PASSWORD_OPTIONS,
  generatePassword,
  passwordEntropyBits,
  poolFor,
} from '../../lib/password';
import type { PasswordOptions } from '../../lib/password';
import { useTr } from '../../i18n';

export default function PasswordGenerator() {
  const tr = useTr();
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_PASSWORD_OPTIONS);
  const [count, setCount] = useState(3);
  const [passwords, setPasswords] = useState<string[]>(() => {
    try {
      return Array.from({ length: 3 }, () => generatePassword(DEFAULT_PASSWORD_OPTIONS));
    } catch {
      return [];
    }
  });
  const [error, setError] = useState<string | null>(null);

  const pool = poolFor(options);
  const entropy = passwordEntropyBits(options.length, pool.length);
  const anySet = pool.length > 0;

  const generate = () => {
    try {
      setPasswords(
        Array.from({ length: Math.max(1, Math.min(count, 50)) }, () => generatePassword(options)),
      );
      setError(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not generate a password.');
      setPasswords([]);
    }
  };

  const update = (patch: Partial<PasswordOptions>) => {
    setOptions((current) => ({ ...current, ...patch }));
  };

  const strength = useMemo(() => {
    if (entropy >= 90) return { label: 'Very strong', tone: 'text-ok' };
    if (entropy >= 65) return { label: 'Strong', tone: 'text-ok' };
    if (entropy >= 45) return { label: 'Fair', tone: 'text-warn' };
    return { label: 'Weak', tone: 'text-danger' };
  }, [entropy]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Options')}
          actions={
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={generate}
              disabled={!anySet}
            >
              <RefreshCw size={13} /> {tr('Generate')}
            </button>
          }
        />
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <label className="label mb-0" htmlFor="password-length">
                {tr('Length')}
              </label>
              <span className="font-mono text-sm text-fg">{options.length}</span>
            </div>
            <input
              id="password-length"
              type="range"
              min={4}
              max={128}
              value={options.length}
              onChange={(event) => update({ length: Number(event.target.value) })}
              className="mt-2 w-full accent-[var(--brand)]"
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <Toggle
              id="opt-upper"
              checked={options.uppercase}
              onChange={(value) => update({ uppercase: value })}
              label={tr('Uppercase')}
              description="A-Z"
            />
            <Toggle
              id="opt-lower"
              checked={options.lowercase}
              onChange={(value) => update({ lowercase: value })}
              label={tr('Lowercase')}
              description="a-z"
            />
            <Toggle
              id="opt-numbers"
              checked={options.numbers}
              onChange={(value) => update({ numbers: value })}
              label={tr('Numbers')}
              description="0-9"
            />
            <Toggle
              id="opt-symbols"
              checked={options.symbols}
              onChange={(value) => update({ symbols: value })}
              label={tr('Symbols')}
              description="!@#$%^&*"
            />
          </div>

          <Toggle
            id="opt-ambiguous"
            checked={options.excludeAmbiguous}
            onChange={(value) => update({ excludeAmbiguous: value })}
            label={tr('Exclude ambiguous characters')}
            description="Removes O, 0, o, l, 1, I, | and similar characters that are easy to misread."
          />

          <div>
            <label className="label" htmlFor="password-count">
              {tr('How many')}
            </label>
            <input
              id="password-count"
              type="number"
              min={1}
              max={50}
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
              className="input w-24"
            />
          </div>

          <div className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs text-muted">
            {tr('Estimated entropy:')}{' '}
            <span className="font-mono text-fg">
              {entropy} {tr('bits')}
            </span>{' '}
            ({pool.length} {tr('possible characters)')}{' '}
            <span className={strength.tone}>({strength.label})</span>
          </div>
          {error ? (
            <p className="text-xs text-danger" role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Generated passwords')}
          actions={
            <CopyButton
              value={passwords.join('\n')}
              label={tr('Copy all')}
              disabled={passwords.length === 0}
            />
          }
        />
        {passwords.length === 0 ? (
          <Output value="" empty={tr('Choose your options and press Generate.')} />
        ) : (
          <ul className="space-y-1.5">
            {passwords.map((password) => (
              <li
                key={password}
                className="flex items-center gap-2 rounded-lg border border-line bg-code px-2.5 py-2"
              >
                <code className="flex-1 break-all text-[0.82rem] text-fg">{password}</code>
                <CopyButton value={password} compact label={tr('Copy password')} />
              </li>
            ))}
          </ul>
        )}
        <p className="hint mt-3">
          {tr(
            'Generated with crypto.getRandomValues and never stored, logged or sent anywhere. Save it in a password manager before closing this page.',
          )}
        </p>
      </Panel>
    </div>
  );
}
