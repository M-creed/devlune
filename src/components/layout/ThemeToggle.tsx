import { useEffect, useRef, useState } from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import type { ThemePreference } from '../../hooks/useTheme';
import { useI18n } from '../../i18n';

export function ThemeToggle() {
  const { t } = useI18n();
  const { preference, resolved, setPreference } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const options: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: t.theme.light, icon: Sun },
    { value: 'dark', label: t.theme.dark, icon: Moon },
    { value: 'system', label: t.theme.system, icon: Monitor },
  ];

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const Icon = resolved === 'dark' ? Moon : Sun;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        className="btn btn-icon btn-ghost"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.a11y.changeTheme}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon size={17} />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute end-0 top-11 z-50 w-40 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-lg"
        >
          {options.map((option) => {
            const OptionIcon = option.icon;
            return (
              <button
                key={option.value}
                role="menuitemradio"
                aria-checked={preference === option.value}
                type="button"
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-start text-sm text-fg hover:bg-surface-2"
                onClick={() => {
                  setPreference(option.value);
                  setOpen(false);
                }}
              >
                <OptionIcon size={15} className="text-muted" />
                <span className="flex-1">{option.label}</span>
                {preference === option.value ? <Check size={14} className="text-brand" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
