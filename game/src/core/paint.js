// Painting a panel: sky, distant bands, elements back-to-front,
// pattern overlays the forger adds, grain and vignette. Both twins go
// through this exact path; only their element lists differ.

import { architecture } from './kinds-architecture.js';
import { nature } from './kinds-nature.js';
import { props } from './kinds-props.js';
import { extra } from './kinds-extra.js';
import { mix, shade, alpha } from './palette.js';
import { makeRng } from './rng.js';

export const PANEL_W = 740;
export const PANEL_H = 540;

const PAINTERS = { ...architecture, ...nature, ...props, ...extra };

export function painterFor(kind) {
  return PAINTERS[kind] || props.crate;
}

function skyGradient(ctx, scene, act) {
  const top = mix(scene.sky[0], act.skyTint, act.tintAmount * 0.75);
  const mid = mix(scene.sky[1], act.skyTint, act.tintAmount);
  const low = mix(scene.sky[2], act.skyTint, act.tintAmount * 0.55);
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(0.52, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  return { top, mid, low };
}

function distantBands(ctx, scene, act, seed) {
  const rng = makeRng(seed * 13 + 101);
  // far silhouette ridge
  ctx.fillStyle = alpha(mix(scene.far, act.skyTint, act.tintAmount * 0.6), 0.75);
  ctx.beginPath();
  ctx.moveTo(0, scene.horizon);
  let y = scene.horizon - 46;
  for (let x = 0; x <= PANEL_W; x += 46) {
    y = scene.horizon - 26 - rng.range(0, 58);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(PANEL_W, scene.horizon);
  ctx.closePath();
  ctx.fill();
  // ground / water / floor
  const ground = mix(scene.ground, act.skyTint, act.tintAmount * 0.35);
  const g = ctx.createLinearGradient(0, scene.horizon, 0, PANEL_H);
  g.addColorStop(0, shade(ground, 1.06));
  g.addColorStop(1, shade(ground, 0.72));
  ctx.fillStyle = g;
  ctx.fillRect(0, scene.horizon, PANEL_W, PANEL_H - scene.horizon);
  // ground texture strokes
  ctx.strokeStyle = alpha(shade(ground, 0.8), 0.5);
  ctx.lineWidth = 2;
  for (let i = 0; i < 90; i++) {
    const x = rng.range(0, PANEL_W);
    const gy = rng.range(scene.horizon + 8, PANEL_H - 6);
    const len = rng.range(14, 54) * (0.5 + (gy - scene.horizon) / PANEL_H);
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + len, gy + rng.range(-2, 2));
    ctx.stroke();
  }
  ctx.strokeStyle = alpha(shade(ground, 1.25), 0.35);
  for (let i = 0; i < 46; i++) {
    const x = rng.range(0, PANEL_W);
    const gy = rng.range(scene.horizon + 6, PANEL_H - 8);
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + rng.range(10, 38), gy);
    ctx.stroke();
  }
  // horizon light seam
  ctx.fillStyle = alpha('#ffe9b0', 0.28);
  ctx.fillRect(0, scene.horizon - 2, PANEL_W, 3);
}

