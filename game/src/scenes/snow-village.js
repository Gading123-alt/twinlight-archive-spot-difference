// Scene 11 — Snow Village. Every roof white, every window gold,
// and one snowman whose scarf keeps changing its mind.
import { E, row, scatter, building, tree } from '../core/elements.js';

export const snowVillage = {
  id: 'snow-village',
  name: 'Snow Village',
  place: 'the snow village',
  sky: ['#8ab4cc', '#c9dcea', '#f2e8dc'],
  far: '#a8c4d4',
  ground: '#eef2f6',
  horizon: 404,
  caseNames: ['First Snow', 'The Snowman Census', 'Chimneys at Dusk', 'Midnight Sleigh Bells', 'Festival of Snow'],
  build(rng, act) {
    const els = [];
    els.push(E('moon', 104, 84, 74, 74, '#f5ecc8', '#c9dcea', 'the snow moon', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'cloud', x0: 200, x1: 680, y0: 42, y1: 128, n: 6, w: 126, h: 40, colors: ['#ffffff', '#e8eef4'], label: 'a snow cloud', layer: 1 });
    els.push(E('mountain', 620, 322, 300, 190, '#8aa8bc', '#ffffff', 'the snow peak', { layer: 1 }));
    els.push(E('mountain', 110, 346, 260, 150, '#9ab8ca', '#ffffff', 'the west peak', { layer: 1 }));
    building(els, rng, { x: 150, y: 316, w: 140, h: 156, wall: '#a85a4a', roof: '#f2f4f6', label: 'the red cottage', windows: 5, litChance: 0.9, sign: '#31585e', chimney: true, door: '#3f6e5a' });
    building(els, rng, { x: 330, y: 302, w: 128, h: 184, wall: '#7a8a9a', roof: '#eef2f6', label: 'the blue cottage', windows: 6, litChance: 0.9, sign: '#c63a2e', chimney: true });
    building(els, rng, { x: 498, y: 318, w: 124, h: 152, wall: '#c9a87a', roof: '#f7f9fb', label: 'the honey cottage', windows: 5, litChance: 0.9, sign: '#7b4fd0', door: '#c63a2e' });
    building(els, rng, { x: 648, y: 330, w: 116, h: 128, wall: '#8a6a7a', roof: '#f2f4f6', label: 'the plum cottage', windows: 4, litChance: 0.9, chimney: true });
    els.push(E('snowman', 238, 452, 84, 128, '#c63a2e', '#1f9e8f', 'the village snowman', { mut: true, layer: 6 }));
    els.push(E('snowman', 578, 466, 70, 106, '#2f5d8a', '#f2b705', 'the small snowman', { mut: true, layer: 6 }));
    row(els, rng, { kind: 'pine', x0: 52, x1: 700, y: 430, n: 7, w: 64, h: 118, colors: ['#2e5d46'], label: 'a snowy pine', mutEvery: 2, layer: 4 });
    els.push(E('pine', 420, 452, 78, 142, '#356a50', '#5d4028', 'the great pine', { mut: true, layer: 5 }));
    row(els, rng, { kind: 'lamp', x0: 110, x1: 650, y: 440, n: 5, w: 38, h: 84, colors: ['#33302e'], label: 'a snow lamp', mutEvery: 2, litChance: 0.95, layer: 6 });
    els.push(E('bench', 330, 496, 112, 50, '#6e4a2e', '#4a3220', 'the snowy bench', { mut: true, layer: 6 }));
    els.push(E('barrel', 92, 492, 38, 50, '#6e4a2e', '#4a3220', 'a snow barrel', { mut: true, layer: 6 }));
    els.push(E('crate', 676, 496, 46, 42, '#8a6136', '#5d4028', 'a snow crate', { mut: true, layer: 6 }));
    els.push(E('cat', 462, 508, 52, 44, '#f5efe0', '#d8cdb4', 'the snow cat', { mut: true, layer: 7 }));
    els.push(E('bunting', 380, 186, 520, 58, '#c63a2e', '#1f9e8f', 'the village bunting', { mut: true, layer: 5 }));
    row(els, rng, { kind: 'lantern', x0: 140, x1: 620, y: 244, n: 7, w: 30, h: 40, colors: ['#e4572e', '#f2b705', '#18b7c4'], label: 'a village lantern', mutEvery: 2, litChance: 0.95, layer: 6 });
    scatter(els, rng, { kind: 'star', x0: 24, x1: 716, y0: 30, y1: 430, n: 46, w: 11, h: 11, colors: ['#ffffff'], label: 'a snowflake', layer: 7 });
    scatter(els, rng, { kind: 'rock', x0: 40, x1: 700, y0: 500, y1: 530, n: 10, w: 40, h: 24, colors: ['#d8e2ec', '#c9d6e2'], label: 'a snow drift', layer: 6 });
    els.push(E('sled', 150, 500, 104, 56, '#c63a2e', '#8a6136', 'the village sled', { mut: true, layer: 7 }));
    els.push(E('kite', 512, 118, 56, 70, '#2f7fd0', '#e86aa8', 'the winter kite', { mut: true, layer: 5 }));
    return els;
  },
};
