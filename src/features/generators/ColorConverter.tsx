import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { parseColor, relativeLuminance, toHex, toHsl, toRgb } from '../../lib/color';
import { useTr } from '../../i18n';

const SWATCHES = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#111827', '#f8fafc'];

export default function ColorConverter() {
  const tr = useTr();
  const [input, setInput] = useState('#4f46e5');
  const result = useMemo(() => parseColor(input), [input]);

  const formats = result.ok
    ? [
        { label: 'HEX', value: toHex(result.value) },
        { label: 'RGB', value: toRgb(result.value) },
        { label: 'HSL', value: toHsl(result.value) },
        {
          label: 'Channels',
          value: `r ${result.value.r}, g ${result.value.g}, b ${result.value.b}, a ${result.value.a}`,
        },
      ]
    : [];

  const luminance = result.ok ? relativeLuminance(result.value) : 0;
  const contrastWithWhite = result.ok ? (1.05 / (luminance + 0.05)).toFixed(2) : '-';
  const contrastWithBlack = result.ok ? ((luminance + 0.05) / 0.05).toFixed(2) : '-';

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader title={tr('Input colour')} />
        <label className="label" htmlFor="color-input">
          {tr('Any supported format')}
        </label>
        <input
          id="color-input"
          className="input font-mono text-xs"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="#4f46e5 or rgb(79 70 229) or hsl(243 75% 59%)"
          spellCheck={false}
          aria-invalid={!result.ok}
        />
        {!result.ok ? <ErrorNote>{result.error}</ErrorNote> : null}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SWATCHES.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => setInput(swatch)}
              className="h-7 w-7 rounded-md border border-line"
              style={{ backgroundColor: swatch }}
              aria-label={`Use ${swatch}`}
              title={swatch}
            />
          ))}
        </div>
        <div
          className="mt-4 flex h-28 items-center justify-center rounded-xl border border-line text-sm font-medium"
          style={
            result.ok
              ? {
                  backgroundColor: toRgb(result.value),
                  color: luminance > 0.5 ? '#0b1020' : '#ffffff',
                }
              : { backgroundColor: 'var(--surface-2)' }
          }
        >
          {result.ok ? toHex(result.value) : 'Invalid colour'}
        </div>
      </Panel>

      <Panel>
        <PanelHeader title={tr('Conversions')} />
        {result.ok ? (
          <>
            <ul className="space-y-1.5">
              {formats.map((format) => (
                <li
                  key={format.label}
                  className="flex items-center gap-2 rounded-lg border border-line bg-code px-2.5 py-2"
                >
                  <span className="w-16 shrink-0 text-[0.7rem] uppercase tracking-wider text-muted">
                    {format.label}
                  </span>
                  <code className="flex-1 break-all text-[0.8rem] text-fg">{format.value}</code>
                  <CopyButton value={format.value} compact label={`Copy ${format.label}`} />
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted">
              <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
                {tr('Contrast with white:')}{' '}
                <span className="font-mono text-fg">{contrastWithWhite}:1</span>
              </div>
              <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
                {tr('Contrast with black:')}{' '}
                <span className="font-mono text-fg">{contrastWithBlack}:1</span>
              </div>
            </div>
            <p className="hint mt-2">
              {tr(
                'WCAG AA asks for 4.5:1 for normal text and 3:1 for large text. The ratios above use the standard relative luminance formula.',
              )}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted">{tr('Enter a valid colour to see every format.')}</p>
        )}
      </Panel>
    </div>
  );
}