function patternOverlay(ctx, e) {
  if (!e.pattern) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-e.w / 2, -e.h / 2, e.w, e.h);
  ctx.clip();
  if (e.pattern === 'stripes') {
    ctx.fillStyle = 'rgba(245,239,224,0.55)';
    for (let x = -e.w / 2; x < e.w / 2; x += 17) ctx.fillRect(x, -e.h / 2, 8, e.h);
    ctx.fillStyle = 'rgba(36,26,16,0.25)';
    for (let x = -e.w / 2 + 8; x < e.w / 2; x += 17) ctx.fillRect(x, -e.h / 2, 2, e.h);
  } else if (e.pattern === 'dots') {
    ctx.fillStyle = 'rgba(245,239,224,0.92)';
    for (let x = -e.w / 2 + 9; x < e.w / 2; x += 19) {
      for (let y = -e.h / 2 + 9; y < e.h / 2; y += 19) {
        ctx.beginPath();
        ctx.arc(x + ((Math.round(y / 19) % 2) * 8), y, 5.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (e.pattern === 'checks') {
    ctx.fillStyle = 'rgba(36,26,16,0.42)';
    const s = 15;
    for (let x = -e.w / 2, i = 0; x < e.w / 2; x += s, i++) {
      for (let y = -e.h / 2, j = 0; y < e.h / 2; y += s, j++) {
        if ((i + j) % 2 === 0) ctx.fillRect(x, y, s, s);
      }
    }
  }
  ctx.restore();
}

function grainAndVignette(ctx, act, seed) {
  const rng = makeRng(seed * 29 + 7);
  const n = Math.round(2600 * act.grain * 14);
  for (let i = 0; i < n; i++) {
    const x = rng.range(0, PANEL_W), y = rng.range(0, PANEL_H);
    ctx.fillStyle = rng.chance(0.5) ? 'rgba(255,244,214,0.10)' : 'rgba(24,16,8,0.12)';
    ctx.fillRect(x, y, rng.range(1, 2.6), rng.range(1, 2.6));
  }
  // canvas weave
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  for (let y = 0; y < PANEL_H; y += 4) ctx.fillRect(0, y, PANEL_W, 1);
  const v = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_W * 0.72);
  v.addColorStop(0, 'rgba(20,12,6,0)');
  v.addColorStop(1, 'rgba(20,12,6,0.34)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // act light wash
  if (act.light < 1) {
    ctx.fillStyle = `rgba(16,20,44,${(1 - act.light) * 0.55})`;
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  } else if (act.light > 1) {
    ctx.fillStyle = `rgba(255,240,200,${(act.light - 1) * 0.5})`;
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  }
}

export function paintPanel(ctx, scene, elements, act, seed) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  skyGradient(ctx, scene, act);
  distantBands(ctx, scene, act, seed);
  const ordered = elements.filter((e) => !e.hidden).slice().sort((a, b) => a.layer - b.layer || a.id - b.id);
  for (const e of ordered) {
    ctx.save();
    ctx.translate(e.x, e.y);
    if (e.flip && FLIP_PAINTED.has(e.k)) ctx.scale(-1, 1);
    ctx.globalAlpha = e.alpha;
    painterFor(e.k)(ctx, e);
    patternOverlay(ctx, e);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  grainAndVignette(ctx, act, seed);
  // gilt inner frame line, like a mounted plate in the archive
  ctx.strokeStyle = 'rgba(201,151,63,0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, PANEL_W - 8, PANEL_H - 8);
  ctx.strokeStyle = 'rgba(36,26,16,0.8)';
  ctx.lineWidth = 2;
  ctx.strokeRect(9, 9, PANEL_W - 18, PANEL_H - 18);
}

// Kinds whose painter already reads e.flip for its asymmetry. For the
// rest, flipping is done by mirroring the whole element, which is how
// the forger's "flip" mutation becomes visible on a flag or a sign.
const FLIP_PAINTED = new Set(['tree', 'palm', 'boat', 'bird', 'fish', 'turtle', 'cat', 'umbrella', 'telescope', 'coral']);
export const FLIP_KINDS = new Set([
  'boat', 'flag', 'bird', 'fish', 'turtle', 'cat', 'umbrella', 'telescope',
  'tree', 'palm', 'sign', 'tent', 'cup', 'coral', 'windmill',
  'kite', 'teapot', 'sled', 'key', 'scroll',
]);
export const LIGHT_KINDS = new Set([
  'window', 'lantern', 'lamp', 'candle', 'clockface', 'lighthouse', 'tent',
  'door', 'table', 'star', 'glasshouse', 'train', 'bell',
]);
export const PATTERN_KINDS = new Set([
  'awning', 'building', 'roof', 'tent', 'flag', 'umbrella', 'stall', 'shelf',
  'boat', 'suitcase', 'book', 'dome', 'tower', 'barrel', 'crate',
  'kite', 'drum', 'scroll', 'teapot',
]);
