import { useState } from 'react';
import { Clock } from 'lucide-react';
import { Panel, PanelHeader, Stat } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Segmented } from '../../components/common/Segmented';
import { currentTimestamp, fromDateInput, fromTimestamp } from '../../lib/timestamp';
import type { TimestampUnit } from '../../lib/timestamp';

export default function TimestampConverter() {
  const [timestamp, setTimestamp] = useState(() => currentTimestamp('seconds'));
  const [unit, setUnit] = useState<TimestampUnit>('seconds');
  const [dateInput, setDateInput] = useState('');
  const dateResult = fromTimestamp(currentTimestamp('seconds'), 'seconds');

  const result = fromTimestamp(timestamp, unit);
  const dateToTs = dateInput ? fromDateInput(dateInput) : null;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title="Unix timestamp to date"
          actions={
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setTimestamp(currentTimestamp(unit))}
            >
              <Clock size={13} /> Now
            </button>
          }
        />
        <label className="label" htmlFor="timestamp-input">
          Timestamp
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <input
            id="timestamp-input"
            className="input flex-1 font-mono text-xs"
            value={timestamp}
            onChange={(event) => setTimestamp(event.target.value)}
            placeholder="1766169000"
            inputMode="numeric"
            spellCheck={false}
            aria-invalid={!result.ok}
          />
          <Segmented
            label="Unit"
            value={unit}
            onChange={setUnit}
            options={[
              { value: 'seconds', label: 'Seconds' },
              { value: 'milliseconds', label: 'Milliseconds' },
            ]}
          />
        </div>
        {!result.ok ? (
          <p className="mt-2 text-xs text-danger" role="alert">
            {result.error}
          </p>
        ) : (
          <div className="mt-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Stat label="UTC" value={result.value.utc} />
              <Stat label="Day" value={result.value.dayOfWeek} />
            </div>
            <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
              <p className="text-[0.68rem] uppercase tracking-wider text-muted">
                Local time ({result.value.timeZone})
              </p>
              <p className="mt-0.5 text-sm text-fg">{result.value.local}</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2">
              <div className="min-w-0 flex-1">
                <p className="text-[0.68rem] uppercase tracking-wider text-muted">ISO 8601</p>
                <p className="truncate font-mono text-xs text-fg">{result.value.iso}</p>
              </div>
              <CopyButton value={result.value.iso} compact label="Copy ISO date" />
            </div>
            <p className="hint">{result.value.relative} relative to now.</p>
          </div>
        )}
      </Panel>

      <Panel>
        <PanelHeader title="Date to timestamp" />
        <label className="label" htmlFor="date-input">
          Date and time
        </label>
        <input
          id="date-input"
          type="datetime-local"
          className="input"
          value={dateInput}
          onChange={(event) => setDateInput(event.target.value)}
        />
        <p className="hint mt-1">
          Interpreted in your browser's time zone (
          {dateResult.ok ? dateResult.value.timeZone : 'local time'}).
        </p>
        {dateToTs ? (
          dateToTs.ok ? (
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2">
                <div className="flex-1">
                  <p className="text-[0.68rem] uppercase tracking-wider text-muted">Seconds</p>
                  <p className="font-mono text-sm text-fg">{dateToTs.value.timestampSeconds}</p>
                </div>
                <CopyButton
                  value={String(dateToTs.value.timestampSeconds)}
                  compact
                  label="Copy seconds"
                />
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2">
                <div className="flex-1">
                  <p className="text-[0.68rem] uppercase tracking-wider text-muted">Milliseconds</p>
                  <p className="font-mono text-sm text-fg">
                    {dateToTs.value.timestampMilliseconds}
                  </p>
                </div>
                <CopyButton
                  value={String(dateToTs.value.timestampMilliseconds)}
                  compact
                  label="Copy milliseconds"
                />
              </div>
              <p className="hint">UTC: {dateToTs.value.utc}</p>
            </div>
          ) : (
            <p className="mt-2 text-xs text-danger" role="alert">
              {dateToTs.error}
            </p>
          )
        ) : null}
      </Panel>
    </div>
  );
}
