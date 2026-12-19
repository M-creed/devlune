import { useEffect, useMemo, useRef, useState } from 'react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { highlight, runRegex } from '../../lib/regex';
import type { RegexResult } from '../../lib/regex';
import { useTr } from '../../i18n';

const FLAGS: { flag: string; label: string; description: string }[] = [
  { flag: 'g', label: 'g', description: 'Global: find every match' },
  { flag: 'i', label: 'i', description: 'Case insensitive' },
  { flag: 'm', label: 'm', description: 'Multiline: ^ and $ match each line' },
  { flag: 's', label: 's', description: 'Dot matches newlines' },
  { flag: 'u', label: 'u', description: 'Unicode mode' },
  { flag: 'y', label: 'y', description: 'Sticky: match at lastIndex only' },
];

const EXAMPLES = [
  {
    label: 'Email',
    pattern: '[\\w.+-]+@[\\w-]+\\.[\\w.]+',
    flags: 'gi',
    text: 'Contact dev@devlune.com or support@example.org for help.',
  },
  {
    label: 'Date',
    pattern: '\\b(\\d{4})-(\\d{2})-(\\d{2})\\b',
    flags: 'g',
    text: 'Released 2026-12-19, updated 2027-01-05.',
  },
  {
    label: 'Hex colour',
    pattern: '#(?:[0-9a-fA-F]{3}){1,2}\\b',
    flags: 'g',
    text: 'Brand colours: #4f46e5, #fff and #10b981.',
  },
];

export default function RegexTester() {
  const tr = useTr();
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('');
  const [result, setResult] = useState<RegexResult | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const run = () => {
    setTimedOut(false);
    setResult(null);
    if (typeof Worker === 'undefined') {
      // Fallback: run in the main thread. The size limits in runRegex still apply.
      setResult(runRegex(pattern, flags, text));
      return;
    }
    workerRef.current?.terminate();
    const worker = new Worker(new URL('./regex.worker.ts', import.meta.url), { type: 'module' });
    workerRef.current = worker;
    const timer = window.setTimeout(() => {
      worker.terminate();
      workerRef.current = null;
      setTimedOut(true);
    }, 2000);
    worker.onmessage = (event: MessageEvent<RegexResult>) => {
      window.clearTimeout(timer);
      setResult(event.data);
      worker.terminate();
      workerRef.current = null;
    };
    worker.onerror = () => {
      window.clearTimeout(timer);
      setResult({ ok: false, error: 'The pattern could not be run.' });
      worker.terminate();
      workerRef.current = null;
    };
    worker.postMessage({ pattern, flags, text });
  };

  const segments = useMemo(() => {
    if (!result?.ok || !text) return [];
    return highlight(text, result.matches);
  }, [result, text]);

  return (
    <div className="space-y-4">
      <Panel>
        <PanelHeader
          title={tr('Pattern')}
          actions={
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={run}
              disabled={!pattern}
            >
              {tr('Test')}
            </button>
          }
        />
        <div className="flex items-center gap-1">
          <span className="font-mono text-sm text-muted">/</span>
          <input
            className="input flex-1 font-mono text-xs"
            value={pattern}
            onChange={(event) => setPattern(event.target.value)}
            placeholder="\\b(\\w+)@(\\w+\\.\\w+)\\b"
            spellCheck={false}
            aria-label={tr('Regular expression pattern')}
          />
          <span className="font-mono text-sm text-muted">/{flags}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {FLAGS.map((item) => (
            <button
              key={item.flag}
              type="button"
              title={item.description}
              aria-pressed={flags.includes(item.flag)}
              onClick={() =>
                setFlags((current) =>
                  current.includes(item.flag)
                    ? current.replace(item.flag, '')
                    : `${current}${item.flag}`,
                )
              }
              className={`rounded-md border px-2 py-1 font-mono text-xs ${
                flags.includes(item.flag)
                  ? 'border-brand bg-brand-soft text-brand'
                  : 'border-line bg-surface text-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {EXAMPLES.map((example) => (
            <button
              key={example.label}
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setPattern(example.pattern);
                setFlags(example.flags);
                setText(example.text);
                setResult(null);
              }}
            >
              {example.label} {tr('example')}
            </button>
          ))}
        </div>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <PanelHeader
            title={tr('Test text')}
            actions={
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setText('')}
                disabled={!text}
              >
                {tr('Clear')}
              </button>
            }
          />
          <label className="sr-only" htmlFor="regex-text">
            {tr('Test text')}
          </label>
          <textarea
            id="regex-text"
            className="textarea scrollbar-thin h-56 w-full"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={tr('Paste the text to test the pattern against')}
            spellCheck={false}
          />
          <p className="hint mt-2">
            {text.length.toLocaleString()} {tr('/ 100,000 characters')}
          </p>
        </Panel>

        <Panel>
          <PanelHeader
            title={tr('Result')}
            actions={
              result?.ok ? (
                <span className="badge">
                  {result.matches.length} {result.matches.length === 1 ? 'match' : 'matches'}
                  {result.truncated ? '+' : ''}
                </span>
              ) : null
            }
          />
          {timedOut ? (
            <ErrorNote>
              {tr(
                'The pattern took longer than 2 seconds and was stopped. That usually means catastrophic backtracking; simplify nested quantifiers such as (a+)+.',
              )}
            </ErrorNote>
          ) : !result ? (
            <p className="text-sm text-muted">{tr('Enter a pattern and press Test.')}</p>
          ) : result.ok === false ? (
            <ErrorNote>{result.error}</ErrorNote>
          ) : (
            <>
              <div
                className="tool-output scrollbar-thin max-h-56"
                aria-label={tr('Highlighted matches')}
              >
                {segments.length === 0 ? (
                  <span className="text-muted">{tr('No matches.')}</span>
                ) : (
                  segments.map((segment, index) =>
                    segment.match ? (
                      <mark key={index} className="rounded bg-brand-soft px-0.5 text-brand">
                        {segment.text}
                      </mark>
                    ) : (
                      <span key={index}>{segment.text}</span>
                    ),
                  )
                )}
              </div>
              {result.warning ? <ErrorNote>{result.warning}</ErrorNote> : null}
              <div className="mt-3">
                <p className="mb-1 text-[0.7rem] uppercase tracking-wider text-muted">
                  {tr('Matches (')}
                  {result.durationMs} {tr('ms)')}
                </p>
                <ul className="scrollbar-thin max-h-40 space-y-1 overflow-auto">
                  {result.matches.map((match, index) => (
                    <li
                      key={index}
                      className="rounded border border-line bg-code px-2 py-1 text-xs"
                    >
                      <span className="text-muted">
                        #{index + 1} {tr('at')} {match.index}:{' '}
                      </span>
                      <span className="font-mono text-fg">{match.value || '(empty)'}</span>
                      {match.groups.length > 0 ? (
                        <span className="block text-[0.7rem] text-muted">
                          {tr('Groups:')}{' '}
                          {match.groups.map((group) => group ?? 'undefined').join(' | ')}
                        </span>
                      ) : null}
                      {Object.keys(match.named).length > 0 ? (
                        <span className="block text-[0.7rem] text-muted">
                          {tr('Named:')}{' '}
                          {Object.entries(match.named)
                            .map(([key, value]) => `${key}=${value ?? 'undefined'}`)
                            .join(', ')}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </Panel>
      </div>
    </div>
  );
}
