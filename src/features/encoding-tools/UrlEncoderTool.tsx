import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, ErrorNote, InfoNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import {
  decodeFullUrl,
  decodeUrlComponent,
  encodeFullUrl,
  encodeUrlComponent,
} from '../../lib/url';
import { useTr } from '../../i18n';

type Mode = 'encode' | 'decode';
type Variant = 'component' | 'full';

export default function UrlEncoderTool() {
  const tr = useTr();
  const [mode, setMode] = useState<Mode>('encode');
  const [variant, setVariant] = useState<Variant>('component');
  const [input, setInput] = useState('');

  const result = useMemo(() => {
    if (!input) return { ok: true as const, value: '' };
    if (mode === 'encode') {
      return variant === 'component' ? encodeUrlComponent(input) : encodeFullUrl(input);
    }
    return variant === 'component' ? decodeUrlComponent(input) : decodeFullUrl(input);
  }, [input, mode, variant]);

  const output = result.ok ? result.value : '';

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
        <div className="mb-3 flex flex-wrap gap-2">
          <Segmented
            label={tr('Direction')}
            value={mode}
            onChange={setMode}
            options={[
              { value: 'encode', label: 'Encode' },
              { value: 'decode', label: 'Decode' },
            ]}
          />
          <Segmented
            label={tr('Scope')}
            value={variant}
            onChange={setVariant}
            options={[
              { value: 'component', label: 'Component' },
              { value: 'full', label: 'Full URL' },
            ]}
          />
        </div>
        <label className="sr-only" htmlFor="url-input">
          {tr('Input')}
        </label>
        <textarea
          id="url-input"
          className="textarea scrollbar-thin h-56 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            mode === 'encode' ? 'search terms & symbols' : 'search%20terms%20%26%20symbols'
          }
          spellCheck={false}
          aria-invalid={!result.ok}
        />
        {!result.ok ? <ErrorNote>{result.error}</ErrorNote> : null}
        <InfoNote>
          {variant === 'component'
            ? 'Component mode uses encodeURIComponent. Use it for a single query value or path segment: it escapes reserved characters such as & = ? and /.'
            : 'Full URL mode uses encodeURI. It keeps the URL structure (: / ? & = #) readable and only escapes characters that are not allowed in a URL.'}
        </InfoNote>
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
        {output ? (
          <p className="hint mt-2">
            {output.length} {tr('characters')}
          </p>
        ) : null}
      </Panel>
    </div>
  );
}
