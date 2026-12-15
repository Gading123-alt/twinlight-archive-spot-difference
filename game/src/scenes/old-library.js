// Scene 8 — Old Library. Shelves to the ceiling, a globe, candles
// and at least one book that was not there yesterday.
import { E, row, scatter, building } from '../core/elements.js';

export const oldLibrary = {
  id: 'old-library',
  name: 'Old Library',
  place: 'the old library reading room',
  sky: ['#4a3826', '#5d4630', '#7a5f42'],
  far: '#3d2c1c',
  ground: '#5d4028',
  horizon: 438,
  caseNames: ['The Reading Room', 'A Book Out of Place', 'Dust and Marginalia', 'Candles at Midnight', 'Festival of First Editions'],
  build(rng, act) {
    const els = [];
    // tall arched windows with light
    for (const x of [128, 370, 612]) {
      els.push(E('arch', x, 196, 128, 252, '#6e5638', '#4a3826', 'a library arch', { layer: 1 }));
      els.push(E('window', x, 168, 62, 150, '#ffd98a', '#4a3826', 'a tall library window',
        { mut: true, lit: act.litChance > 0.25, layer: 2 }));
    }
    els.push(E('clockface', 370, 74, 74, 74, '#f3e5c3', '#8a6a2f', 'the library clock', { mut: true, lit: act.litChance > 0.5, layer: 4 }));
    // bookcases
    els.push(E('shelf', 92, 330, 150, 230, '#6e4a2e', '#4a3220', 'the west bookcase', { mut: true, layer: 3 }));
    els.push(E('shelf', 262, 344, 140, 202, '#7a5230', '#54371e', 'the history bookcase', { mut: true, layer: 3 }));
    els.push(E('shelf', 478, 344, 140, 202, '#654628', '#46301a', 'the atlas bookcase', { mut: true, layer: 3 }));
    els.push(E('shelf', 648, 330, 150, 230, '#75502e', '#50361e', 'the east bookcase', { mut: true, layer: 3 }));
    // reading tables and their clutter
    els.push(E('table', 196, 478, 150, 84, '#7a5230', '#c63a2e', 'the west reading table', { mut: true, lit: true, layer: 6 }));
    els.push(E('table', 540, 478, 150, 84, '#7a5230', '#1f9e8f', 'the east reading table', { mut: true, lit: act.litChance > 0.4, layer: 6 }));
    els.push(E('globe', 370, 452, 84, 110, '#c9a87a', '#8a6e4a', 'the antique globe', { mut: true, layer: 6 }));
    els.push(E('book', 128, 452, 54, 68, '#a83a32', '#f3e5c3', 'the red first edition', { mut: true, layer: 7 }));
    els.push(E('book', 612, 452, 54, 68, '#2f5d8a', '#f3e5c3', 'the blue first edition', { mut: true, layer: 7 }));
    els.push(E('candle', 282, 466, 36, 60, '#f5efe0', '#c9973f', 'the west candle', { mut: true, lit: true, layer: 7 }));
    els.push(E('candle', 462, 466, 36, 60, '#f5efe0', '#c9973f', 'the east candle', { mut: true, lit: act.litChance > 0.3, layer: 7 }));
    els.push(E('cup', 330, 502, 40, 44, '#31585e', '#f3e5c3', 'the librarian’s cup', { mut: true, layer: 7 }));
    els.push(E('cat', 452, 508, 54, 46, '#4a4038', '#332c26', 'the library cat', { mut: true, layer: 7 }));
    els.push(E('bench', 370, 522, 150, 44, '#5d4028', '#3d2c18', 'the reading bench', { mut: true, layer: 6 }));
    row(els, rng, { kind: 'lantern', x0: 110, x1: 630, y: 108, n: 6, w: 32, h: 42, colors: ['#c9973f', '#e4572e'], label: 'a reading lantern', mutEvery: 2, litChance: 0.9, layer: 6 });
    scatter(els, rng, { kind: 'book', x0: 50, x1: 700, y0: 500, y1: 528, n: 8, w: 34, h: 44, colors: ['#a83a32', '#2f5d8a', '#3f7a4a', '#c9973f'], label: 'a fallen book', layer: 6 });
    els.push(E('gear', 92, 96, 58, 58, '#c9973f', '#5d4630', 'the clockwork gear', { mut: true, layer: 4 }));
    els.push(E('bell', 652, 96, 48, 60, '#c9973f', '#8a6a2f', 'the closing bell', { mut: true, lit: act.litChance > 0.5, layer: 4 }));
    els.push(E('hourglass', 196, 404, 42, 64, '#e8c39a', '#5d4630', 'the reading hourglass', { mut: true, layer: 7 }));
    els.push(E('key', 548, 404, 70, 38, '#c9973f', '#8a6a2f', 'the archive key', { mut: true, lit: true, layer: 7 }));
    els.push(E('scroll', 370, 330, 88, 50, '#f3e5c3', '#7b4fd0', 'the forbidden scroll', { mut: true, layer: 5 }));
    return els;
  },
};
