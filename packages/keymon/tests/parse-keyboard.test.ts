import { describe, expect, it } from 'vitest';
import { parseKeyboardEvent } from '../src/parse-keyboard';
import type { ParsedHotkey } from '../src/parse';

function keydown(key: string, init: KeyboardEventInit = {}): KeyboardEvent {
  return new KeyboardEvent('keydown', { key, ...init });
}

describe('parseKeyboardEvent', () => {
  it('should parse a simple key press', () => {
    expect(parseKeyboardEvent(keydown('a'))).toEqual({
      key: 'A',
      ctrl: false,
      shift: false,
      alt: false,
      meta: false,
    });
  });

  it('should preserve modifier state from the event', () => {
    expect(
      parseKeyboardEvent(keydown('s', { ctrlKey: true, shiftKey: true }))
    ).toEqual({
      key: 'S',
      ctrl: true,
      shift: true,
      alt: false,
      meta: false,
    });
  });

  it('should parse special keys', () => {
    expect(parseKeyboardEvent(keydown('Escape'))?.key).toBe('Escape');
    expect(parseKeyboardEvent(keydown('F5'))?.key).toBe('F5');
  });

  it('should return null for dead keys', () => {
    expect(parseKeyboardEvent(keydown('Dead'))).toBeNull();
  });

  it('should return null during IME composition', () => {
    expect(parseKeyboardEvent(keydown('a', { isComposing: true }))).toBeNull();
  });

  describe('shifted symbol normalization', () => {
    it('should reverse-map shifted symbols to their base key', () => {
      expect(parseKeyboardEvent(keydown('?', { shiftKey: true }))).toEqual({
        key: '/',
        shift: true,
        ctrl: false,
        alt: false,
        meta: false,
      });
    });

    it('should not reverse-map when Shift is not held', () => {
      expect(parseKeyboardEvent(keydown('?'))?.key).toBe('?');
    });

    it('should reverse-map shifted digits', () => {
      expect(parseKeyboardEvent(keydown('!', { shiftKey: true }))?.key).toBe(
        '1'
      );
    });
  });

  describe('AltGr detection', () => {
    it('should clear ctrl and alt when AltGraph is active', () => {
      const event = keydown('a', { ctrlKey: true, altKey: true });
      event.getModifierState = (modifier: string) => modifier === 'AltGraph';

      const result = parseKeyboardEvent(event);
      expect(result?.ctrl).toBe(false);
      expect(result?.alt).toBe(false);
      expect(result?.key).toBe('A');
    });

    it('should keep ctrl and alt when AltGraph is not active', () => {
      const event = keydown('a', { ctrlKey: true, altKey: true });
      event.getModifierState = () => false;

      const result = parseKeyboardEvent(event) as ParsedHotkey;
      expect(result.ctrl).toBe(true);
      expect(result.alt).toBe(true);
    });
  });
});
