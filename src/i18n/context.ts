import { createContext, useContext } from 'react';
import type { CategoryMeta, ToolMeta } from '../data/tool-meta';
import type { Dictionary } from './en';
import type { Lang } from './languages';

export interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
  dir: 'ltr' | 'rtl';
  /** Display name of a tool in the current language. */
  toolName: (tool: Pick<ToolMeta, 'slug' | 'name'>) => string;
  /** One-line description of a tool in the current language. */
  toolDescription: (tool: Pick<ToolMeta, 'slug' | 'description'>) => string;
  categoryName: (category: Pick<CategoryMeta, 'id' | 'name'>) => string;
  categoryDescription: (category: Pick<CategoryMeta, 'id' | 'description'>) => string;
}

export const I18nContext = createContext<I18nValue | null>(null);

export function useI18n(): I18nValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside I18nProvider');
  return context;
}
