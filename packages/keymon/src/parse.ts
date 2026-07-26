import type { CanonicalModifierKeys, Keymon, Keys } from './keymon';
import { detectPlatform, MODIFIER_ALIASES, type Platform } from './utils';

export type ParsedHotkey = {
  key: Keys;
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
  meta: boolean;
  modifiers: Array<CanonicalModifierKeys>;
};

function resolveModifier(
  modifier: CanonicalModifierKeys,
  platform: Platform
): Exclude<CanonicalModifierKeys, 'Mod'> {
  if (modifier === 'Mod') {
    return platform === 'mac' ? 'Meta' : 'Control';
  }

  return modifier;
}

export function parseHotkey(
  hotkey: Keymon,
  platform: Platform = detectPlatform()
): ParsedHotkey {
  const parts = hotkey.split('+');
  const key = parts[parts.length - 1] as Keys;
  const modifierParts = parts.slice(0, -1);

  const modifiers = modifierParts.map((part) => {
    const canonical = MODIFIER_ALIASES[part.toLowerCase()];
    if (!canonical) {
      throw new Error(`Unknown modifier: ${part}`);
    }

    return resolveModifier(canonical, platform);
  });

  return {
    key,
    ctrl: modifiers.includes('Control'),
    shift: modifiers.includes('Shift'),
    alt: modifiers.includes('Alt'),
    meta: modifiers.includes('Meta'),
    modifiers,
  };
}
