// Scene 6 — Bakery Street. Croissants, café tables and a cat who
// has strong opinions about which cake is real.
import { E, row, scatter, building, stall, tree } from '../core/elements.js';

export const bakeryStreet = {
  id: 'bakery-street',
  name: 'Bakery Street',
  place: 'the bakers’ street',
  sky: ['#f2c48d', '#f7dfba', '#fdf0d8'],
  far: '#c9a87a',
  ground: '#a8845e',
  horizon: 408,
  caseNames: ['Warm Rolls', 'The Croissant Census', 'Flour on the Cobbles', 'Midnight Oven', 'Festival of Cakes'],
  build(rng, act) {
    const els = [];
    els.push(E('sun', 92, 82, 78, 78, '#ffb347', '#ff8c42', 'the bakery sun', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'cloud', x0: 200, x1: 680, y0: 40, y1: 128, n: 6, w: 122, h: 40, colors: ['#fff6e8', '#fdf0d8'], label: 'a morning cloud', layer: 1 });
    scatter(els, rng, { kind: 'bird', x0: 220, x1: 660, y0: 110, y1: 210, n: 7, w: 32, h: 21, colors: ['#8a6a4a', '#b89468'], label: 'a street sparrow', layer: 2 });
    building(els, rng, { x: 118, y: 286, w: 150, h: 196, wall: '#e8c39a', roof: '#a85a3a', label: 'the corner bakery', windows: 6, litChance: act.litChance, sign: '#c63a2e', chimney: true, door: '#7a4a22' });
    building(els, rng, { x: 292, y: 302, w: 124, h: 164, wall: '#d9a8a0', roof: '#8a4a52', label: 'the jam shop', windows: 5, litChance: act.litChance, sign: '#c22e6d' });
    building(els, rng, { x: 446, y: 290, w: 132, h: 188, wall: '#b8c4a8', roof: '#5d6e52', label: 'the flour mill shop', windows: 6, litChance: act.litChance, sign: '#3f7a4a', chimney: true });
    building(els, rng, { x: 604, y: 304, w: 128, h: 160, wall: '#e0cfa8', roof: '#7a5a3a', label: 'the café', windows: 5, litChance: act.litChance, sign: '#2f5d8a', door: '#31585e' });
    els.push(E('windmill', 706, 252, 110, 190, '#e8dcc0', '#f5efe0', 'the street windmill', { mut: true, layer: 2 }));
    // café tables with cakes and cups
    els.push(E('table', 150, 462, 104, 76, '#f5efe0', '#c22e6d', 'the first café table', { mut: true, lit: act.litChance > 0.5, layer: 6 }));
    els.push(E('table', 372, 470, 104, 76, '#f5efe0', '#1f9e8f', 'the second café table', { mut: true, layer: 6 }));
    els.push(E('table', 586, 462, 104, 76, '#f5efe0', '#f2b705', 'the third café table', { mut: true, lit: act.litChance > 0.6, layer: 6 }));
    els.push(E('cake', 258, 452, 76, 62, '#f7dfba', '#e86aa8', 'the strawberry cake', { mut: true, layer: 7 }));
    els.push(E('cake', 486, 458, 70, 58, '#8a5a3a', '#f5efe0', 'the chocolate cake', { mut: true, layer: 7 }));
    els.push(E('cup', 322, 500, 40, 44, '#c63a2e', '#f5efe0', 'the red coffee cup', { mut: true, layer: 7 }));
    els.push(E('cup', 656, 498, 40, 44, '#2f7fd0', '#f5efe0', 'the blue coffee cup', { mut: true, layer: 7 }));
    stall(els, rng, { x: 66, y: 452, w: 104, awning: '#ef7d1a', goods: ['#f2b705', '#e8c39a', '#c63a2e'], label: 'the bread stall' });
    els.push(E('barrel', 700, 470, 38, 50, '#7a5230', '#54371e', 'the flour barrel', { mut: true, layer: 6 }));
    els.push(E('crate', 212, 502, 46, 42, '#a87c4a', '#7a5830', 'a bread crate', { mut: true, layer: 6 }));
    els.push(E('cat', 438, 506, 52, 44, '#e8a86a', '#c97e42', 'the bakery cat', { mut: true, layer: 7 }));
    tree(els, rng, { x: 352, y: 392, s: 0.82, leaf: '#6e9a52', label: 'the street tree', fruit: '#e4572e' });
    row(els, rng, { kind: 'lamp', x0: 120, x1: 640, y: 416, n: 4, w: 38, h: 84, colors: ['#4a3a2a'], label: 'a street lamp', mutEvery: 2, litChance: act.litChance, layer: 5 });
    els.push(E('bunting', 380, 168, 520, 58, '#ef7d1a', '#c63a2e', 'the street bunting', { mut: true, layer: 5 }));
    row(els, rng, { kind: 'flower', x0: 60, x1: 690, y: 520, n: 11, w: 26, h: 40, colors: ['#e86aa8', '#f2b705', '#ffffff'], label: 'a cobble flower', mutEvery: 4, layer: 7 });
    els.push(E('teapot', 150, 402, 60, 48, '#c22e6d', '#f5efe0', 'the café teapot', { mut: true, layer: 7 }));
    els.push(E('pinwheel', 540, 404, 54, 54, '#ef7d1a', '#f2b705', 'the bakery pinwheel', { mut: true, layer: 7 }));
    return els;
  },
};
