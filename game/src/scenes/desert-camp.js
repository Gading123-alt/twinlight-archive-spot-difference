// Scene 10 — Desert Camp. Tents, camels implied by their shadows,
// and a moon doing its best impression of a lantern.
import { E, row, scatter, tree } from '../core/elements.js';

export const desertCamp = {
  id: 'desert-camp',
  name: 'Desert Camp',
  place: 'the caravan desert camp',
  sky: ['#2c2a52', '#8a4a5e', '#e88a5a'],
  far: '#7a4a42',
  ground: '#d8a86a',
  horizon: 398,
  caseNames: ['First Dune', 'The Caravan Rests', 'A Well of Stars', 'Midnight Oasis', 'Festival of the Dunes'],
  build(rng, act) {
    const els = [];
    els.push(E('moon', 624, 84, 80, 80, '#f5ecc8', '#8a4a5e', 'the desert moon', { mut: true, layer: 1 }));
    els.push(E('sun', 104, 120, 66, 66, '#ef7d1a', '#c95a1a', 'the setting sun', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'star', x0: 30, x1: 710, y0: 24, y1: 200, n: 40, w: 12, h: 12, colors: ['#ffffff', '#ffeec0'], label: 'a desert star', layer: 1 });
    els.push(E('dune', 170, 386, 420, 110, '#e0b478', '#c9973f', 'the west dune', { layer: 1 }));
    els.push(E('dune', 580, 392, 400, 96, '#d8a86a', '#b8843f', 'the east dune', { layer: 1 }));
    els.push(E('mountain', 370, 330, 240, 130, '#a86a52', '#e8c39a', 'the far mesa', { layer: 1 }));
    // tents
    els.push(E('tent', 150, 420, 168, 118, '#c63a2e', '#f2b705', 'the red tent', { mut: true, lit: true, layer: 4 }));
    els.push(E('tent', 372, 438, 190, 130, '#2f6e6a', '#f5efe0', 'the teal tent', { mut: true, lit: act.litChance > 0.4, layer: 4 }));
    els.push(E('tent', 592, 420, 160, 112, '#7b4fd0', '#e86aa8', 'the violet tent', { mut: true, lit: act.litChance > 0.3, layer: 4 }));
    els.push(E('tent', 262, 372, 104, 76, '#e8c39a', '#a85a3a', 'the small sand tent', { mut: true, layer: 3 }));
    els.push(E('tent', 492, 366, 96, 70, '#d98a4a', '#8a4a32', 'the spice tent', { mut: true, layer: 3 }));
    // palms and cacti
    els.push(E('palm', 64, 392, 110, 190, '#3f7a4a', '#7a5230', 'the west palm', { mut: true, layer: 4 }));
    els.push(E('palm', 690, 398, 104, 178, '#57a05a', '#7a5230', 'the east palm', { mut: true, layer: 4, flip: true }));
    els.push(E('cactus', 316, 462, 62, 104, '#3f8a5a', '#e86aa8', 'the flowering cactus', { mut: true, layer: 6 }));
    els.push(E('cactus', 660, 482, 52, 86, '#357a4e', '#f2b705', 'the small cactus', { mut: true, layer: 6 }));
    // camp life
    els.push(E('jar', 226, 492, 46, 64, '#b8642e', '#f3e5c3', 'the water jar', { mut: true, layer: 7 }));
    els.push(E('jar', 520, 496, 42, 58, '#2f7fd0', '#f2b705', 'the blue jar', { mut: true, layer: 7 }));
    els.push(E('crate', 118, 502, 48, 44, '#a87c4a', '#7a5830', 'a caravan crate', { mut: true, layer: 6 }));
    els.push(E('barrel', 438, 500, 40, 52, '#7a5230', '#54371e', 'a caravan barrel', { mut: true, layer: 6 }));
    els.push(E('cat', 370, 514, 50, 42, '#e8c39a', '#c9a87a', 'the camp cat', { mut: true, layer: 7 }));
    els.push(E('table', 596, 500, 96, 70, '#8a6136', '#f2b705', 'the camp table', { mut: true, lit: true, layer: 6 }));
    row(els, rng, { kind: 'lantern', x0: 120, x1: 620, y: 300, n: 7, w: 32, h: 42, colors: ['#e4572e', '#f2b705', '#e86aa8'], label: 'a camp lantern', mutEvery: 2, litChance: 0.95, layer: 6 });
    els.push(E('bunting', 370, 238, 480, 58, '#e4572e', '#f2b705', 'the camp bunting', { mut: true, layer: 5 }));
    els.push(E('flag', 372, 330, 54, 32, '#c63a2e', '#ffeec0', 'the caravan flag', { mut: true, layer: 6 }));
    scatter(els, rng, { kind: 'rock', x0: 40, x1: 700, y0: 486, y1: 526, n: 12, w: 42, h: 28, colors: ['#a8845e', '#96754e'], label: 'a desert stone', layer: 6 });
    scatter(els, rng, { kind: 'grass', x0: 30, x1: 710, y0: 500, y1: 530, n: 14, w: 30, h: 24, colors: ['#b8a05e', '#c9b478'], label: 'dry grass', layer: 6 });
    els.push(E('compass', 282, 496, 46, 46, '#f3e5c3', '#8a6a2f', 'the caravan compass', { mut: true, layer: 7 }));
    els.push(E('teapot', 472, 446, 56, 44, '#c9973f', '#8a4a32', 'the camp teapot', { mut: true, layer: 7 }));
    return els;
  },
};
