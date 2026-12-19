import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { jsonType, validateJson, formatBytes } from '../../lib/json';
import { useTr } from '../../i18n';

type JsonValue = unknown;

function countChildren(value: JsonValue): number {
  if (Array.isArray(value)) return value.length;
  if (value && typeof value === 'object') return Object.keys(value).length;
  return 0;
}

function ValuePreview({ value }: { value: JsonValue }) {
  const type = jsonType(value);
  if (type === 'string') {
    return <span className="text-ok">"{String(value)}"</span>;
  }
  if (type === 'number') return <span className="text-brand">{String(value)}</span>;
  if (type === 'boolean') return <span className="text-warn">{String(value)}</span>;
  if (type === 'null') return <span className="text-muted">null</span>;
  return null;
}

function Node({
  name,
  value,
  path,
  depth,
  expanded,
  toggle,
}: {
  name: string | null;
  value: JsonValue;
  path: string;
  depth: number;
  expanded: Set<string>;
  toggle: (path: string) => void;
}) {
  const type = jsonType(value);
  const isContainer = type === 'object' || type === 'array';
  const isOpen = expanded.has(path);
  const children = isContainer
    ? type === 'array'
      ? (value as JsonValue[]).map((item, index) => [String(index), item] as const)
      : Object.entries(value as Record<string, JsonValue>)
    : [];

  return (
    <div style={{ paddingLeft: depth === 0 ? 0 : 14 }}>
      <div className="flex items-start gap-1 py-0.5 font-mono text-[0.8rem] leading-6">
        {isContainer ? (
          <button
            type="button"
            onClick={() => toggle(path)}
            className="mt-0.5 rounded p-0.5 text-muted hover:bg-surface-2 hover:text-fg"
            aria-expanded={isOpen}
            aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${name ?? 'root'}`}
          >
            {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          </button>
        ) : (
          <span className="w-[18px]" />
        )}
        {name !== null ? <span className="text-fg-soft">{name}:</span> : null}
        {isContainer ? (
          <span className="text-muted">
            {type === 'array' ? '[' : '{'}
            {!isOpen ? ` ${countChildren(value)} ${type === 'array' ? 'items' : 'keys'} ` : ''}
            {!isOpen ? (type === 'array' ? ']' : '}') : ''}
          </span>
        ) : (
          <ValuePreview value={value} />
        )}
      </div>
      {isContainer && isOpen
        ? children.map(([childName, childValue]) => (
            <Node
              key={`${path}/${childName}`}
              name={childName}
              value={childValue}
              path={`${path}/${childName}`}
              depth={depth + 1}
              expanded={expanded}
              toggle={toggle}
            />
          ))
        : null}
      {isContainer && isOpen ? (
        <div
          className="font-mono text-[0.8rem] leading-6 text-muted"
          style={{ paddingLeft: 18 + (depth === 0 ? 0 : 0) }}
        >
          {type === 'array' ? ']' : '}'}
        </div>
      ) : null}
    </div>
  );
}

export default function JsonViewer() {
  const tr = useTr();
  const [input, setInput] = useState('');
  const [loaded, setLoaded] = useState<JsonValue | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['$']));

  const size = useMemo(() => new TextEncoder().encode(input).length, [input]);

  const load = () => {
    const result = validateJson(input);
    if (!result.ok) {
      setError(result.error.message);
      setLoaded(undefined);
      return;
    }
    setError(null);
    setLoaded(result.value);
    const next = new Set<string>(['$']);
    if (result.value && typeof result.value === 'object') {
      for (const key of Object.keys(result.value as Record<string, unknown>).slice(0, 50)) {
        next.add(`$/${key}`);
      }
    }
    setExpanded(next);
  };

  const toggle = (path: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const expandAll = () => {
    if (loaded === undefined) return;
    const next = new Set<string>();
    const walk = (value: JsonValue, path: string, depth: number) => {
      if (depth > 12) return;
      if (value && typeof value === 'object') {
        next.add(path);
        for (const [key, child] of Object.entries(value as Record<string, JsonValue>)) {
          walk(child, `${path}/${key}`, depth + 1);
        }
      }
    };
    walk(loaded, '$', 0);
    setExpanded(next);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('Input')}
          actions={
            <>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={load}
                disabled={!input.trim()}
              >
                {tr('Load tree')}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setInput('');
                  setLoaded(undefined);
                  setError(null);
                }}
                disabled={!input}
              >
                {tr('Clear')}
              </button>
            </>
          }
        />
        <label className="sr-only" htmlFor="viewer-input">
          {tr('JSON input')}
        </label>
        <textarea
          id="viewer-input"
          className="textarea scrollbar-thin h-72 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder='{"paste":"a JSON document","then":"press Load tree"}'
          spellCheck={false}
        />
        <p className="hint mt-2">
          {formatBytes(size)} {size > 2_000_000 ? '- over the 2 MB limit' : '- limit 2 MB'}
        </p>
        {error ? <ErrorNote>{error}</ErrorNote> : null}
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Tree')}
          actions={
            <>
              <button
                type="button"
                className="btn btn-sm"
                onClick={expandAll}
                disabled={loaded === undefined}
              >
                {tr('Expand all')}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setExpanded(new Set(['$']))}
                disabled={loaded === undefined}
              >
                {tr('Collapse all')}
              </button>
              <CopyButton
                value={loaded === undefined ? '' : JSON.stringify(loaded, null, 2)}
                label={tr('Copy')}
              />
            </>
          }
        />
        {loaded === undefined ? (
          <p className="text-sm text-muted">{tr('Load a document to explore it as a tree.')}</p>
        ) : (
          <div className="scrollbar-thin max-h-[32rem] overflow-auto rounded-lg border border-line bg-code p-3">
            <Node
              name={null}
              value={loaded}
              path="$"
              depth={0}
              expanded={expanded}
              toggle={toggle}
            />
          </div>
        )}
      </Panel>
    </div>
  );
}
