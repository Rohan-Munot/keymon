/**
 * Modifier keys available for use in keymon.
 */

export type ModifierKeys =
  | 'Control'
  | 'Ctrl'
  | 'Shift'
  | 'Alt'
  | 'Meta'
  | 'Command'
  | 'Cmd'
  | 'Mod'
  | 'CommandOrControl';

export type CanonicalModifierKeys =
  | 'Control'
  | 'Shift'
  | 'Alt'
  | 'Meta'
  | 'Mod';

/**
 * Letter keys available for use in keymon.
 */

export type LetterKeys =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K'
  | 'L'
  | 'M'
  | 'N'
  | 'O'
  | 'P'
  | 'Q'
  | 'R'
  | 'S'
  | 'T'
  | 'U'
  | 'V'
  | 'W'
  | 'X'
  | 'Y'
  | 'Z';

/**
 * Number keys available for use in keymon.
 */
export type NumberKeys =
  | '0'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9';

/**
 * Function keys available for use in keymon.
 */
export type FunctionKeys =
  | 'F1'
  | 'F2'
  | 'F3'
  | 'F4'
  | 'F5'
  | 'F6'
  | 'F7'
  | 'F8'
  | 'F9'
  | 'F10'
  | 'F11'
  | 'F12';

/**
 * Navigation keys available for use in keymon.
 */
export type NavigationKeys =
  | 'ArrowUp'
  | 'ArrowDown'
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'Home'
  | 'End'
  | 'PageUp'
  | 'PageDown';

/**
 * Action keys available for use in keymon.
 */
export type ActionKeys =
  | 'Enter'
  | 'Backspace'
  | 'Escape'
  | 'Space'
  | 'Delete'
  | 'Tab';

/**
 * Punctuation keys available for use in keymon.
 *
 * Note: Shifted symbols (+, ?, :, etc.) are intentionally excluded.
 * They are handled at runtime via the SHIFTED_KEY_MAP in utils.ts,
 * which reverse-maps them to their base key (e.g. + → =).
 */
export type PunctuationKeys =
  | '/'
  | '['
  | ']'
  | '\\'
  | '='
  | '-'
  | ','
  | '.'
  | ';'
  | "'";

type NonPunctuationKeys =
  | NumberKeys
  | LetterKeys
  | FunctionKeys
  | NavigationKeys
  | ActionKeys;

/**
 * All available keys for use in keymon.
 */
export type Keys = NonPunctuationKeys | PunctuationKeys;

/**
 * Single Modifier + Key combination
 *
 * Note: Shift+PunctuationKeys is excluded because event.key returns the
 * shifted symbol (e.g., Shift+/ → "?") which creates matching issues
 * across different keyboard layouts.
 */
type OneModifierKey =
  | `Control+${Keys}`
  | `Alt+${Keys}`
  | `Shift+${NonPunctuationKeys}`
  | `Meta+${Keys}`
  | `Mod+${Keys}`;

/**
 * Two Modifier + Key combination
 *
 * Note: Control+Alt combinations are excluded because the AltGr key on
 * international keyboards (German, French, Spanish, etc.) is reported by
 * the browser as Ctrl+Alt, creating false-positive matches. Use Meta+Alt
 * or Mod+Alt instead.
 */
type TwoModifierKey =
  | `Control+Shift+${NonPunctuationKeys}`
  | `Control+Meta+${Keys}`
  | `Alt+Shift+${NonPunctuationKeys}`
  | `Alt+Meta+${Keys}`
  | `Meta+Shift+${NonPunctuationKeys}`
  | `Mod+Alt+${Keys}`
  | `Mod+Shift+${NonPunctuationKeys}`;

/**
 * Three Modifier + Key combination
 *
 * Note: Any combination involving both Control and Alt is excluded
 * to avoid AltGr conflicts on international layouts.
 */
type ThreeModifierKey =
  | `Control+Meta+Shift+${NonPunctuationKeys}`
  | `Alt+Meta+Shift+${NonPunctuationKeys}`
  | `Mod+Alt+Shift+${NonPunctuationKeys}`;

export type Keymon = Keys | OneModifierKey | TwoModifierKey | ThreeModifierKey;
