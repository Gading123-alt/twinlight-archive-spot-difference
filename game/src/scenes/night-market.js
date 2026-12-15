// Scene 2 — Night Market. Lantern strings, food stalls and a moon
// that has seen every forger in the province come and go.
import { E, row, scatter, building, stall } from '../core/elements.js';

export const nightMarket = {
  id: 'night-market',
  name: 'Night Market',
  place: 'the lantern night market',
  sky: ['#1d2a52', '#3d2f5e', '#7a3d5e'],
  far: '#2c2444',
  ground: '#4a3548',
  horizon: 402,
  caseNames: ['Lantern Row', 'Steam and Silk', 'The Ninth Stall', 'Moon over the Market', 'Festival of a Thousand Lights'],
  build(rng, act) {
    const els = [];
    els.push(E('moon', 648, 82, 76, 76, '#f5ecc8', '#3d2f5e', 'the market moon', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'star', x0: 30, x1: 700, y0: 26, y1: 190, n: 34, w: 13, h: 13, colors: ['#ffeec0', '#ffffff', '#ffd98a'], label: 'a star', layer: 1 });
    scatter(els, rng, { kind: 'cloud', x0: 80, x1: 560, y0: 52, y1: 120, n: 4, w: 130, h: 38, colors: ['#4a3d6e', '#5d4a7a'], label: 'a night cloud', layer: 1 });
    building(els, rng, { x: 96, y: 268, w: 130, h: 196, wall: '#6e4a5e', roof: '#3d2a3a', label: 'the tea house', windows: 6, litChance: 0.9, sign: '#c63a2e', roofKind: 'dome' });
    building(els, rng, { x: 252, y: 282, w: 116, h: 168, wall: '#7a5a3a', roof: '#4a3220', label: 'the silk shop', windows: 5, litChance: 0.9, sign: '#1f9e8f', chimney: true });
    building(els, rng, { x: 506, y: 276, w: 124, h: 180, wall: '#5d5a7a', roof: '#38344e', label: 'the spice house', windows: 6, litChance: 0.9, sign: '#f2b705' });
    building(els, rng, { x: 656, y: 286, w: 112, h: 160, wall: '#8a4a52', roof: '#54303a', label: 'the noodle house', windows: 5, litChance: 0.9, sign: '#2f7fd0', door: '#1f9e8f' });
    // lantern strings across the street
    row(els, rng, { kind: 'lantern', x0: 70, x1: 670, y: 168, n: 9, w: 34, h: 44, colors: ['#e4572e', '#f2b705', '#e86aa8', '#1f9e8f'], label: 'a string lantern', mutEvery: 2, litChance: 0.95, layer: 6 });
    row(els, rng, { kind: 'lantern', x0: 110, x1: 630, y: 232, n: 8, w: 30, h: 40, colors: ['#f2b705', '#c22e6d', '#18b7c4', '#ef7d1a'], label: 'a string lantern', mutEvery: 3, litChance: 0.95, layer: 6 });
    els.push(E('bunting', 370, 128, 520, 60, '#e4572e', '#f2b705', 'the market bunting', { mut: true, layer: 5 }));
    // stalls in front
    stall(els, rng, { x: 118, y: 446, w: 132, awning: '#c22e6d', goods: ['#f2b705', '#e4572e', '#63b52e'], label: 'the dumpling stall' });
    stall(els, rng, { x: 298, y: 452, w: 126, awning: '#1f9e8f', goods: ['#e86aa8', '#f5efe0', '#7b4fd0'], label: 'the silk stall' });
    stall(els, rng, { x: 472, y: 446, w: 132, awning: '#ef7d1a', goods: ['#c63a2e', '#f2b705', '#2f7fd0'], label: 'the lantern stall' });
    stall(els, rng, { x: 640, y: 452, w: 120, awning: '#7b4fd0', goods: ['#63b52e', '#e86aa8', '#ffd98a'], label: 'the sweet stall' });
    els.push(E('cat', 386, 506, 54, 46, '#3d3a44', '#2b2830', 'the market cat', { mut: true, layer: 7 }));
    els.push(E('barrel', 212, 502, 38, 50, '#6e4a2e', '#4a3220', 'a market barrel', { mut: true, layer: 6 }));
    els.push(E('crate', 556, 504, 46, 42, '#8a6136', '#5d4028', 'a market crate', { mut: true, layer: 6 }));
    els.push(E('jar', 44, 500, 40, 56, '#1f9e8f', '#f2b705', 'the pickle jar', { mut: true, layer: 6 }));
    els.push(E('umbrella', 384, 356, 96, 44, '#c63a2e', '#f5efe0', 'the red market umbrella', { mut: true, layer: 6 }));
    scatter(els, rng, { kind: 'fruit', x0: 40, x1: 700, y0: 486, y1: 528, n: 14, w: 15, h: 15, colors: ['#f2b705', '#e4572e', '#63b52e'], label: 'spilled fruit', layer: 6 });
    els.push(E('teapot', 486, 500, 58, 46, '#1f9e8f', '#f2b705', 'the market teapot', { mut: true, layer: 7 }));
    els.push(E('drum', 700, 438, 52, 48, '#c63a2e', '#f3e5c3', 'the busker’s drum', { mut: true, layer: 6 }));
    return els;
  },
};
