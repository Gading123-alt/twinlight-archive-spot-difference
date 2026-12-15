// Scene 4 — Greenhouse. Glass, orchids and watering cans; a scene
// where removing one plant among many is the forger's quiet joke.
import { E, row, scatter, building, tree } from '../core/elements.js';

export const greenhouse = {
  id: 'greenhouse',
  name: 'Greenhouse',
  place: 'the royal greenhouse',
  sky: ['#a8d4c9', '#d8ecd8', '#f2ecd0'],
  far: '#7aa88a',
  ground: '#5d8452',
  horizon: 404,
  caseNames: ['Seedlings', 'The Orchid Bench', 'Rain on Glass', 'Midnight Pollen', 'Festival of Blooms'],
  build(rng, act) {
    const els = [];
    els.push(E('sun', 96, 84, 76, 76, '#ffd98a', '#ffb347', 'the greenhouse sun', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'cloud', x0: 180, x1: 680, y0: 40, y1: 130, n: 6, w: 124, h: 40, colors: ['#ffffff', '#eef6ea'], label: 'a garden cloud', layer: 1 });
    scatter(els, rng, { kind: 'bird', x0: 240, x1: 680, y0: 90, y1: 200, n: 6, w: 32, h: 21, colors: ['#e86aa8', '#2f7fd0', '#f2b705'], label: 'a garden bird', layer: 2 });
    // the great glasshouse
    els.push(E('glasshouse', 330, 292, 380, 248, '#bfe0d8', '#3f6e5a', 'the great glasshouse', { mut: true, lit: act.litChance > 0.5, layer: 3 }));
    els.push(E('glasshouse', 620, 330, 176, 168, '#a8d4c9', '#35604e', 'the fern house', { mut: true, layer: 3 }));
    building(els, rng, { x: 92, y: 352, w: 104, h: 112, wall: '#d9c39a', roof: '#8a5a3a', label: 'the potting shed', windows: 3, litChance: act.litChance, sign: '#3f7a4a', chimney: true });
    // inside and around: plants everywhere
    row(els, rng, { kind: 'plant', x0: 190, x1: 470, y: 428, n: 6, w: 52, h: 76, colors: ['#3f7a4a', '#57a05a', '#2e5d3a'], label: 'a potted fern', mutEvery: 2, layer: 5 });
    row(els, rng, { kind: 'flower', x0: 60, x1: 700, y: 478, n: 13, w: 30, h: 48, colors: ['#e86aa8', '#c22e6d', '#f2b705', '#7b4fd0'], label: 'a greenhouse flower', mutEvery: 3, layer: 6 });
    scatter(els, rng, { kind: 'flower', x0: 40, x1: 710, y0: 496, y1: 530, n: 16, w: 24, h: 38, colors: ['#ef7d1a', '#e86aa8', '#ffffff', '#f2b705'], label: 'a border flower', layer: 6 });
    tree(els, rng, { x: 688, y: 386, s: 1.0, leaf: '#57a05a', label: 'the lemon tree', fruit: '#f2b705' });
    tree(els, rng, { x: 160, y: 300, s: 0.8, leaf: '#3f7a4a', label: 'the fig tree', fruit: '#7b4fd0' });
    els.push(E('jar', 540, 462, 44, 60, '#c96a3a', '#f3e5c3', 'the terracotta jar', { mut: true, layer: 6 }));
    els.push(E('barrel', 600, 466, 40, 52, '#6e8a5a', '#4a6240', 'the rain barrel', { mut: true, layer: 6 }));
    els.push(E('cat', 452, 500, 54, 46, '#f5efe0', '#d8cdb4', 'the greenhouse cat', { mut: true, layer: 7 }));
    els.push(E('bench', 252, 496, 118, 52, '#7a5230', '#54371e', 'the garden bench', { mut: true, layer: 6 }));
    els.push(E('umbrella', 118, 452, 92, 44, '#57a05a', '#f5efe0', 'the garden umbrella', { mut: true, layer: 6 }));
    row(els, rng, { kind: 'lantern', x0: 200, x1: 560, y: 196, n: 6, w: 30, h: 40, colors: ['#f2b705', '#e86aa8', '#63b52e'], label: 'a glasshouse lantern', mutEvery: 2, litChance: act.litChance, layer: 6 });
    scatter(els, rng, { kind: 'grass', x0: 30, x1: 710, y0: 452, y1: 528, n: 24, w: 36, h: 28, colors: ['#57a05a', '#6eb86a'], label: 'lawn grass', layer: 5 });
    els.push(E('bunting', 380, 140, 420, 56, '#57a05a', '#f2b705', 'the garden bunting', { mut: true, layer: 4 }));
    els.push(E('mushroom', 336, 486, 62, 58, '#c63a2e', '#f5efe0', 'the red toadstool', { mut: true, lit: act.litChance > 0.6, layer: 7 }));
    els.push(E('pinwheel', 648, 452, 56, 56, '#e86aa8', '#f2b705', 'the garden pinwheel', { mut: true, layer: 7 }));
    return els;
  },
};
