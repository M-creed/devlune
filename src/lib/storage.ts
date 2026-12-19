/**
 * Thin, defensive wrappers around localStorage. Storage can be unavailable
 * (private mode, disabled cookies) or contain values written by an older
 * version, so every read validates and falls back instead of throwing.
 */

export const STORAGE_KEYS = {
  theme: 'devlune.theme',
  favorites: 'devlune.favorites',
  recent: 'devlune.recent',
  language: 'devlune.language',
} as const;

export function readString(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeString(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage full or blocked: preferences simply do not persist */
  }
}

export function readStringArray(key: string): string[] {
  const raw = readString(key);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function writeStringArray(key: string, value: string[]): void {
  writeString(key, JSON.stringify(value));
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
