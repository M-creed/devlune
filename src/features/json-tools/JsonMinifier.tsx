import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, ErrorNote, Stat } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { formatBytes, minifyJson } from '../../lib/json';
import { useTr } from '../../i18n';

export default function JsonMinifier() {
  const tr = useTr();
  const [input, setInput] = useState('');

  const result = useMemo(() => (input.trim() ? minifyJson(input) : null), [input]);
  const output = result?.ok ? result.value : '';
  const originalSize = new TextEncoder().encode(input).length;
  const minifiedSize = output ? new TextEncoder().encode(output).length : 0;
  const saved =
    originalSize > 0 && minifiedSize > 0 ? 100 - (minifiedSize / originalSize) * 100 : 0;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Input')}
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
        <label className="sr-only" htmlFor="minify-input">
          {tr('JSON input')}
        </label>
        <textarea
          id="minify-input"
          className="textarea scrollbar-thin h-72 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={'{\n  "paste": "indented JSON here"\n}'}
          spellCheck={false}
          aria-invalid={result?.ok === false}
        />
        {result?.ok === false ? <ErrorNote>{result.error.message}</ErrorNote> : null}
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Minified')}
          actions={<CopyButton value={output} label={tr('Copy')} />}
        />
        <Output
          value={output}
          empty={tr('Minified JSON appears here.')}
          label={tr('Minified output')}
        />
        {output ? (
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Stat label={tr('Original')} value={formatBytes(originalSize)} />
            <Stat label={tr('Minified')} value={formatBytes(minifiedSize)} />
            <Stat label={tr('Saved')} value={`${saved.toFixed(1)}%`} />
          </div>
        ) : null}
      </Panel>
    </div>
  );
}
