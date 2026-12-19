import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, ErrorNote, InfoNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import { Toggle } from '../../components/common/Toggle';
import { decodeHtmlEntities, encodeHtmlEntities, entityCount } from '../../lib/html-entities';

type Mode = 'encode' | 'decode';

export default function HtmlEntityTool() {
  const [mode, setMode] = useState<Mode>('encode');
  const [encodeQuotes, setEncodeQuotes] = useState(true);
  const [input, setInput] = useState('');

  const decoded = useMemo(
    () => (mode === 'decode' && input ? decodeHtmlEntities(input) : null),
    [mode, input],
  );
  const output = useMemo(() => {
    if (!input) return '';
    return mode === 'encode' ? encodeHtmlEntities(input, encodeQuotes) : (decoded?.value ?? '');
  }, [input, mode, encodeQuotes, decoded]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title="Input"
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
        <div className="mb-3">
          <Segmented
            label="Direction"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'encode', label: 'Encode' },
              { value: 'decode', label: 'Decode' },
            ]}
          />
        </div>
        <label className="sr-only" htmlFor="entity-input">
          Input
        </label>
        <textarea
          id="entity-input"
          className="textarea scrollbar-thin h-56 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            mode === 'encode'
              ? '<div class="card">Tom & Jerry</div>'
              : '&lt;div&gt;Tom &amp; Jerry&lt;/div&gt;'
          }
          spellCheck={false}
        />
        {mode === 'encode' ? (
          <div className="mt-3">
            <Toggle
              id="encode-quotes"
              checked={encodeQuotes}
              onChange={setEncodeQuotes}
              label="Escape quotes"
              description='Turns double quotes into " and apostrophes into &#39;. Useful inside HTML attributes.'
            />
          </div>
        ) : (
          <InfoNote>
            {entityCount()} named entities plus decimal and hexadecimal numeric entities are
            supported. Unknown entities are left exactly as they are and listed below.
          </InfoNote>
        )}
      </Panel>

      <Panel>
        <PanelHeader title="Output" actions={<CopyButton value={output} label="Copy" />} />
        <Output value={output} empty="The converted value appears here." label="Output" />
        {decoded && decoded.unknown.length > 0 ? (
          <ErrorNote>
            {decoded.unknown.length} entity or entities were not recognised and were left unchanged:{' '}
            {decoded.unknown.slice(0, 6).join(', ')}
            {decoded.unknown.length > 6 ? '...' : ''}
          </ErrorNote>
        ) : null}
      </Panel>
    </div>
  );
}
