import { useMemo, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { Panel, PanelHeader, Output, ErrorNote, InfoNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import { decodeBase64, encodeBase64 } from '../../lib/base64';
import { useTr } from '../../i18n';

type Mode = 'encode' | 'decode';

export default function Base64Tool() {
  const tr = useTr();
  const [mode, setMode] = useState<Mode>('encode');
  const [input, setInput] = useState('');

  const result = useMemo(() => {
    if (!input) return { ok: true as const, value: '' };
    return mode === 'encode' ? encodeBase64(input) : decodeBase64(input);
  }, [input, mode]);

  const output = result.ok ? result.value : '';

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={mode === 'encode' ? 'Text to encode' : 'Base64 to decode'}
          actions={
            <>
              <Segmented
                label={tr('Direction')}
                value={mode}
                onChange={(value) => {
                  setMode(value);
                  setInput(output);
                }}
                options={[
                  { value: 'encode', label: 'Encode' },
                  { value: 'decode', label: 'Decode' },
                ]}
              />
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setInput('');
                }}
                disabled={!input}
              >
                {tr('Clear')}
              </button>
            </>
          }
        />
        <label className="sr-only" htmlFor="base64-input">
          {tr('Input')}
        </label>
        <textarea
          id="base64-input"
          className="textarea scrollbar-thin h-56 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={mode === 'encode' ? 'Hello, world' : 'SGVsbG8sIHdvcmxk'}
          spellCheck={false}
          aria-invalid={!result.ok}
        />
        {!result.ok ? <ErrorNote>{result.error}</ErrorNote> : null}
        <InfoNote>
          {tr(
            'Base64 is an encoding, not encryption: anyone can decode it. It is also a text format, so binary files are usually encoded in a different way for transport.',
          )}
        </InfoNote>
      </Panel>

      <Panel>
        <PanelHeader
          title={mode === 'encode' ? 'Base64 output' : 'Decoded text'}
          actions={
            <>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setMode(mode === 'encode' ? 'decode' : 'encode');
                  setInput(output);
                }}
                disabled={!output}
                title={tr('Use the output as the new input and reverse the direction')}
              >
                <ArrowLeftRight size={13} /> {tr('Swap')}
              </button>
              <CopyButton value={output} label={tr('Copy')} />
            </>
          }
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
