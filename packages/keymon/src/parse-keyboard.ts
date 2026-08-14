import type { ParsedHotkey } from './parse';
import { normalizeKey, SHIFTED_KEY_MAP } from './utils';

export function parseKeyboardEvent(event: KeyboardEvent): ParsedHotkey | null {
  // Skip dead keys (produced by accent/diacritic keys on international layouts)
  if (event.key === 'Dead') return null;

  // Skip IME composition events
  if (event.isComposing) return null;

  let key = event.key;
  let ctrl = event.ctrlKey;
  let alt = event.altKey;

  // AltGr heuristic: on Windows/Linux international layouts, AltGr is reported
  // as Ctrl+Alt. Detect this and clear both modifier flags so it doesn't
  // accidentally trigger Ctrl+Alt shortcuts.
  if (ctrl && alt) {
    const isAltGr = event.getModifierState?.('AltGraph') ?? false;
    if (isAltGr) {
      ctrl = false;
      alt = false;
    }
  }

  // Shift symbol normalization: when Shift is held, event.key returns the
  // shifted character (e.g., "?" instead of "/"). Reverse-map it to the base
  // key so the matcher can compare against the hotkey definition (e.g., "Shift+/").
  const baseKey = SHIFTED_KEY_MAP[key];
  if (event.shiftKey && baseKey) {
    key = baseKey;
  }

  return {
    key: normalizeKey(key),
    ctrl,
    shift: event.shiftKey,
    alt,
    meta: event.metaKey,
  };
}
