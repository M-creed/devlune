import type { ReactNode } from 'react';
import { useI18n } from '../../i18n';
import { Info, TriangleAlert } from 'lucide-react';

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`card p-4 sm:p-5 ${className}`}>{children}</section>;
}

export function PanelHeader({ title, actions }: { title: string; actions?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-sm font-semibold">{title}</h2>
      {actions ? <div className="flex items-center gap-1.5">{actions}</div> : null}
    </div>
  );
}

export function Output({
  value,
  empty,
  label,
  actions,
}: {
  value: string;
  empty?: string;
  label?: string;
  actions?: ReactNode;
}) {
  const { t } = useI18n();
  const resolvedLabel = label ?? t.common.output;
  const resolvedEmpty = empty ?? t.common.outputEmpty;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
          {resolvedLabel}
        </span>
        {actions}
      </div>
      {value ? (
        <pre className="tool-output scrollbar-thin" tabIndex={0} aria-label={resolvedLabel}>
          {value}
        </pre>
      ) : (
        <div className="tool-output flex items-center justify-center text-muted">
          {resolvedEmpty}
        </div>
      )}
    </div>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <p
      className="mt-2 flex items-start gap-1.5 rounded-lg border border-danger/40 bg-danger-soft px-2.5 py-2 text-xs leading-relaxed text-danger"
      role="alert"
    >
      <TriangleAlert size={14} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function InfoNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-2 text-xs leading-relaxed text-muted">
      <Info size={14} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface-2 px-3 py-2">
      <p className="text-[0.68rem] uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-0.5 font-mono text-sm text-fg">{value}</p>
    </div>
  );
}
