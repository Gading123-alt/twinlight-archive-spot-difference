// Colour handling and the five acts of the campaign.
// Each of the twelve painted scenes is revisited five times: the same
// street at dawn, noon, dusk, deep night and festival light. The act
// tints the sky, warms or cools every pigment and decides how many
// windows are lit, so a familiar painting is never quite the same case.

export function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function rgbToHex(r, g, b) {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return '#' + c(r) + c(g) + c(b);
}
export function shade(hex, factor) {
  const [r, g, b] = hexToRgb(hex);
  return rgbToHex(r * factor, g * factor, b * factor);
}
export function mix(hexA, hexB, t) {
  const a = hexToRgb(hexA), b = hexToRgb(hexB);
  return rgbToHex(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
}
export function alpha(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export const ACTS = [
  { id: 'dawn', name: 'Act I · Dawn', short: 'Dawn', skyTint: '#f2c48d', tintAmount: 0.22, light: 1.02, litChance: 0.35, grain: 0.05,
    note: 'First light. The forger was careless before breakfast.' },
  { id: 'noon', name: 'Act II · Noon', short: 'Noon', skyTint: '#bfe0ea', tintAmount: 0.16, light: 1.10, litChance: 0.12, grain: 0.04,
    note: 'Hard noon light. Colours confess quickly at midday.' },
  { id: 'dusk', name: 'Act III · Dusk', short: 'Dusk', skyTint: '#e07a4e', tintAmount: 0.30, light: 0.94, litChance: 0.62, grain: 0.06,
    note: 'Dusk. Half the lamps are lit and half the lies are too.' },
  { id: 'night', name: 'Act IV · Deep Night', short: 'Night', skyTint: '#1d2a52', tintAmount: 0.42, light: 0.78, litChance: 0.92, grain: 0.07,
    note: 'Deep night. Your lantern is the only honest witness.' },
  { id: 'festival', name: 'Act V · Festival', short: 'Festival', skyTint: '#7a3d6e', tintAmount: 0.26, light: 1.0, litChance: 0.85, grain: 0.06,
    note: 'Festival night. A thousand lights, and the forger among them.' },
];

// Pigments the forger reaches for when recolouring an element. Chosen to
// clash with most scene palettes so a recolour is readable at thumbnail
// size, never a shade-on-shade whisper.
export const FORGER_PIGMENTS = [
  '#d63a2f', '#1f9e8f', '#f2b705', '#7b4fd0', '#e86aa8', '#2f7fd0',
  '#63b52e', '#ef7d1a', '#f5efe0', '#26324d', '#c22e6d', '#18b7c4',
];

export const INK = '#241a10';
export const PARCHMENT = '#f3e5c3';
export const BRASS = '#c9973f';
export const BRASS_LIGHT = '#eec979';
export const LANTERN = '#ffb347';
