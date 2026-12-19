import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote, Stat } from '../../components/tools/Panel';
import { summarizeJson, validateJson, formatBytes, jsonType } from '../../lib/json';

export default function JsonValidator() {
  const [input, setInput] = useState('');

  const result = useMemo(() => (input.trim() ? validateJson(input) : null), [input]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title="JSON to validate"
          actions={
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setInput('')}
              disabled={!input}
            >
              Clear
            </button>
          }
        />
        <label className="sr-only" htmlFor="validator-input">
          JSON input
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
          Validation happens as you type. Nothing is sent anywhere: the check runs in this page.
        </p>
      </Panel>

      <Panel>
        <PanelHeader title="Result" />
        {!result ? (
          <p className="text-sm text-muted">Paste a JSON document to see whether it parses.</p>
        ) : result.ok ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-ok">
              <CheckCircle2 size={16} /> Valid JSON
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Stat label="Root type" value={jsonType(result.value)} />
              <Stat label="Size" value={formatBytes(new TextEncoder().encode(input).length)} />
              <Stat label="Depth" value={String(summarizeJson(result.value, input.length).depth)} />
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
              <XCircle size={16} /> Invalid JSON
            </p>
            <ErrorNote>{result.error.message}</ErrorNote>
            {result.error.line !== undefined ? (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Stat label="Line" value={String(result.error.line)} />
                <Stat label="Column" value={String(result.error.column)} />
              </div>
            ) : null}
            <p className="hint mt-3">
              Common causes: a trailing comma, single quotes instead of double quotes, an unquoted
              key, or a comment. JSON does not allow any of them.
            </p>
          </div>
        )}
      </Panel>
    </div>
  );
}
