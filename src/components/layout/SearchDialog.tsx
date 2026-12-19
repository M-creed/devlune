import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useI18n } from '../../i18n';
import { ToolSearch } from '../common/ToolSearch';

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.search.dialogTitle}
        className="w-full max-w-xl rounded-2xl border border-line bg-surface p-3 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            {t.search.dialogTitle}
          </span>
          <button
            type="button"
            className="btn btn-icon btn-ghost btn-sm"
            onClick={onClose}
            aria-label={t.search.close}
          >
            <X size={15} />
          </button>
        </div>
        <ToolSearch autoFocus onNavigate={onClose} />
        <p className="hint mt-2 px-1">{t.search.hint}</p>
      </div>
    </div>
  );
}
