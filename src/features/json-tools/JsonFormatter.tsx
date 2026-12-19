import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { formatJson, formatBytes } from '../../lib/json';

const SAMPLE = '{"name":"DevLune","tags":["json","developer"],"open":true,"version":1}';

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [indent, setIndent] = useState<'2' | '4' | '8' | 'tab'>('2');
  const [sortKeys, setSortKeys] = useState(false);

  const result = useMemo(() => {
    if (!input.trim()) return null;
    return formatJson(input, indent === 'tab' ? '\t' : Number(indent), sortKeys);
  }, [input, indent, sortKeys]);

  const output = result?.ok ? result.value : '';

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title="Input"
          actions={
            <>
              <button type="button" className="btn btn-sm" onClick={() => setInput(SAMPLE)}>
                Load example
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setInput('')}
                disabled={!input}
              >
                Clear
              </button>
            </>
          }
        />
        <label className="sr-only" htmlFor="json-input">
          JSON input
        </label>
        <textarea
          id="json-input"
          className="textarea scrollbar-thin h-72 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder='Paste JSON here, for example {"hello":"world"}'
          spellCheck={false}
          aria-invalid={result?.ok === false}
        />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-muted">
            Indent
            <select
              className="select h-8 w-24 text-xs"
              value={indent}
              onChange={(event) => setIndent(event.target.value as typeof indent)}
            >
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
              <option value="8">8 spaces</option>
              <option value="tab">Tab</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-xs text-muted">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(event) => setSortKeys(event.target.checked)}
              className="accent-[var(--brand)]"
            />
            Sort keys alphabetically
          </label>
          {output ? (
            <span className="ml-auto text-xs text-muted">
              {formatBytes(new TextEncoder().encode(output).length)}
            </span>
          ) : null}
        </div>
        {result?.ok === false ? <ErrorNote>{result.error.message}</ErrorNote> : null}
      </Panel>

      <Panel>
        <PanelHeader title="Formatted JSON" actions={<CopyButton value={output} label="Copy" />} />
        <Output
          value={output}
          empty="Formatted JSON appears here as you type."
          label="Formatted output"
        />
      </Panel>
    </div>
  );
}
