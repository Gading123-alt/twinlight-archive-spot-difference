// Scene 1 — Harbor Dawn. Fishing boats, a lighthouse, warehouses and
// gulls: the archive's oldest plate and the forger's favourite warm-up.
import { E, row, scatter, building, stall, tree } from '../core/elements.js';

export const harbor = {
  id: 'harbor',
  name: 'Harbor Dawn',
  place: 'the old fishing harbor',
  sky: ['#7fb2c9', '#f2c48d', '#f7e3b8'],
  far: '#5d7d8c',
  ground: '#2e6b7a',
  horizon: 372,
  caseNames: ['First Nets', 'The Quiet Quay', 'Salt on the Ledger', 'A Lighthouse Blinks', 'Festival of Boats'],
  build(rng, act) {
    const els = [];
    els.push(E('sun', 596, 96, 84, 84, '#ffb347', '#ff8c42', 'the rising sun', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'cloud', x0: 60, x1: 680, y0: 42, y1: 150, n: 7, w: 120, h: 40, colors: ['#fdf3e0', '#f7e3c8', '#eef2f2'], label: 'a harbor cloud', layer: 1 });
    scatter(els, rng, { kind: 'bird', x0: 70, x1: 660, y0: 70, y1: 210, n: 8, w: 34, h: 22, colors: ['#f5efe0', '#d8dee2', '#8aa5b2'], label: 'a gull over the harbor', layer: 2 });
    // lighthouse on its rock, left
    els.push(E('rock', 88, 386, 150, 66, '#6b6259', '#4c453e', 'the lighthouse rock', { layer: 2 }));
    els.push(E('lighthouse', 88, 268, 62, 196, '#f5efe0', '#c63a2e', 'the lighthouse', { mut: true, lit: act.litChance > 0.3, layer: 3 }));
    els.push(E('flag', 150, 196, 52, 30, '#1f9e8f', '#f2b705', 'the harbor flag', { mut: true, layer: 4 }));
    // warehouses along the quay
    building(els, rng, { x: 238, y: 300, w: 128, h: 128, wall: '#c98d5a', roof: '#8a4a32', label: 'the net warehouse', windows: 4, litChance: act.litChance, sign: '#31585e', chimney: true });
    building(els, rng, { x: 384, y: 288, w: 112, h: 152, wall: '#a8b8a0', roof: '#5d6e52', label: 'the salt store', windows: 5, litChance: act.litChance, sign: '#a83a32' });
    building(els, rng, { x: 522, y: 302, w: 122, h: 124, wall: '#d9b380', roof: '#7a4a3a', label: 'the chandlery', windows: 4, litChance: act.litChance, sign: '#2f5d8a', chimney: true });
    building(els, rng, { x: 652, y: 292, w: 104, h: 144, wall: '#b98a9a', roof: '#6e3d4e', label: 'the harbourmaster house', windows: 5, litChance: act.litChance, door: '#31585e' });
    // quay strip and its furniture
    els.push(E('crate', 196, 392, 44, 40, '#a87c4a', '#7a5830', 'a crate on the quay', { mut: true, layer: 5 }));
    els.push(E('barrel', 252, 396, 38, 48, '#7a5230', '#54371e', 'a fish barrel', { mut: true, layer: 5 }));
    els.push(E('barrel', 292, 398, 34, 44, '#8a6136', '#5d4028', 'a second fish barrel', { layer: 5 }));
    els.push(E('anchor', 470, 398, 52, 62, '#3d4a54', '#2b353e', 'the old anchor', { mut: true, layer: 5 }));
    els.push(E('cat', 586, 402, 52, 44, '#d98a4a', '#b8642e', 'the quay cat', { mut: true, layer: 6 }));
    row(els, rng, { kind: 'lamp', x0: 180, x1: 680, y: 386, n: 4, w: 40, h: 86, colors: ['#2e4a3a'], label: 'a quay lamp', mutEvery: 1, litChance: act.litChance, layer: 5 });
    stall(els, rng, { x: 352, y: 408, w: 108, awning: '#c63a2e', goods: ['#f2b705', '#1f9e8f', '#e86aa8'], label: 'the fish stall' });
    // boats on the water
    els.push(E('boat', 150, 468, 132, 52, '#c63a2e', '#f2b705', 'the red fishing boat', { mut: true, lit: act.litChance > 0.5, layer: 4 }));
    els.push(E('boat', 392, 486, 156, 58, '#2f5d8a', '#e4572e', 'the blue fishing boat', { mut: true, lit: act.litChance > 0.4, layer: 4, flip: true }));
    els.push(E('boat', 612, 462, 118, 48, '#3f7a4a', '#f5efe0', 'the green fishing boat', { mut: true, layer: 4 }));
    row(els, rng, { kind: 'wave', x0: 60, x1: 690, y: 442, n: 9, w: 56, h: 18, colors: ['#bfe0ea'], label: 'a wave', layer: 3 });
    row(els, rng, { kind: 'wave', x0: 40, x1: 700, y: 516, n: 10, w: 62, h: 18, colors: ['#8fc6d4'], label: 'a wave', layer: 3 });
    scatter(els, rng, { kind: 'wave', x0: 30, x1: 710, y0: 428, y1: 528, n: 16, w: 44, h: 14, colors: ['#d8eef4', '#a8d4de'], label: 'a ripple', layer: 3 });
    tree(els, rng, { x: 706, y: 356, s: 0.72, leaf: '#4a7a52', label: 'the quay pine', fruit: null });
    els.push(E('bunting', 470, 196, 300, 54, '#c63a2e', '#f2b705', 'the quay bunting', { mut: true, layer: 4 }));
    els.push(E('kite', 512, 118, 58, 72, '#18b7c4', '#f2b705', 'the harbor kite', { mut: true, layer: 5 }));
    els.push(E('compass', 330, 404, 46, 46, '#f3e5c3', '#8a6a2f', 'the captain’s compass', { mut: true, layer: 7 }));
    return els;
  },
};
