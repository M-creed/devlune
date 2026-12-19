import { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, X } from 'lucide-react';
import { Panel, PanelHeader } from '../../components/tools/Panel';
import { assessPassword } from '../../lib/password-strength';
import { useTr } from '../../i18n';

const COLORS = ['bg-danger', 'bg-danger', 'bg-warn', 'bg-ok', 'bg-ok'];

export default function PasswordStrength() {
  const tr = useTr();
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const report = useMemo(() => assessPassword(password), [password]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader title={tr('Password')} />
        <label className="label" htmlFor="strength-input">
          {tr('Type a password')}
        </label>
        <div className="relative">
          <input
            id="strength-input"
            type={visible ? 'text' : 'password'}
            className="input pr-10 font-mono"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={tr('Type the password to test')}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-fg"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        <div className="mt-4 flex gap-1" aria-hidden="true">
          {[0, 1, 2, 3].map((index) => (
            <span
              key={index}
              className={`h-1.5 flex-1 rounded-full ${
                password && report.score > index ? COLORS[report.score] : 'bg-surface-3'
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-sm">
          <span className="font-medium">{password ? report.label : 'Nothing entered'}</span>
          {password ? (
            <span className="text-muted">
              {' '}
              {tr('- about')} {report.entropyBits} {tr('bits of entropy (estimate)')}
            </span>
          ) : null}
        </p>
        <p className="hint mt-3">
          {tr(
            'The check runs in this page. The password is never stored, logged or sent anywhere.',
          )}
        </p>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Checks')} />
        <ul className="space-y-1.5">
          {report.checks.map((check) => (
            <li key={check.id} className="flex items-center gap-2 text-[0.83rem]">
              {check.passed ? (
                <Check size={14} className="text-ok" />
              ) : (
                <X size={14} className="text-muted" />
              )}
              <span className={check.passed ? 'text-fg-soft' : 'text-muted'}>{check.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-lg border border-line bg-surface-2 px-3 py-2">
          <p className="text-[0.7rem] uppercase tracking-wider text-muted">{tr('Suggestions')}</p>
          <ul className="mt-1 space-y-1 text-[0.8rem] text-muted">
            {report.suggestions.map((suggestion) => (
              <li key={suggestion}>{suggestion}</li>
            ))}
          </ul>
        </div>
        <p className="hint mt-3">
          {tr(
            'This is a heuristic, not a guarantee. A password that scores well here can still be weak if it is reused or has appeared in a breach.',
          )}
        </p>
      </Panel>
    </div>
  );
}
