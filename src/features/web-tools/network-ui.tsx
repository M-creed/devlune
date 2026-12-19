/**
 * Small building blocks shared by the five server-assisted web tools: the
 * request state, the label/value table, and the notes that explain where the
 * data comes from.
 */
import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { Info } from 'lucide-react';
import { callApi } from '../../lib/api';
import type { ApiMeta } from '../../lib/api';
import { useTr } from '../../i18n';

export interface ApiCallState<T> {
  loading: boolean;
  data: T | null;
  meta: ApiMeta | null;
  error: string | null;
  run: (endpoint: string, params: Record<string, string | undefined>) => Promise<void>;
  reset: () => void;
}

export function useApiCall<T>(): ApiCallState<T> {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<T | null>(null);
  const [meta, setMeta] = useState<ApiMeta | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (endpoint: string, params: Record<string, string | undefined>) => {
    setLoading(true);
    setError(null);
    const result = await callApi<T>(endpoint, params);
    setLoading(false);
    if (result.ok) {
      setData(result.data);
      setMeta(result.meta);
    } else {
      setData(null);
      setMeta(null);
      setError(result.error.message);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setMeta(null);
    setError(null);
  }, []);

  return { loading, data, meta, error, run, reset };
}

export function ServerNote({ children }: { children: ReactNode }) {
  const tr = useTr();
  return (
    <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-2 text-xs leading-relaxed text-muted">
      <Info size={14} className="mt-0.5 shrink-0" />
      <span>
        <strong className="font-medium text-fg-soft">{tr('Runs on our server.')}</strong> {children}
      </span>
    </p>
  );
}

export function MetaLine({ meta }: { meta: ApiMeta | null }) {
  const tr = useTr();
  if (!meta) return null;
  return (
    <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-muted">
      {tr('source:')} {meta.source} · {meta.durationMs} ms ·{' '}
      {new Date(meta.fetchedAt).toLocaleTimeString()}
    </p>
  );
}

export function Rows({ rows }: { rows: Array<[string, string]> }) {
  return (
    <dl className="grid gap-1.5">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex items-start gap-2 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5"
        >
          <dt className="w-28 shrink-0 text-[0.7rem] uppercase tracking-wider text-muted">
            {label}
          </dt>
          <dd className="min-w-0 flex-1 break-all font-mono text-[0.78rem] text-fg">
            {value || '—'}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function EmptyNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-line px-3 py-6 text-center text-xs leading-relaxed text-muted">
      {children}
    </div>
  );
}

export function LoadingNote({ label }: { label: string }) {
  return (
    <div
      className="flex min-h-24 items-center justify-center gap-2 rounded-lg border border-dashed border-line px-3 py-6 text-xs text-muted"
      role="status"
      aria-live="polite"
    >
      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand" />
      {label}
    </div>
  );
}
