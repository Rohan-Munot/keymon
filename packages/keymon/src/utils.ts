import type { CanonicalModifierKeys } from './keymon';

export type Platform = 'mac' | 'windows' | 'linux';

export function detectPlatform(): Platform {
  if (typeof navigator === 'undefined') return 'linux';

  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'mac';
  if (ua.includes('win')) return 'windows';
  return 'linux';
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
  commmand: 'Meta',
  os: 'Meta',
  win: 'Meta',

  // Mod
  commandorcontrol: 'Mod',
  mod: 'Mod',
};
