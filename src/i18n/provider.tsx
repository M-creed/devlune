import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { STORAGE_KEYS, readString, writeString } from '../lib/storage';
import { I18nContext } from './context';
import type { I18nValue } from './context';
import { ar } from './ar';
import { en } from './en';
import type { Dictionary } from './en';
import { defaultLang, dirOf, isLang, languageMeta } from './languages';
import type { Lang } from './languages';
import { localizedCategory, localizedTool } from './tools';
import { changelogStrings, guideStrings, legalStrings, toolStrings } from './ui-strings';
import { zh } from './zh';

const dictionaries: Record<Lang, Dictionary> = { en, ar, zh };

function initialLang(): Lang {
  const stored = readString(STORAGE_KEYS.language);
  return isLang(stored) ? stored : defaultLang;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = languageMeta(lang).htmlLang;
    html.dir = dirOf(lang);
    html.dataset.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    writeString(STORAGE_KEYS.language, next);
  }, []);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEYS.language) return;
      setLangState(isLang(event.newValue) ? event.newValue : defaultLang);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
      dir: dirOf(lang),
      toolName: (tool) => localizedTool(lang, tool.slug, { name: tool.name, description: '' }).name,
      toolDescription: (tool) =>
        localizedTool(lang, tool.slug, { name: '', description: tool.description }).description,
      categoryName: (category) =>
        localizedCategory(lang, category.id, { name: category.name, description: '' }).name,
      categoryDescription: (category) =>
        localizedCategory(lang, category.id, {
          name: '',
          description: category.description,
        }).description,
      tr: (english) => {
        if (lang === 'en') return english;
        return (
          toolStrings[lang]?.[english] ??
          legalStrings[lang]?.[english] ??
          changelogStrings[lang]?.[english] ??
          guideStrings[lang]?.[english] ??
          english
        );
      },
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
