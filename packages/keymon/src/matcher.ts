import type { ParsedHotkey } from './parse';

export function matches(hotkey: ParsedHotkey, event: ParsedHotkey): boolean {
  return (
    hotkey.key === event.key &&
    hotkey.ctrl === event.ctrl &&
    hotkey.shift === event.shift &&
    hotkey.alt === event.alt &&
    hotkey.meta === event.meta
  );
}
