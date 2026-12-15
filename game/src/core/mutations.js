// The forger's nine tricks. Given a painting's element list, choose
// well-spread mutable elements and tamper with a deep copy to make the
// twin. Every difference records where it is, what kind it is and how
// the case file should describe it.
//
// Rules the forger must obey (so the game is fair):
//  - differences are big enough to read at thumbnail size;
//  - markers never overlap: chosen elements keep their distance;
//  - a trick is only used on elements it can visibly change
//    (no flipping a circle, no snuffing an unlit stone).

import { cloneElements } from './elements.js';
import { FLIP_KINDS, LIGHT_KINDS, PATTERN_KINDS, PANEL_W, PANEL_H } from './paint.js';
import { FORGER_PIGMENTS } from './palette.js';
import { MUTATION_KINDS, describeMutation } from '../data/mutation-text.js';
import { dist2, clamp } from './rng.js';

function tricksFor(e) {
  const tricks = ['recolor', 'remove', 'resize', 'move'];
  if (FLIP_KINDS.has(e.k)) tricks.push('flip');
  if (LIGHT_KINDS.has(e.k)) tricks.push('light');
  if (PATTERN_KINDS.has(e.k)) tricks.push('pattern');
  tricks.push('add', 'count');
  return tricks;
}

function pickTargets(elements, count, rng) {
  const candidates = elements.filter((e) =>
    e.mut && e.w >= 26 && e.h >= 22 &&
    e.x > 44 && e.x < PANEL_W - 44 && e.y > 40 && e.y < PANEL_H - 34);
  const shuffled = rng.shuffle(candidates);
  for (const spacing of [96, 82, 68, 54, 42]) {
    const chosen = [];
    for (const e of shuffled) {
      if (chosen.length >= count) break;
      if (chosen.every((c) => dist2(c.x, c.y, e.x, e.y) >= spacing * spacing)) chosen.push(e);
    }
    if (chosen.length >= count) return chosen;
  }
  return shuffled.slice(0, count);
}

function applyTrick(twin, target, kind, rng) {
  const e = twin.find((t) => t.id === target.id);
  const diff = { kind, label: target.label, x: target.x, y: target.y, r: clamp(Math.max(target.w, target.h) * 0.62, 30, 74), found: false };
  switch (kind) {
    case 'recolor': {
      let pigment = rng.pick(FORGER_PIGMENTS);
      if (pigment.toLowerCase() === String(e.c).toLowerCase()) pigment = rng.pick(FORGER_PIGMENTS);
      e.c = pigment;
      e.c2 = rng.pick(FORGER_PIGMENTS);
      break;
    }
    case 'remove':
      e.hidden = true;
      break;
    case 'resize': {
      const factor = rng.chance(0.5) ? 1.55 : 0.58;
      e.w = clamp(e.w * factor, 18, 240);
      e.h = clamp(e.h * factor, 16, 240);
      diff.r = clamp(Math.max(e.w, e.h, target.w, target.h) * 0.6, 32, 78);
      break;
    }
    case 'flip':
      e.flip = !e.flip;
      break;
    case 'move': {
      const angle = rng.range(0, Math.PI * 2);
      const step = rng.range(38, 56);
      e.x = clamp(e.x + Math.cos(angle) * step, 40, PANEL_W - 40);
      e.y = clamp(e.y + Math.sin(angle) * step * 0.7, 36, PANEL_H - 30);
      diff.x = (target.x + e.x) / 2;
      diff.y = (target.y + e.y) / 2;
      diff.r = clamp(step * 0.85, 44, 62);
      break;
    }
    case 'pattern':
      e.pattern = rng.pick(['stripes', 'dots', 'checks']);
      break;
    case 'light':
      e.lit = !e.lit;
      if (e.k === 'window') e.c = e.lit ? '#ffd98a' : '#ffd98a';
      break;
    case 'add':
    case 'count': {
      // A copy appears beside the original, close enough to read as a
      // pair, far enough not to hide behind the first.
      const copy = { ...e, id: 100000 + e.id * 3 + rng.int(0, 2), hidden: false };
      const dir = e.x > PANEL_W / 2 ? -1 : 1;
      copy.x = clamp(e.x + dir * (e.w * 0.95 + 18), 40, PANEL_W - 40);
      copy.y = clamp(e.y + rng.range(-8, 8), 36, PANEL_H - 30);
      if (kind === 'count') { copy.w *= 0.92; copy.h *= 0.92; }
      copy.seed = e.seed + 12345;
      twin.push(copy);
      diff.x = copy.x;
      diff.y = copy.y;
      diff.r = clamp(Math.max(copy.w, copy.h) * 0.62, 30, 74);
      break;
    }
    default:
      e.c = rng.pick(FORGER_PIGMENTS);
  }
  diff.text = describeMutation(kind, target.label, rng);
  return diff;
}

// Build the twin and its difference list. Tricks rotate through all
// nine kinds so a long case shows the forger's whole repertoire.
export function forgeTwin(elements, count, rng) {
  const twin = cloneElements(elements);
  const targets = pickTargets(elements, count, rng);
  const trickOrder = rng.shuffle(MUTATION_KINDS.slice());
  const diffs = [];
  targets.forEach((target, i) => {
    const allowed = tricksFor(target);
    let kind = trickOrder[i % trickOrder.length];
    if (!allowed.includes(kind)) {
      kind = allowed.find((k) => !diffs.some((d) => d.kind === k)) || rng.pick(allowed);
    }
    diffs.push(applyTrick(twin, target, kind, rng));
  });
  return { twin, diffs };
}
