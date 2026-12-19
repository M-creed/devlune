import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote, InfoNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { buildCron, cronExamples, describeCron, validateCron } from '../../lib/cron';
import { useTr } from '../../i18n';

const FIELD_LABELS: { key: string; label: string; hint: string }[] = [
  { key: 'minute', label: 'Minute', hint: '0-59' },
  { key: 'hour', label: 'Hour', hint: '0-23' },
  { key: 'dom', label: 'Day of month', hint: '1-31' },
  { key: 'month', label: 'Month', hint: '1-12' },
  { key: 'dow', label: 'Day of week', hint: '0-7, Sunday is 0' },
];

export default function CronGenerator() {
  const tr = useTr();
  const [fields, setFields] = useState<[string, string, string, string, string]>([
    '0',
    '9',
    '*',
    '*',
    '1-5',
  ]);
  const [existing, setExisting] = useState('');

  const expression = buildCron(fields);
  const validation = validateCron(expression);
  const description = describeCron(expression);
  const existingValidation = existing.trim() ? validateCron(existing.trim()) : null;

  const setField = (index: number, value: string) => {
    setFields((current) => {
      const next = [...current] as [string, string, string, string, string];
      next[index] = value;
      return next;
    });
  };

  const presets = useMemo(() => cronExamples.slice(0, 6), []);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader title={tr('Build an expression')} />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {FIELD_LABELS.map((field, index) => (
            <div key={field.key}>
              <label className="label" htmlFor={`cron-${field.key}`}>
                {field.label}
              </label>
              <input
                id={`cron-${field.key}`}
                className="input font-mono text-xs"
                value={fields[index]}
                onChange={(event) => setField(index, event.target.value)}
                spellCheck={false}
              />
              <p className="mt-1 text-[0.68rem] text-muted">{field.hint}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-lg border border-line bg-code px-3 py-2">
          <div className="flex items-center justify-between gap-2">
            <code className="font-mono text-sm text-fg">{expression}</code>
            <CopyButton value={expression} compact label={tr('Copy expression')} />
          </div>
          <p className="mt-1 text-[0.8rem] text-muted">{description}</p>
        </div>
        {!validation.valid ? <ErrorNote>{validation.error}</ErrorNote> : null}
        {validation.valid && validation.note ? <InfoNote>{validation.note}</InfoNote> : null}

        <div className="mt-4">
          <p className="mb-1.5 text-[0.7rem] uppercase tracking-wider text-muted">
            {tr('Common presets')}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset) => (
              <button
                key={preset.expression}
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  const parts = preset.expression.split(' ');
                  setFields([
                    parts[0] ?? '*',
                    parts[1] ?? '*',
                    parts[2] ?? '*',
                    parts[3] ?? '*',
                    parts[4] ?? '*',
                  ]);
                }}
              >
                <code className="font-mono text-[0.7rem]">{preset.expression}</code>
              </button>
            ))}
          </div>
        </div>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Check an existing expression')} />
        <label className="label" htmlFor="cron-existing">
          {tr('Cron expression')}
        </label>
        <input
          id="cron-existing"
          className="input font-mono text-xs"
          value={existing}
          onChange={(event) => setExisting(event.target.value)}
          placeholder="*/15 9-17 * * 1-5"
          spellCheck={false}
        />
        {existingValidation ? (
          existingValidation.valid ? (
            <div className="mt-3 rounded-lg border border-line bg-surface-2 px-3 py-2">
              <p className="text-xs font-medium text-ok">{tr('Valid five-field expression')}</p>
              <p className="mt-1 text-sm text-fg-soft">{describeCron(existing.trim())}</p>
            </div>
          ) : (
            <ErrorNote>{existingValidation.error}</ErrorNote>
          )
        ) : null}

        <div className="mt-6">
          <p className="mb-1.5 text-[0.7rem] uppercase tracking-wider text-muted">
            {tr('Examples')}
          </p>
          <ul className="space-y-1">
            {cronExamples.map((example) => (
              <li
                key={example.expression}
                className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5"
              >
                <code className="font-mono text-[0.72rem] text-fg">{example.expression}</code>
                <span className="text-right text-[0.72rem] text-muted">{example.meaning}</span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </div>
  );
}
