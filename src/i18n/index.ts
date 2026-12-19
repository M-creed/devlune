/**
 * The interface's languages: English (the primary one), Arabic and Simplified
 * Chinese. Components read copy through useI18n().t, so adding a language means
 * adding one dictionary and one entry in languages.ts.
 */
export { I18nProvider } from './provider';
export { useI18n, useTr } from './context';
export { LANGS as languageOptions, languageMeta } from './languages';
export type { I18nValue } from './context';
export type { Dictionary } from './en';
export type { Lang } from './languages';
