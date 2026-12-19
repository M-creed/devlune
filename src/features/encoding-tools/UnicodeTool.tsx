import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, ErrorNote, InfoNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import { countCodePoints, escapesToText, textToCodePoints, textToEscapes } from '../../lib/unicode';
import { useTr } from '../../i18n';

type Mode = 'codePoints' | 'escapes' | 'fromEscapes';

export default function UnicodeTool() {
  const tr = useTr();
  const [mode, setMode] = useState<Mode>('codePoints');
  const [input, setInput] = useState('');

  const result = useMemo(() => {
    if (!input) return { ok: true as const, value: '' };
    if (mode === 'codePoints') return { ok: true as const, value: textToCodePoints(input, '\n') };
    if (mode === 'escapes') return { ok: true as const, value: textToEscapes(input) };
    return escapesToText(input);
  }, [input, mode]);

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
            label={tr('Conversion')}
            value={mode}
            onChange={setMode}
            options={[
              { value: 'codePoints', label: 'Text to code points' },
              { value: 'escapes', label: 'Text to escapes' },
              { value: 'fromEscapes', label: 'Escapes to text' },
            ]}
          />
        </div>
        <label className="sr-only" htmlFor="unicode-input">
          {tr('Input')}
        </label>
        <textarea
          id="unicode-input"
          className="textarea scrollbar-thin h-56 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            mode === 'fromEscapes'
              ? '\\u0048\\u0065\\u006C\\u006C\\u006F'
              : 'Hello \u{1F600} \u0627\u0644\u0633\u0644\u0627\u0645'
          }
          spellCheck={false}
          aria-invalid={!result.ok}
        />
        {!result.ok ? <ErrorNote>{result.error}</ErrorNote> : null}
        {mode !== 'fromEscapes' && input ? (
          <p className="hint mt-2">
            {countCodePoints(input)} {tr('code points')}
          </p>
        ) : null}
        <InfoNote>
          {tr(
            'Code points are shown as U+XXXX. Characters above U+FFFF, such as emoji, need a surrogate pair in JavaScript, which the escape output shows as two \\u sequences.',
          )}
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
      </Panel>
    </div>
  );
}
