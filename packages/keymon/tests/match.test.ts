import { describe, expect, it } from 'vitest';
import { matches } from '../src/matcher';
import { parseHotkey } from '../src/parse';
import { parseKeyboardEvent } from '../src/parse-keyboard';
import type { ParsedHotkey } from '../src/parse';

function keydown(key: string, init: KeyboardEventInit = {}): ParsedHotkey {
  const event = new KeyboardEvent('keydown', { key, ...init });
  // happy-dom reports AltGraph as active for any Ctrl+Alt combination;
  // stub it to false to simulate a plain (non-AltGr) Ctrl+Alt press.
  event.getModifierState = () => false;
  return parseKeyboardEvent(event) as ParsedHotkey;
}

describe('matches', () => {
  describe('single key matching', () => {
    it('should match a single letter key', () => {
      expect(matches(parseHotkey('A'), keydown('a'))).toBe(true);
    });

    it('should not match different keys', () => {
      expect(matches(parseHotkey('A'), keydown('b'))).toBe(false);
    });

    it('should match special keys', () => {
      expect(matches(parseHotkey('Escape'), keydown('Escape'))).toBe(true);
      expect(matches(parseHotkey('Enter'), keydown('Enter'))).toBe(true);
    });

    it('should match function keys', () => {
      expect(matches(parseHotkey('F5'), keydown('F5'))).toBe(true);
    });
  });

  describe('modifier matching', () => {
    it('should match Control modifier', () => {
      expect(
        matches(parseHotkey('Control+A'), keydown('a', { ctrlKey: true }))
      ).toBe(true);
    });

    it('should not match if Control is missing', () => {
      expect(matches(parseHotkey('Control+A'), keydown('a'))).toBe(false);
    });

    it('should not match if extra Control is present', () => {
      expect(matches(parseHotkey('A'), keydown('a', { ctrlKey: true }))).toBe(
        false
      );
    });

    it('should match Shift modifier', () => {
      expect(
        matches(parseHotkey('Shift+A'), keydown('a', { shiftKey: true }))
      ).toBe(true);
    });

    it('should match Alt modifier', () => {
      expect(
        matches(parseHotkey('Alt+A'), keydown('a', { altKey: true }))
      ).toBe(true);
    });

    it('should match Meta modifier', () => {
      expect(
        matches(parseHotkey('Meta+A'), keydown('a', { metaKey: true }))
      ).toBe(true);
    });
  });

  describe('shifted symbol matching', () => {
    it('should match Shift+Punctuation against its shifted symbol', () => {
      expect(
        matches(parseHotkey('Shift+/'), keydown('?', { shiftKey: true }))
      ).toBe(true);
    });

    it('should not match without Shift held', () => {
      expect(matches(parseHotkey('Shift+/'), keydown('/'))).toBe(false);
    });
  });

  describe('Mod modifier (platform-specific)', () => {
    it('should match Mod as Meta on Mac', () => {
      expect(
        matches(parseHotkey('Mod+S', 'mac'), keydown('s', { metaKey: true }))
      ).toBe(true);
    });

    it('should not match Mod as Control on Mac', () => {
      expect(
        matches(parseHotkey('Mod+S', 'mac'), keydown('s', { ctrlKey: true }))
      ).toBe(false);
    });

    it('should match Mod as Control on Windows', () => {
      expect(
        matches(
          parseHotkey('Mod+S', 'windows'),
          keydown('s', { ctrlKey: true })
        )
      ).toBe(true);
    });

    it('should match Mod as Control on Linux', () => {
      expect(
        matches(parseHotkey('Mod+S', 'linux'), keydown('s', { ctrlKey: true }))
      ).toBe(true);
    });
  });

  describe('multiple modifiers', () => {
    it('should match two modifiers', () => {
      expect(
        matches(
          parseHotkey('Control+Shift+S'),
          keydown('s', { ctrlKey: true, shiftKey: true })
        )
      ).toBe(true);
    });

    it('should not match if one modifier is missing', () => {
      expect(
        matches(parseHotkey('Control+Shift+S'), keydown('s', { ctrlKey: true }))
      ).toBe(false);
    });

    it('should not match if extra modifier is present', () => {
      expect(
        matches(
          parseHotkey('Control+Shift+S'),
          keydown('s', { ctrlKey: true, shiftKey: true, altKey: true })
        )
      ).toBe(false);
    });

    it('should match three modifiers', () => {
      expect(
        matches(
          parseHotkey('Control+Alt+Shift+A'),
          keydown('a', { ctrlKey: true, shiftKey: true, altKey: true })
        )
      ).toBe(true);
    });

    it('should match all four modifiers', () => {
      expect(
        matches(
          parseHotkey('Control+Alt+Shift+Meta+A'),
          keydown('a', {
            ctrlKey: true,
            shiftKey: true,
            altKey: true,
            metaKey: true,
          })
        )
      ).toBe(true);
    });
  });

  describe('with ParsedHotkey input', () => {
    it('should accept raw parsed objects', () => {
      const hotkey: ParsedHotkey = {
        key: 'S',
        ctrl: false,
        shift: false,
        alt: false,
        meta: true,
      };
      expect(matches(hotkey, keydown('s', { metaKey: true }))).toBe(true);
    });
  });
});
