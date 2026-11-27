import { resolveTheme, toggleTheme } from './theme';

describe('theme preference', () => {
  it('falls back to dark unless light is stored', () => {
    expect(resolveTheme(null)).toBe('dark');
    expect(resolveTheme('')).toBe('dark');
    expect(resolveTheme('system')).toBe('dark');
    expect(resolveTheme('dark')).toBe('dark');
    expect(resolveTheme('light')).toBe('light');
  });

  it('toggles between dark and light', () => {
    expect(toggleTheme('dark')).toBe('light');
    expect(toggleTheme('light')).toBe('dark');
  });
});
