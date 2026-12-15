// Scene 7 — Coral Reef. The one underwater plate in the archive,
// painted by an archivist who swore the turtle posed for it.
import { E, row, scatter } from '../core/elements.js';

export const coralReef = {
  id: 'coral-reef',
  name: 'Coral Reef',
  place: 'the singing coral reef',
  sky: ['#1f6e8a', '#2e8aa8', '#57b8c4'],
  far: '#1a5a72',
  ground: '#d8c49a',
  horizon: 452,
  caseNames: ['Shallow Water', 'The Turtle’s Portrait', 'A School of Lies', 'Midnight Reef', 'Festival of Bubbles'],
  build(rng, act) {
    const els = [];
    // light rays from the surface
    for (let i = 0; i < 6; i++) {
      els.push(E('wave', 90 + i * 116, 60, 92, 26, '#d8f2f4', '#d8f2f4', 'surface light', { layer: 1, alpha: 0.8 }));
    }
    scatter(els, rng, { kind: 'bubble', x0: 30, x1: 710, y0: 60, y1: 420, n: 40, w: 20, h: 20, colors: ['#d8f2f4'], label: 'a bubble', layer: 2 });
    scatter(els, rng, { kind: 'fish', x0: 50, x1: 690, y0: 90, y1: 300, n: 14, w: 52, h: 32, colors: ['#f2b705', '#ef7d1a', '#18b7c4', '#e86aa8'], label: 'a reef fish', layer: 3 });
    els.push(E('fish', 190, 170, 86, 52, '#c22e6d', '#f2b705', 'the magenta fish', { mut: true, layer: 4 }));
    els.push(E('fish', 520, 130, 80, 48, '#2f7fd0', '#f5efe0', 'the blue fish', { mut: true, layer: 4, flip: true }));
    els.push(E('fish', 386, 236, 74, 46, '#63b52e', '#f2b705', 'the green fish', { mut: true, layer: 4 }));
    els.push(E('turtle', 330, 322, 132, 84, '#4a8a6e', '#35604e', 'the old turtle', { mut: true, layer: 5 }));
    els.push(E('turtle', 612, 262, 92, 60, '#57a05a', '#3f7a4a', 'the young turtle', { mut: true, layer: 4, flip: true }));
    // coral gardens along the sand
    els.push(E('coral', 96, 430, 104, 150, '#e86a8a', '#c22e6d', 'the pink coral', { mut: true, layer: 4 }));
    els.push(E('coral', 238, 448, 88, 124, '#ef7d1a', '#c95a1a', 'the orange coral', { mut: true, layer: 4, flip: true }));
    els.push(E('coral', 512, 440, 98, 140, '#7b4fd0', '#5d3a9e', 'the violet coral', { mut: true, layer: 4 }));
    els.push(E('coral', 656, 452, 84, 116, '#e4572e', '#b83a1e', 'the red coral', { mut: true, layer: 4 }));
    els.push(E('anemone', 168, 486, 84, 70, '#e86aa8', '#f2b705', 'the pink anemone', { mut: true, layer: 6 }));
    els.push(E('anemone', 430, 492, 78, 64, '#18b7c4', '#f5efe0', 'the teal anemone', { mut: true, layer: 6 }));
    els.push(E('anemone', 588, 498, 72, 60, '#7b4fd0', '#e86aa8', 'the violet anemone', { mut: true, layer: 6 }));
    els.push(E('rock', 330, 492, 130, 62, '#7a8a8a', '#5d6e6e', 'the reef rock', { mut: true, layer: 5 }));
    els.push(E('anchor', 96, 332, 64, 78, '#4a5a54', '#35423e', 'the sunken anchor', { mut: true, layer: 4 }));
    els.push(E('jar', 668, 368, 52, 70, '#b89468', '#8a6e4a', 'the sunken amphora', { mut: true, layer: 4 }));
    row(els, rng, { kind: 'star', x0: 70, x1: 680, y: 516, n: 7, w: 34, h: 34, colors: ['#ef7d1a', '#e86aa8', '#f2b705'], label: 'a starfish', mutEvery: 2, layer: 7 });
    scatter(els, rng, { kind: 'grass', x0: 30, x1: 710, y0: 452, y1: 512, n: 26, w: 30, h: 52, colors: ['#2e8a6e', '#3fa87e'], label: 'sea grass', layer: 5 });
    scatter(els, rng, { kind: 'bubble', x0: 60, x1: 700, y0: 300, y1: 470, n: 18, w: 26, h: 26, colors: ['#ffffff'], label: 'a rising bubble', layer: 6 });
    els.push(E('key', 250, 300, 76, 42, '#c9973f', '#8a6a2f', 'the sunken brass key', { mut: true, lit: true, layer: 6 }));
    els.push(E('mushroom', 486, 330, 58, 54, '#7b4fd0', '#bfe0ea', 'the glowing reef mushroom', { mut: true, lit: true, layer: 6 }));
    return els;
  },
};
