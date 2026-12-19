import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Panel, PanelHeader, Output } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import { Toggle } from '../../components/common/Toggle';
import { generateLorem } from '../../lib/lorem';
import type { LoremUnit } from '../../lib/lorem';

export default function LoremIpsumGenerator() {
  const [unit, setUnit] = useState<LoremUnit>('paragraphs');
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [output, setOutput] = useState(() => generateLorem('paragraphs', 3, true));

  return (
    <div className="grid gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <Panel>
        <PanelHeader title="Options" />
        <div className="space-y-4">
          <div>
            <span className="label">Unit</span>
            <Segmented
              label="Unit"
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
              How many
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
              label="Start with Lorem ipsum"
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
            <RefreshCw size={14} /> Generate
          </button>
        </div>
      </Panel>

      <Panel>
        <PanelHeader title="Output" actions={<CopyButton value={output} label="Copy" />} />
        <Output value={output} empty="Press Generate." label="Generated text" />
        <p className="hint mt-2">
          {output.length} characters. Placeholder text only: replace it before publishing.
        </p>
      </Panel>
    </div>
  );
}
