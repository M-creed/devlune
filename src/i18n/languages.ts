/** The languages the site is published in. English is the primary one. */
export type Lang = 'en' | 'ar' | 'zh';

export interface LanguageMeta {
  id: Lang;
  /** Name in the language itself, the way a language menu shows it. */
  name: string;
  /** Two-letter code shown in the header button. */
  short: string;
  dir: 'ltr' | 'rtl';
  /** Value for the html lang attribute. */
  htmlLang: string;
}

const english: LanguageMeta = {
  id: 'en',
  name: 'English',
  short: 'EN',
  dir: 'ltr',
  htmlLang: 'en',
};

export const LANGS: LanguageMeta[] = [
  english,
  { id: 'ar', name: 'العربية', short: 'AR', dir: 'rtl', htmlLang: 'ar' },
  { id: 'zh', name: '简体中文', short: 'ZH', dir: 'ltr', htmlLang: 'zh-Hans' },
];

export const defaultLang: Lang = 'en';

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'ar' || value === 'zh';
}

export function languageMeta(lang: Lang): LanguageMeta {
  return LANGS.find((item) => item.id === lang) ?? english;
}

export function dirOf(lang: Lang): 'ltr' | 'rtl' {
  return languageMeta(lang).dir;
}
