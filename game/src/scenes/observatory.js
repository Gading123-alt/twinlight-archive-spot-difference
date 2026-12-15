// Scene 3 — Observatory. A dome, a great telescope and a hill of
// instruments; the forger here prefers flipping things skyward.
import { E, row, scatter, building, tree } from '../core/elements.js';

export const observatory = {
  id: 'observatory',
  name: 'Observatory',
  place: 'the hilltop observatory',
  sky: ['#16224a', '#2c3a6e', '#5d5a8a'],
  far: '#24304e',
  ground: '#33402e',
  horizon: 414,
  caseNames: ['First Star Chart', 'The Brass Telescope', 'Comet Weather', 'The Astronomer Sleeps', 'Festival of Falling Stars'],
  build(rng, act) {
    const els = [];
    els.push(E('moon', 108, 88, 84, 84, '#f5ecc8', '#2c3a6e', 'the observatory moon', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'star', x0: 24, x1: 714, y0: 22, y1: 260, n: 52, w: 12, h: 12, colors: ['#ffffff', '#ffeec0', '#bfe0ea'], label: 'a star', layer: 1 });
    scatter(els, rng, { kind: 'star', x0: 300, x1: 700, y0: 40, y1: 170, n: 7, w: 22, h: 22, colors: ['#ffeec0'], label: 'a bright star', layer: 1 });
    els.push(E('mountain', 640, 330, 300, 190, '#3a4a66', '#e8eef4', 'the far peak', { layer: 1 }));
    els.push(E('mountain', 120, 356, 260, 150, '#2e3c56', '#d8e2ec', 'the near peak', { layer: 1 }));
    // main dome building
    building(els, rng, { x: 330, y: 344, w: 220, h: 150, wall: '#8a8474', roof: '#5d584a', label: 'the observatory hall', windows: 6, litChance: 0.85, sign: '#2c3a6e' });
    els.push(E('dome', 330, 218, 196, 108, '#7a8a96', '#5d6e7a', 'the great dome', { mut: true, layer: 4 }));
    els.push(E('telescope', 452, 252, 150, 104, '#c9973f', '#8a6a2f', 'the great telescope', { mut: true, lit: true, layer: 6 }));
    building(els, rng, { x: 586, y: 366, w: 118, h: 106, wall: '#6e6252', roof: '#463e32', label: 'the chart house', windows: 4, litChance: 0.85, chimney: true, sign: '#7b4fd0' });
    building(els, rng, { x: 128, y: 378, w: 104, h: 92, wall: '#7a6a58', roof: '#4e4234', label: 'the keeper cottage', windows: 3, litChance: 0.9, door: '#c63a2e' });
    // instruments on the lawn
    els.push(E('globe', 196, 468, 64, 84, '#2f7fd0', '#63b52e', 'the celestial globe', { mut: true, layer: 6 }));
    els.push(E('gear', 520, 474, 66, 66, '#c9973f', '#5d4630', 'the orrery gear', { mut: true, layer: 6 }));
    els.push(E('telescope', 640, 462, 104, 80, '#8a4a32', '#5d3220', 'the field telescope', { mut: true, layer: 6, flip: true }));
    els.push(E('book', 318, 492, 52, 64, '#2c3a6e', '#f3e5c3', 'the star atlas', { mut: true, layer: 6 }));
    els.push(E('candle', 412, 496, 34, 56, '#f5efe0', '#c9973f', 'the chart candle', { mut: true, lit: true, layer: 6 }));
    row(els, rng, { kind: 'lamp', x0: 90, x1: 670, y: 452, n: 5, w: 38, h: 82, colors: ['#2e3a2e'], label: 'a garden lamp', mutEvery: 2, litChance: 0.9, layer: 5 });
    tree(els, rng, { x: 52, y: 420, s: 0.95, leaf: '#2e5238', label: 'the hill pine' });
    tree(els, rng, { x: 706, y: 428, s: 0.85, leaf: '#356040', label: 'the east pine' });
    scatter(els, rng, { kind: 'grass', x0: 30, x1: 710, y0: 462, y1: 526, n: 22, w: 34, h: 26, colors: ['#4a6e42', '#5d8452'], label: 'hill grass', layer: 5 });
    scatter(els, rng, { kind: 'flower', x0: 40, x1: 700, y0: 476, y1: 524, n: 12, w: 22, h: 34, colors: ['#e86aa8', '#f2b705', '#bfe0ea'], label: 'a night flower', layer: 6 });
    els.push(E('flag', 330, 128, 56, 32, '#2c3a6e', '#ffeec0', 'the observatory flag', { mut: true, layer: 5 }));
    els.push(E('hourglass', 262, 478, 44, 68, '#f2b705', '#5d4630', 'the astronomer’s hourglass', { mut: true, layer: 7 }));
    els.push(E('scroll', 470, 500, 84, 48, '#f3e5c3', '#c63a2e', 'the star scroll', { mut: true, layer: 7 }));
    return els;
  },
};
