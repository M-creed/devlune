import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { STORAGE_KEYS, readStringArray, removeKey, writeStringArray } from '../lib/storage';

const MAX_RECENT = 8;

interface PreferencesValue {
  favorites: string[];
  recent: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  recordVisit: (slug: string) => void;
  clearPreferences: () => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStringArray(STORAGE_KEYS.favorites),
  );
  const [recent, setRecent] = useState<string[]>(() => readStringArray(STORAGE_KEYS.recent));

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((current) => {
      const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];
      writeStringArray(STORAGE_KEYS.favorites, next);
      return next;
    });
  }, []);

  const recordVisit = useCallback((slug: string) => {
    setRecent((current) => {
      const next = [slug, ...current.filter((item) => item !== slug)].slice(0, MAX_RECENT);
      writeStringArray(STORAGE_KEYS.recent, next);
      return next;
    });
  }, []);

  const clearPreferences = useCallback(() => {
    setFavorites([]);
    setRecent([]);
    removeKey(STORAGE_KEYS.favorites);
    removeKey(STORAGE_KEYS.recent);
  }, []);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.favorites)
        setFavorites(readStringArray(STORAGE_KEYS.favorites));
      if (event.key === STORAGE_KEYS.recent) setRecent(readStringArray(STORAGE_KEYS.recent));
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const value = useMemo(
    () => ({ favorites, recent, isFavorite, toggleFavorite, recordVisit, clearPreferences }),
    [favorites, recent, isFavorite, toggleFavorite, recordVisit, clearPreferences],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesValue {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider');
  return context;
}
