import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Panel, PanelHeader, Output } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import { Toggle } from '../../components/common/Toggle';
import { generateLorem } from '../../lib/lorem';
import type { LoremUnit } from '../../lib/lorem';
import { useTr } from '../../i18n';

export default function LoremIpsumGenerator() {
  const tr = useTr();
  const [unit, setUnit] = useState<LoremUnit>('paragraphs');
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [output, setOutput] = useState(() => generateLorem('paragraphs', 3, true));

  return (
    <div className="grid gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <Panel>
        <PanelHeader title={tr('Options')} />
        <div className="space-y-4">
          <div>
            <span className="label">{tr('Unit')}</span>
            <Segmented
              label={tr('Unit')}
              value={unit}
              onChange={setUnit}
              options={[
                { value: 'paragraphs', label: 'Paragraphs' },
                { value: 'sentences', label: 'Sentences' },
                { value: 'words', label: 'Words' },
              ]}
            />
          </div>
          <div>
            <label className="label" htmlFor="lorem-count">
              {tr('How many')}
            </label>
            <input
              id="lorem-count"
              type="number"
              min={1}
              max={unit === 'words' ? 2000 : unit === 'sentences' ? 200 : 100}
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
              className="input w-24"
            />
          </div>
          {unit === 'paragraphs' ? (
            <Toggle
              id="lorem-start"
              checked={startWithLorem}
              onChange={setStartWithLorem}
              label={tr('Start with Lorem ipsum')}
              description="Opens with the traditional line."
            />
          ) : null}
          <button
            type="button"
            className="btn btn-primary w-full"
            onClick={() =>
              setOutput(generateLorem(unit, Math.max(1, Math.min(count, 2000)), startWithLorem))
            }
          >
            <RefreshCw size={14} /> {tr('Generate')}
          </button>
        </div>
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Output')}
          actions={<CopyButton value={output} label={tr('Copy')} />}
        />
        <Output value={output} empty={tr('Press Generate.')} label={tr('Generated text')} />
        <p className="hint mt-2">
          {output.length} {tr('characters. Placeholder text only: replace it before publishing.')}
        </p>
      </Panel>
    </div>
  );
}
