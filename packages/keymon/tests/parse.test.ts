import { describe, expect, it } from 'vitest';
import { parseHotkey } from '../src/parse';

describe('parseHotkey', () => {
  describe('single keys', () => {
    it('should parse a single letter key', () => {
      expect(parseHotkey('A')).toEqual({
        key: 'A',
        ctrl: false,
        shift: false,
        alt: false,
        meta: false,
      });
    });

    it('should normalize lowercase letters to uppercase', () => {
      expect(parseHotkey('a').key).toBe('A');
    });

    it('should parse special keys', () => {
      expect(parseHotkey('Escape').key).toBe('Escape');
      expect(parseHotkey('Enter').key).toBe('Enter');
      expect(parseHotkey('Space').key).toBe('Space');
      expect(parseHotkey('Tab').key).toBe('Tab');
    });

    it('should parse function keys', () => {
      expect(parseHotkey('F1').key).toBe('F1');
      expect(parseHotkey('F12').key).toBe('F12');
      expect(parseHotkey('f5').key).toBe('F5');
    });

    it('should parse arrow keys', () => {
      expect(parseHotkey('ArrowUp').key).toBe('ArrowUp');
      expect(parseHotkey('ArrowDown').key).toBe('ArrowDown');
    });

    it('should parse punctuation keys', () => {
      expect(parseHotkey('/').key).toBe('/');
      expect(parseHotkey('[').key).toBe('[');
      expect(parseHotkey('-').key).toBe('-');
    });

    it('should handle key aliases', () => {
      expect(parseHotkey('Esc').key).toBe('Escape');
      expect(parseHotkey('Return').key).toBe('Enter');
      expect(parseHotkey('Del').key).toBe('Delete');
      expect(parseHotkey('Up').key).toBe('ArrowUp');
    });
  });

  describe('modifier parsing', () => {
    it('should parse Control modifier', () => {
      expect(parseHotkey('Control+A').ctrl).toBe(true);
    });

    it('should parse Ctrl alias', () => {
      expect(parseHotkey('Ctrl+A').ctrl).toBe(true);
    });

    it('should parse Shift modifier', () => {
      expect(parseHotkey('Shift+A').shift).toBe(true);
    });

    it('should parse Alt modifier', () => {
      expect(parseHotkey('Alt+A').alt).toBe(true);
    });

    it('should parse Option as Alt', () => {
      expect(parseHotkey('Option+A').alt).toBe(true);
    });

    it('should parse Command modifier', () => {
      expect(parseHotkey('Command+A').meta).toBe(true);
    });

    it('should parse Cmd alias', () => {
      expect(parseHotkey('Cmd+A').meta).toBe(true);
    });

    it('should parse Win alias as Meta', () => {
      expect(parseHotkey('Win+A').meta).toBe(true);
    });
  });

  describe('Mod modifier (platform-specific)', () => {
    it('should resolve Mod to Meta on Mac', () => {
      const result = parseHotkey('Mod+S', 'mac');
      expect(result.meta).toBe(true);
      expect(result.ctrl).toBe(false);
    });

    it('should resolve Mod to Control on Windows', () => {
      const result = parseHotkey('Mod+S', 'windows');
      expect(result.ctrl).toBe(true);
      expect(result.meta).toBe(false);
    });

    it('should resolve Mod to Control on Linux', () => {
      const result = parseHotkey('Mod+S', 'linux');
      expect(result.ctrl).toBe(true);
      expect(result.meta).toBe(false);
    });

    it('should resolve CommandOrControl the same as Mod', () => {
      expect(parseHotkey('CommandOrControl+S', 'mac').meta).toBe(true);
      expect(parseHotkey('CommandOrControl+S', 'windows').ctrl).toBe(true);
    });
  });

  describe('multiple modifiers', () => {
    it('should parse two modifiers', () => {
      expect(parseHotkey('Control+Shift+A')).toEqual({
        key: 'A',
        ctrl: true,
        shift: true,
        alt: false,
        meta: false,
      });
    });

    it('should parse three modifiers', () => {
      const result = parseHotkey('Control+Alt+Shift+A');
      expect(result.ctrl).toBe(true);
      expect(result.alt).toBe(true);
      expect(result.shift).toBe(true);
      expect(result.meta).toBe(false);
    });

    it('should parse all four modifiers', () => {
      const result = parseHotkey('Control+Alt+Shift+Command+A');
      expect(result.ctrl).toBe(true);
      expect(result.alt).toBe(true);
      expect(result.shift).toBe(true);
      expect(result.meta).toBe(true);
    });
  });

  describe('case insensitivity', () => {
    it('should handle lowercase modifiers', () => {
      const result = parseHotkey('ctrl+shift+a');
      expect(result.ctrl).toBe(true);
      expect(result.shift).toBe(true);
      expect(result.key).toBe('A');
    });

    it('should handle mixed case', () => {
      const result = parseHotkey('CTRL+Shift+a');
      expect(result.ctrl).toBe(true);
      expect(result.shift).toBe(true);
      expect(result.key).toBe('A');
    });
  });

  describe('invalid hotkeys', () => {
    it('should throw when the key is missing', () => {
      expect(() => parseHotkey('Control+')).toThrow('missing key');
    });

    it('should throw for empty strings', () => {
      expect(() => parseHotkey('')).toThrow('missing key');
    });

    it('should throw when the key is a modifier', () => {
      expect(() => parseHotkey('Control')).toThrow('is a modifier');
      expect(() => parseHotkey('Shift')).toThrow('is a modifier');
    });

    it('should throw for unknown modifiers', () => {
      expect(() => parseHotkey('Foo+A')).toThrow('Unknown modifier');
    });

    it('should throw for duplicate modifiers', () => {
      expect(() => parseHotkey('Control+Ctrl+A')).toThrow('Duplicate modifier');
    });
  });
});
