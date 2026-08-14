import type { CanonicalModifierKeys, Keys } from './keymon';
import {
  detectPlatform,
  MODIFIER_ALIASES,
  normalizeKey,
  type Platform,
} from './utils';

export type ParsedHotkey = {
  key: Keys;
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
  meta: boolean;
  // TODO: find a usecase
  modifiers?: Array<CanonicalModifierKeys>;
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
  hotkey: string,
  platform: Platform = detectPlatform()
): ParsedHotkey {
  const parts = hotkey.split('+');
  const key = parts[parts.length - 1]?.trim() as string;
  const modifierParts = parts.slice(0, -1);

  if (!key) {
    throw new Error(`Invalid hotkey: missing key in "${hotkey}"`);
  }

  // Check if the "key" is actually a modifier (modifier-only hotkeys are invalid)
  if (MODIFIER_ALIASES[key.toLowerCase()]) {
    throw new Error(
      `Invalid hotkey: "${key}" is a modifier, not a key. Did you mean to add a key after it?`
    );
  }

  const modifiers = modifierParts.map((part) => {
    const canonical = MODIFIER_ALIASES[part.trim().toLowerCase()];
    if (!canonical) {
      throw new Error(`Unknown modifier: ${part}`);
    }

    return resolveModifier(canonical, platform);
  });

  // Check for duplicate modifiers
  const seen = new Set<string>();
  for (const mod of modifiers) {
    if (seen.has(mod)) {
      throw new Error(`Duplicate modifier: ${mod} in "${hotkey}"`);
    }
    seen.add(mod);
  }

  return {
    key: normalizeKey(key),
    ctrl: modifiers.includes('Control'),
    shift: modifiers.includes('Shift'),
    alt: modifiers.includes('Alt'),
    meta: modifiers.includes('Meta'),
  };
}
