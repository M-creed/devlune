import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, ErrorNote, InfoNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import { Toggle } from '../../components/common/Toggle';
import { decodeHtmlEntities, encodeHtmlEntities, entityCount } from '../../lib/html-entities';
import { useTr } from '../../i18n';

type Mode = 'encode' | 'decode';

export default function HtmlEntityTool() {
  const tr = useTr();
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
        <div className="mb-3">
          <Segmented
            label={tr('Direction')}
            value={mode}
            onChange={setMode}
            options={[
              { value: 'encode', label: 'Encode' },
              { value: 'decode', label: 'Decode' },
            ]}
          />
        </div>
        <label className="sr-only" htmlFor="entity-input">
          {tr('Input')}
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
              label={tr('Escape quotes')}
              description='Turns double quotes into " and apostrophes into &#39;. Useful inside HTML attributes.'
            />
          </div>
        ) : (
          <InfoNote>
            {entityCount()}{' '}
            {tr(
              'named entities plus decimal and hexadecimal numeric entities are supported. Unknown entities are left exactly as they are and listed below.',
            )}
          </InfoNote>
        )}
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Output')}
          actions={<CopyButton value={output} label={tr('Copy')} />}
        />
        <Output
          value={output}
          empty={tr('The converted value appears here.')}
          label={tr('Output')}
        />
        {decoded && decoded.unknown.length > 0 ? (
          <ErrorNote>
            {decoded.unknown.length}{' '}
            {tr('entity or entities were not recognised and were left unchanged:')}{' '}
            {decoded.unknown.slice(0, 6).join(', ')}
            {decoded.unknown.length > 6 ? '...' : ''}
          </ErrorNote>
        ) : null}
      </Panel>
    </div>
  );
}
