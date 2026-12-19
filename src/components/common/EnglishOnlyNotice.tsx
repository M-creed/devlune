import { Languages } from 'lucide-react';
import { useI18n } from '../../i18n';

/**
 * Shown at the top of a page that is only published in English, so a reader in
 * another language knows why the page did not change, and which text applies.
 */
export function EnglishOnlyNotice() {
  const { lang, dir, t } = useI18n();
  if (lang === 'en') return null;
  return (
    <p
      dir={dir}
      className="mt-4 flex items-start gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2 text-[0.8rem] leading-relaxed text-muted"
    >
      <Languages size={15} className="mt-0.5 shrink-0 text-brand" />
      <span>{t.legal.englishOnly}</span>
    </p>
  );
}
