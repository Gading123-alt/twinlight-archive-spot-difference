// Scene 12 — Clock Tower. Gears, bells and the tallest plate in
// the archive; the final cases live here, where time itself is forged.
import { E, row, scatter, building, tree } from '../core/elements.js';

export const clockTower = {
  id: 'clock-tower',
  name: 'Clock Tower',
  place: 'the great clock tower square',
  sky: ['#3d3a6e', '#7a5a8a', '#e8a86a'],
  far: '#4a4266',
  ground: '#5d5248',
  horizon: 420,
  caseNames: ['The First Bell', 'Gears and Pigeons', 'A Minute Missing', 'Midnight, Twice', 'Festival of Hours'],
  build(rng, act) {
    const els = [];
    els.push(E('moon', 660, 80, 72, 72, '#f5ecc8', '#7a5a8a', 'the tower moon', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'star', x0: 24, x1: 620, y0: 24, y1: 190, n: 36, w: 12, h: 12, colors: ['#ffffff', '#ffeec0'], label: 'a star', layer: 1 });
    scatter(els, rng, { kind: 'cloud', x0: 60, x1: 560, y0: 52, y1: 140, n: 5, w: 124, h: 38, colors: ['#6e5a8a', '#8a6e9a'], label: 'a dusk cloud', layer: 1 });
    scatter(els, rng, { kind: 'bird', x0: 80, x1: 660, y0: 120, y1: 260, n: 9, w: 32, h: 21, colors: ['#8a8f9a', '#b8bcc4'], label: 'a tower pigeon', layer: 3 });
    // the tower itself
    els.push(E('tower', 370, 300, 150, 330, '#9a8a76', '#7a6c58', 'the great clock tower', { mut: true, layer: 3 }));
    els.push(E('clockface', 370, 196, 104, 104, '#f3e5c3', '#8a6a2f', 'the great clock face', { mut: true, lit: true, layer: 6 }));
    els.push(E('dome', 370, 112, 128, 72, '#46606e', '#354a56', 'the tower dome', { mut: true, layer: 4 }));
    els.push(E('bell', 370, 292, 56, 70, '#c9973f', '#8a6a2f', 'the hour bell', { mut: true, lit: act.litChance > 0.4, layer: 6 }));
    els.push(E('door', 370, 438, 46, 72, '#5d3a22', '#3d2415', 'the tower door', { mut: true, lit: true, layer: 6 }));
    els.push(E('window', 370, 362, 30, 40, '#ffd98a', '#5a4632', 'a tower window', { mut: true, lit: true, layer: 6 }));
    els.push(E('gear', 292, 300, 62, 62, '#c9973f', '#5d4630', 'the west gear', { mut: true, layer: 5 }));
    els.push(E('gear', 452, 316, 54, 54, '#b8843f', '#5d4630', 'the east gear', { mut: true, layer: 5 }));
    building(els, rng, { x: 118, y: 340, w: 150, h: 164, wall: '#a87a68', roof: '#6e4638', label: 'the watchmaker shop', windows: 5, litChance: 0.85, sign: '#c9973f', chimney: true });
    building(els, rng, { x: 626, y: 340, w: 150, h: 164, wall: '#7a8a96', roof: '#4a5a66', label: 'the bell foundery', windows: 5, litChance: 0.85, sign: '#2f7fd0', door: '#7b4fd0' });
    building(els, rng, { x: 238, y: 386, w: 104, h: 96, wall: '#c9b08a', roof: '#8a6e4a', label: 'the gear shop', windows: 3, litChance: 0.85, sign: '#3f7a4a' });
    building(els, rng, { x: 512, y: 386, w: 104, h: 96, wall: '#b8a0b8', roof: '#6e5a72', label: 'the hourglass shop', windows: 3, litChance: 0.85, sign: '#c22e6d' });
    row(els, rng, { kind: 'lamp', x0: 80, x1: 670, y: 462, n: 6, w: 38, h: 84, colors: ['#2e2a26'], label: 'a square lamp', mutEvery: 2, litChance: 0.95, layer: 6 });
    els.push(E('bench', 196, 500, 112, 50, '#5d4630', '#3d2c18', 'the tower bench', { mut: true, layer: 6 }));
    els.push(E('bench', 556, 500, 112, 50, '#5d4630', '#3d2c18', 'the east bench', { mut: true, layer: 6 }));
    els.push(E('cat', 370, 512, 52, 44, '#3d3a44', '#2b2830', 'the tower cat', { mut: true, layer: 7 }));
    tree(els, rng, { x: 56, y: 436, s: 0.88, leaf: '#4a6e52', label: 'the west square tree' });
    tree(els, rng, { x: 692, y: 436, s: 0.88, leaf: '#527a5a', label: 'the east square tree' });
    els.push(E('bunting', 370, 160, 600, 60, '#c9973f', '#7b4fd0', 'the tower bunting', { mut: true, layer: 5 }));
    row(els, rng, { kind: 'lantern', x0: 110, x1: 630, y: 246, n: 7, w: 30, h: 40, colors: ['#f2b705', '#e4572e', '#e86aa8'], label: 'a tower lantern', mutEvery: 2, litChance: 0.95, layer: 6 });
    scatter(els, rng, { kind: 'flower', x0: 50, x1: 700, y0: 500, y1: 530, n: 12, w: 24, h: 38, colors: ['#e86aa8', '#f2b705', '#ffffff'], label: 'a square flower', layer: 7 });
    els.push(E('hourglass', 118, 466, 44, 68, '#f2b705', '#5d4630', 'the tower hourglass', { mut: true, layer: 7 }));
    els.push(E('key', 626, 466, 72, 40, '#c9973f', '#8a6a2f', 'the tower key', { mut: true, lit: true, layer: 7 }));
    return els;
  },
};
