import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { resolveTheme, THEME_STORAGE_KEY, toggleTheme, type ThemePreference } from './theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = signal<ThemePreference>(this.read());

  constructor() {
    effect(() => {
      const theme = this.theme();
      const root = this.document.documentElement;
      root.classList.remove('dark', 'light');
      root.classList.add(theme);
      root.style.colorScheme = theme;
      this.meta.updateTag({
        name: 'theme-color',
        content: theme === 'dark' ? '#090d16' : '#f4f7fb',
      });
      if (!this.isBrowser) return;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Private browsing can reject storage. The selected theme still applies.
      }
    });
  }

  toggle(): void {
    this.theme.update(toggleTheme);
  }

  private read(): ThemePreference {
    if (!this.isBrowser) return 'dark';
    try {
      return resolveTheme(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'dark';
    }
  }
}
