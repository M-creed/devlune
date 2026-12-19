import { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { languageMeta, languageOptions, useI18n } from '../../i18n';

const itemClass =
  'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-start text-[0.82rem] text-fg-soft hover:bg-surface-2 focus:bg-surface-2 focus:outline-none';

/**
 * The language switcher in the header: a button showing the current language,
 * and a menu of the three published languages. English is the default; the
 * choice is remembered in the browser and sets the page direction.
 */
export function LanguageMenu() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const items = menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]');
    items?.[0]?.focus();
  }, [open]);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const items = [
      ...(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []),
    ];
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
      return;
    }
    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (items.length === 0) return;
      const next =
        event.key === 'ArrowDown'
          ? (index + 1) % items.length
          : (index - 1 + items.length) % items.length;
      items[next]?.focus();
    }
  };

  const current = languageMeta(lang);

  return (
    <div className="relative" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="language-menu"
        aria-haspopup="menu"
        aria-label={`${t.a11y.changeLanguage}: ${current.name}`}
        title={t.a11y.changeLanguage}
        className="btn btn-ghost h-9 items-center gap-1.5 px-2 text-[0.78rem] text-muted hover:text-fg"
      >
        <Globe size={15} aria-hidden="true" />
        <span className="font-mono text-[0.72rem] tracking-wide">{current.short}</span>
      </button>

      {open ? (
        <div
          id="language-menu"
          ref={menuRef}
          role="menu"
          aria-label={t.a11y.languageMenu}
          onKeyDown={onMenuKeyDown}
          className="absolute end-0 z-50 mt-1.5 w-48 rounded-xl border border-line bg-surface p-1.5 shadow-lg"
        >
          {languageOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              role="menuitemradio"
              aria-checked={option.id === lang}
              lang={option.htmlLang}
              dir={option.dir}
              onClick={() => {
                setLang(option.id);
                close(true);
              }}
              className={itemClass}
            >
              <span className="flex-1">{option.name}</span>
              <span className="font-mono text-[0.65rem] text-muted">{option.short}</span>
              {option.id === lang ? <Check size={14} className="text-brand" /> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** The same choice, as a row of buttons inside the mobile menu. */
export function LanguageMenuMobile() {
  const { lang, setLang, t } = useI18n();
  return (
    <div>
      <p className="mb-2 px-2 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
        {t.a11y.languageMenu}
      </p>
      <div className="flex flex-wrap gap-1.5 px-2">
        {languageOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            lang={option.htmlLang}
            dir={option.dir}
            aria-pressed={option.id === lang}
            onClick={() => setLang(option.id)}
            className={`rounded-full border px-3 py-1.5 text-[0.78rem] transition-colors ${
              option.id === lang
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-line bg-surface text-muted hover:text-fg'
            }`}
          >
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
}
