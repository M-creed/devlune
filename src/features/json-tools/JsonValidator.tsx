import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote, Stat } from '../../components/tools/Panel';
import { summarizeJson, validateJson, formatBytes, jsonType } from '../../lib/json';
import { useTr } from '../../i18n';

export default function JsonValidator() {
  const tr = useTr();
  const [input, setInput] = useState('');

  const result = useMemo(() => (input.trim() ? validateJson(input) : null), [input]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('JSON to validate')}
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
        <label className="sr-only" htmlFor="validator-input">
          {tr('JSON input')}
        </label>
        <textarea
          id="validator-input"
          className="textarea scrollbar-thin h-80 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder='{"valid": true}'
          spellCheck={false}
          aria-invalid={result?.ok === false}
        />
        <p className="hint mt-2">
          {tr(
            'Validation happens as you type. Nothing is sent anywhere: the check runs in this page.',
          )}
        </p>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Result')} />
        {!result ? (
          <p className="text-sm text-muted">
            {tr('Paste a JSON document to see whether it parses.')}
          </p>
        ) : result.ok ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-ok">
              <CheckCircle2 size={16} /> {tr('Valid JSON')}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Stat label={tr('Root type')} value={jsonType(result.value)} />
              <Stat
                label={tr('Size')}
                value={formatBytes(new TextEncoder().encode(input).length)}
              />
              <Stat
                label={tr('Depth')}
                value={String(summarizeJson(result.value, input.length).depth)}
              />
              <Stat
                label={Array.isArray(result.value) ? 'Items' : 'Keys'}
                value={String(
                  Array.isArray(result.value)
                    ? result.value.length
                    : result.value && typeof result.value === 'object'
                      ? Object.keys(result.value).length
                      : 0,
                )}
              />
            </div>
          </div>
        ) : (
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-danger">
              <XCircle size={16} /> {tr('Invalid JSON')}
            </p>
            <ErrorNote>{result.error.message}</ErrorNote>
            {result.error.line !== undefined ? (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Stat label={tr('Line')} value={String(result.error.line)} />
                <Stat label={tr('Column')} value={String(result.error.column)} />
              </div>
            ) : null}
            <p className="hint mt-3">
              {tr(
                'Common causes: a trailing comma, single quotes instead of double quotes, an unquoted key, or a comment. JSON does not allow any of them.',
              )}
            </p>
          </div>
        )}
      </Panel>
    </div>
  );
}
