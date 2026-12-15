// Scene 5 — Train Station. Steam, suitcases and a clock that the
// forger keeps resetting to a different hour.
import { E, row, scatter, building } from '../core/elements.js';

export const trainStation = {
  id: 'train-station',
  name: 'Train Station',
  place: 'the little mountain station',
  sky: ['#8ab4cc', '#d8e2d8', '#f2dfba'],
  far: '#6e8a96',
  ground: '#6b6259',
  horizon: 396,
  caseNames: ['The 7:10 to the Valley', 'Steam and Timetables', 'A Suitcase Too Many', 'The Night Train', 'Festival Express'],
  build(rng, act) {
    const els = [];
    els.push(E('sun', 660, 80, 72, 72, '#ffd98a', '#ffb347', 'the station sun', { mut: true, layer: 1 }));
    scatter(els, rng, { kind: 'cloud', x0: 60, x1: 560, y0: 42, y1: 132, n: 6, w: 126, h: 40, colors: ['#ffffff', '#e8eef0'], label: 'a station cloud', layer: 1 });
    els.push(E('mountain', 120, 318, 320, 200, '#7a8fa0', '#f2f4f6', 'the station peak', { layer: 1 }));
    els.push(E('mountain', 640, 332, 280, 168, '#8aa2b0', '#ffffff', 'the east peak', { layer: 1 }));
    // station house with clock tower
    building(els, rng, { x: 196, y: 300, w: 210, h: 168, wall: '#c9a87a', roof: '#7a4a32', label: 'the station house', windows: 6, litChance: act.litChance, sign: '#31585e', chimney: true });
    els.push(E('tower', 196, 196, 84, 150, '#b89468', '#8a6e4a', 'the clock tower', { mut: true, layer: 3 }));
    els.push(E('clockface', 196, 168, 62, 62, '#f3e5c3', '#8a6a2f', 'the station clock', { mut: true, lit: act.litChance > 0.4, layer: 5 }));
    els.push(E('dome', 196, 106, 92, 54, '#5d7a6e', '#46604e', 'the tower cap', { mut: true, layer: 4 }));
    building(els, rng, { x: 620, y: 326, w: 132, h: 128, wall: '#a89a86', roof: '#5d5244', label: 'the goods shed', windows: 4, litChance: act.litChance, sign: '#a83a32' });
    // platform canopy
    els.push(E('awning', 430, 300, 340, 46, '#31585e', '#f3e5c3', 'the platform canopy', { mut: true, layer: 5 }));
    row(els, rng, { kind: 'lamp', x0: 300, x1: 580, y: 386, n: 4, w: 38, h: 84, colors: ['#33302e'], label: 'a platform lamp', mutEvery: 1, litChance: act.litChance, layer: 6 });
    // the train itself
    els.push(E('train', 420, 448, 430, 104, '#8a3a32', '#f2b705', 'the valley train', { mut: true, lit: act.litChance > 0.35, layer: 5 }));
    els.push(E('train', 118, 462, 190, 84, '#31585e', '#e4572e', 'the shunting engine', { mut: true, lit: act.litChance > 0.5, layer: 5 }));
    scatter(els, rng, { kind: 'cloud', x0: 90, x1: 300, y0: 356, y1: 404, n: 6, w: 74, h: 30, colors: ['#ffffff', '#eef2f2'], label: 'a puff of steam', layer: 6 });
    // luggage and platform life
    els.push(E('suitcase', 300, 392, 62, 46, '#8a5a3a', '#5d3a22', 'the brown suitcase', { mut: true, layer: 7 }));
    els.push(E('suitcase', 560, 394, 56, 42, '#31585e', '#f2b705', 'the blue suitcase', { mut: true, layer: 7 }));
    els.push(E('crate', 648, 398, 48, 44, '#a87c4a', '#7a5830', 'a freight crate', { mut: true, layer: 6 }));
    els.push(E('barrel', 84, 400, 38, 50, '#6e4a2e', '#4a3220', 'a station barrel', { mut: true, layer: 6 }));
    els.push(E('bench', 430, 392, 116, 50, '#5d4630', '#3d2c18', 'the platform bench', { mut: true, layer: 6 }));
    els.push(E('bell', 512, 352, 44, 56, '#c9973f', '#8a6a2f', 'the departure bell', { mut: true, lit: act.litChance > 0.5, layer: 7 }));
    els.push(E('cat', 238, 404, 50, 42, '#8a8f96', '#6e7278', 'the station cat', { mut: true, layer: 7 }));
    row(els, rng, { kind: 'flag', x0: 330, x1: 540, y: 246, n: 3, w: 48, h: 28, colors: ['#c63a2e', '#1f9e8f', '#f2b705'], label: 'a platform flag', mutEvery: 1, layer: 6 });
    scatter(els, rng, { kind: 'grass', x0: 30, x1: 710, y0: 504, y1: 530, n: 18, w: 34, h: 24, colors: ['#7a8a5a', '#8a9a68'], label: 'trackside grass', layer: 6 });
    els.push(E('key', 356, 356, 72, 40, '#c9973f', '#8a6a2f', 'the stationmaster’s key', { mut: true, lit: act.litChance > 0.5, layer: 7 }));
    els.push(E('scroll', 614, 356, 80, 46, '#f3e5c3', '#31585e', 'the timetable scroll', { mut: true, layer: 7 }));
    return els;
  },
};
