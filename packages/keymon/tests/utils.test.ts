import { afterEach, describe, expect, it, vi } from 'vitest';
import { detectPlatform, normalizeKey } from '../src/utils';

describe('normalizeKey', () => {
  it('should uppercase single letters', () => {
    expect(normalizeKey('a')).toBe('A');
    expect(normalizeKey('z')).toBe('Z');
  });

  it('should preserve already-uppercase letters', () => {
    expect(normalizeKey('A')).toBe('A');
  });

  it('should preserve single-character punctuation', () => {
    expect(normalizeKey('/')).toBe('/');
    expect(normalizeKey('-')).toBe('-');
  });

  it('should normalize function keys', () => {
    expect(normalizeKey('f1')).toBe('F1');
    expect(normalizeKey('F12')).toBe('F12');
  });

  it('should resolve key aliases', () => {
    expect(normalizeKey('esc')).toBe('Escape');
    expect(normalizeKey('return')).toBe('Enter');
    expect(normalizeKey('space')).toBe('Space');
    expect(normalizeKey('del')).toBe('Delete');
    expect(normalizeKey('up')).toBe('ArrowUp');
    expect(normalizeKey('pageup')).toBe('PageUp');
  });

  it('should trim whitespace', () => {
    expect(normalizeKey(' a ')).toBe('A');
  });
});

describe('detectPlatform', () => {
  const originalNavigator = globalThis.navigator;

  afterEach(() => {
    vi.stubGlobal('navigator', originalNavigator);
  });

  it('returns linux as default when navigator is undefined (SSR)', () => {
    vi.stubGlobal('navigator', undefined);
    expect(detectPlatform()).toBe('linux');
  });

  it('returns mac when userAgent contains mac', () => {
    vi.stubGlobal('navigator', {
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    });
    expect(detectPlatform()).toBe('mac');
  });

  it('returns windows when userAgent contains win', () => {
    vi.stubGlobal('navigator', {
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    });
    expect(detectPlatform()).toBe('windows');
  });

  it('returns linux when userAgent has no platform hints', () => {
    vi.stubGlobal('navigator', {
      userAgent: 'Mozilla/5.0 (X11; Linux x86_64)',
    });
    expect(detectPlatform()).toBe('linux');
  });
});
