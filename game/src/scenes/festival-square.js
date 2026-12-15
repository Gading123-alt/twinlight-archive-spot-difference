// Scene 9 — Festival Square. Balloons, bunting and a fountain:
// the loudest plate in the archive and the easiest to hide in.
import { E, row, scatter, building, stall, tree } from '../core/elements.js';

export const festivalSquare = {
  id: 'festival-square',
  name: 'Festival Square',
  place: 'the festival square',
  sky: ['#7a3d6e', '#c95a7a', '#f2a86a'],
  far: '#5d3355',
  ground: '#8a6a52',
  horizon: 410,
  caseNames: ['Bunting Day', 'The Balloon Seller', 'A Square Full of Music', 'Fireworks Rehearsal', 'The Grand Festival'],
  build(rng, act) {
    const els = [];
    els.push(E('sun', 370, 92, 80, 80, '#ffb347', '#ef7d1a', 'the festival sun', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'cloud', x0: 60, x1: 680, y0: 40, y1: 130, n: 6, w: 122, h: 40, colors: ['#f7c8d8', '#fdf0d8'], label: 'a festival cloud', layer: 1 });
    scatter(els, rng, { kind: 'balloon', x0: 60, x1: 690, y0: 110, y1: 260, n: 12, w: 44, h: 56, colors: ['#c63a2e', '#f2b705', '#1f9e8f', '#e86aa8', '#2f7fd0'], label: 'a festival balloon', layer: 3 });
    els.push(E('balloon', 150, 196, 58, 74, '#7b4fd0', '#5d3a9e', 'the violet balloon', { mut: true, layer: 5 }));
    els.push(E('balloon', 596, 182, 58, 74, '#18b7c4', '#128a96', 'the teal balloon', { mut: true, layer: 5 }));
    building(els, rng, { x: 104, y: 310, w: 138, h: 168, wall: '#e0b8a8', roof: '#8a4a52', label: 'the guild hall', windows: 5, litChance: 0.8, sign: '#c22e6d', roofKind: 'dome' });
    building(els, rng, { x: 636, y: 310, w: 138, h: 168, wall: '#b8c8d8', roof: '#46607a', label: 'the music hall', windows: 5, litChance: 0.8, sign: '#2f7fd0', chimney: true });
    building(els, rng, { x: 258, y: 330, w: 112, h: 132, wall: '#e8d3a8', roof: '#a85a3a', label: 'the ribbon shop', windows: 4, litChance: 0.8, sign: '#ef7d1a' });
    building(els, rng, { x: 482, y: 330, w: 112, h: 132, wall: '#c8d8b8', roof: '#5d6e52', label: 'the toy shop', windows: 4, litChance: 0.8, sign: '#63b52e' });
    // fountain in the middle
    els.push(E('arch', 370, 392, 150, 120, '#9ab8c4', '#6e8a96', 'the fountain arch', { layer: 4 }));
    els.push(E('wave', 370, 420, 120, 30, '#bfe0ea', '#bfe0ea', 'the fountain spray', { mut: true, layer: 6 }));
    els.push(E('wave', 370, 468, 170, 34, '#8fc6d4', '#8fc6d4', 'the fountain basin', { mut: true, layer: 6 }));
    els.push(E('bell', 370, 322, 52, 66, '#c9973f', '#8a6a2f', 'the festival bell', { mut: true, lit: true, layer: 6 }));
    stall(els, rng, { x: 120, y: 462, w: 124, awning: '#c63a2e', goods: ['#f2b705', '#e86aa8', '#1f9e8f'], label: 'the ribbon stall' });
    stall(els, rng, { x: 620, y: 462, w: 124, awning: '#2f7fd0', goods: ['#ef7d1a', '#f5efe0', '#7b4fd0'], label: 'the toy stall' });
    els.push(E('bunting', 370, 150, 640, 66, '#c63a2e', '#f2b705', 'the square bunting', { mut: true, layer: 5 }));
    els.push(E('bunting', 370, 216, 520, 56, '#1f9e8f', '#e86aa8', 'the lower bunting', { mut: true, layer: 5 }));
    row(els, rng, { kind: 'lantern', x0: 90, x1: 650, y: 272, n: 8, w: 32, h: 42, colors: ['#e4572e', '#f2b705', '#e86aa8'], label: 'a square lantern', mutEvery: 2, litChance: 0.95, layer: 6 });
    tree(els, rng, { x: 216, y: 420, s: 0.9, leaf: '#5d9a52', label: 'the square tree', fruit: '#e86aa8' });
    tree(els, rng, { x: 528, y: 420, s: 0.9, leaf: '#6eaa5e', label: 'the east square tree', fruit: '#f2b705' });
    els.push(E('cat', 300, 506, 52, 44, '#f5efe0', '#d8cdb4', 'the festival cat', { mut: true, layer: 7 }));
    els.push(E('crate', 452, 504, 46, 42, '#a87c4a', '#7a5830', 'a festival crate', { mut: true, layer: 6 }));
    scatter(els, rng, { kind: 'star', x0: 40, x1: 700, y0: 470, y1: 528, n: 20, w: 16, h: 16, colors: ['#f2b705', '#e86aa8', '#1f9e8f', '#ffffff'], label: 'fallen confetti', layer: 7 });
    els.push(E('kite', 250, 104, 60, 74, '#c63a2e', '#f2b705', 'the festival kite', { mut: true, layer: 6 }));
    els.push(E('drum', 512, 500, 56, 52, '#2f7fd0', '#f3e5c3', 'the parade drum', { mut: true, layer: 7 }));
    els.push(E('pinwheel', 206, 492, 54, 54, '#1f9e8f', '#e86aa8', 'the square pinwheel', { mut: true, layer: 7 }));
    return els;
  },
};
