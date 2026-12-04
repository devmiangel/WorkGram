import { afterEach, describe, expect, it, vi } from 'vitest';
import { followSystemTheme } from './theme';

describe('followSystemTheme', () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    [true, 'dark'],
    [false, 'light'],
  ])('con preferencia oscura = %s aplica el tema %s', (matches, theme) => {
    vi.stubGlobal('matchMedia', () => ({ matches, addEventListener: vi.fn() }));
    followSystemTheme();
    expect(document.documentElement.dataset.theme).toBe(theme);
  });
});
