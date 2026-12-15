// The campaign: 12 painted scenes revisited across 5 acts = 60 cases.
// Cases run act by act, so the same harbor returns at noon, dusk, deep
// night and festival light, each time with more forgeries hidden in it.
// Differences per case rise from 5 in the first case to 12 in the last.

import { ACTS } from './palette.js';
import { harbor } from '../scenes/harbor.js';
import { nightMarket } from '../scenes/night-market.js';
import { observatory } from '../scenes/observatory.js';
import { greenhouse } from '../scenes/greenhouse.js';
import { trainStation } from '../scenes/train-station.js';
import { bakeryStreet } from '../scenes/bakery-street.js';
import { coralReef } from '../scenes/coral-reef.js';
import { oldLibrary } from '../scenes/old-library.js';
import { festivalSquare } from '../scenes/festival-square.js';
import { desertCamp } from '../scenes/desert-camp.js';
import { snowVillage } from '../scenes/snow-village.js';
import { clockTower } from '../scenes/clock-tower.js';

export const SCENES = [
  harbor, nightMarket, observatory, greenhouse, trainStation, bakeryStreet,
  coralReef, oldLibrary, festivalSquare, desertCamp, snowVillage, clockTower,
];

export function diffsForCase(index) {
  // 5 in case 1 rising smoothly to 12 in case 60.
  return 5 + Math.round((index * 7) / 59);
}

export const CASES = [];
for (let act = 0; act < ACTS.length; act++) {
  for (let s = 0; s < SCENES.length; s++) {
    const index = act * SCENES.length + s;
    const scene = SCENES[s];
    CASES.push({
      index,
      number: index + 1,
      scene,
      act: ACTS[act],
      actIndex: act,
      title: scene.caseNames[act],
      diffs: diffsForCase(index),
      seed: `twinlight-case-${index + 1}-${scene.id}-${ACTS[act].id}`,
    });
  }
}

export const TOTAL_DIFFS = CASES.reduce((sum, c) => sum + c.diffs, 0);

// Blitz chains random cases against a 90-second lantern; Zen is a
// single unhurried case with no oil drain at all.
export const MODES = {
  campaign: { id: 'campaign', name: 'Campaign', blurb: '60 cases · 12 scenes · 5 acts' },
  blitz: { id: 'blitz', name: 'Blitz', blurb: '90 seconds · chained cases · oil is score' },
  zen: { id: 'zen', name: 'Zen', blurb: 'No oil drain · no hurry · just the paintings' },
};
