import { themeStorageKey } from '../../../config/site.config';

export type ThemePreference = 'dark' | 'light';

export const THEME_STORAGE_KEY = themeStorageKey;

export function resolveTheme(stored: string | null): ThemePreference {
  return stored === 'light' ? 'light' : 'dark';
}

export function toggleTheme(theme: ThemePreference): ThemePreference {
  return theme === 'dark' ? 'light' : 'dark';
}
