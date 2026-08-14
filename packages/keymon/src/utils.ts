import type { CanonicalModifierKeys, Keys } from './keymon';

export type Platform = 'mac' | 'windows' | 'linux';

export function detectPlatform(): Platform {
  if (typeof navigator === 'undefined') return 'linux';

  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'mac';
  if (ua.includes('win')) return 'windows';
  return 'linux';
}

export function normalizeKey(key: string): Keys {
  const trimmed = key.trim();
  if (trimmed.length === 0) return '' as Keys;

  if (trimmed.length === 1) {
    if (/[a-zA-Z]/.test(trimmed)) return trimmed.toUpperCase() as Keys;
    return trimmed as Keys;
  }

  const lower = trimmed.toLowerCase();
  const alias = KEY_ALIASES[lower];
  if (alias) return alias as Keys;

  if (/^f([1-9]|1[0-2])$/i.test(trimmed)) {
    return `F${trimmed.slice(1)}` as Keys;
  }
  return trimmed as Keys;
}

export const MODIFIER_ALIASES: Record<string, CanonicalModifierKeys> = {
  // Control
  control: 'Control',
  ctrl: 'Control',

  // Shift
  shift: 'Shift',

  // Alt
  alt: 'Alt',
  option: 'Alt',

  // Meta
  meta: 'Meta',
  command: 'Meta',
  cmd: 'Meta',
  os: 'Meta',
  win: 'Meta',

  // Mod
  commandorcontrol: 'Mod',
  mod: 'Mod',
};

export const KEY_ALIASES: Record<string, string> = {
  esc: 'Escape',
  escape: 'Escape',
  return: 'Enter',
  enter: 'Enter',
  space: 'Space',
  ' ': 'Space',
  del: 'Delete',
  delete: 'Delete',
  backspace: 'Backspace',
  tab: 'Tab',
  insert: 'Insert',
  ins: 'Insert',
  contextmenu: 'ContextMenu',
  up: 'ArrowUp',
  down: 'ArrowDown',
  left: 'ArrowLeft',
  right: 'ArrowRight',
  home: 'Home',
  end: 'End',
  pageup: 'PageUp',
  pagedown: 'PageDown',
};

/**
 * Maps shifted symbols back to their unshifted base key (US layout).
 * Used during keyboard event parsing to normalize event.key when Shift is held,
 * so that e.g. Shift+/ (which produces "?") correctly matches the hotkey "Shift+/".
 */
export const SHIFTED_KEY_MAP: Record<string, string> = {
  '!': '1',
  '@': '2',
  '#': '3',
  $: '4',
  '%': '5',
  '^': '6',
  '&': '7',
  '*': '8',
  '(': '9',
  ')': '0',
  _: '-',
  '+': '=',
  '{': '[',
  '}': ']',
  '|': '\\',
  ':': ';',
  '"': "'",
  '<': ',',
  '>': '.',
  '?': '/',
  '~': '`',
};
