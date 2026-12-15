// Madame Vellum's marginal notes, one per case: what she noticed
// about the forger's habits in that scene at that hour. Shown in the
// archivist panel when a case opens.

export const CASE_NOTES = {
  harbor: [
    'Dawn forgery smells of salt and hurry. Check the boats first.',
    'Noon on the quay: colours confess, shapes lie. Count the barrels.',
    'Dusk: half the lamps lit. The forger loves a half-lit window.',
    'Deep night harbor. Trust the lighthouse, doubt everything else.',
    'Festival boats, festival bunting — and one flag too proud.',
  ],
  'night-market': [
    'Lantern row: the forger repaints what glows, because glow distracts.',
    'Steam hides small thefts. Look under the awnings.',
    'The ninth stall is never the ninth stall. Count them.',
    'Moonlight makes violet of everything. Patterns hide here.',
    'A thousand lights; the forger needs only one to be wrong.',
  ],
  observatory: [
    'Star charts first: a flipped telescope points at the wrong heaven.',
    'Brass remembers fingerprints. Gears remember being resized.',
    'Comet weather: bright stars are easy to add and easier to miss.',
    'The astronomer sleeps; the forger catalogues in his place.',
    'Falling stars, rising forgeries. Watch the dome.',
  ],
  greenhouse: [
    'Seedlings all look alike, which is exactly the problem.',
    'Orchids: count the pots, then count them again.',
    'Rain on glass blurs edges. The forger counts on your blur.',
    'Midnight pollen: lanterns among leaves, one of them false.',
    'Festival blooms — a patterned awning hides among petals.',
  ],
  'train-station': [
    'The 7:10 leaves on time; the clock may not agree with itself.',
    'Steam and timetables: suitcases multiply when nobody watches.',
    'A suitcase too many is still a forgery, however well packed.',
    'The night train carries one lit window that should be dark.',
    'Festival express: flags, bells, and a cat with an alibi.',
  ],
  'bakery-street': [
    'Warm rolls, cool forger. Check the café tables.',
    'The croissant census never balances. Cakes are the tell.',
    'Flour on the cobbles records every moved crate.',
    'The midnight oven lights one window too many.',
    'Festival of cakes: the cat knows. The cat always knows.',
  ],
  'coral-reef': [
    'Shallow water, deep tricks. Fish flip when startled.',
    'The turtle posed for hours; someone moved its portrait anyway.',
    'A school of lies swims in perfect formation. One fish is extra.',
    'Midnight reef: anemones glow, and so does the forgery.',
    'Festival of bubbles — count the starfish on the sand.',
  ],
  'old-library': [
    'The reading room: shelves forgive nothing. Neither do I.',
    'A book out of place is a confession in cloth binding.',
    'Dust records touch. Marginalia records motive.',
    'Candles at midnight: one flame too many, or one too few.',
    'First editions, festival prices, second-hand forgeries.',
  ],
  'festival-square': [
    'Bunting day: patterns everywhere, which hides the patterned lie.',
    'The balloon seller sells violet and teal. Remember which.',
    'Music covers small sounds; balloons cover small thefts.',
    'Fireworks rehearsal: bright things distract from moved things.',
    'The grand festival. The forger is dressed as confetti.',
  ],
  'desert-camp': [
    'First dune: tents change colour when the light is kind.',
    'The caravan rests; jars and crates do not rest where they were.',
    'A well of stars above, a camp of lanterns below. Compare them.',
    'Midnight oasis: palm shadows point the wrong way when flipped.',
    'Festival of the dunes — even the cactus is flowering suspiciously.',
  ],
  'snow-village': [
    'First snow covers tracks, not forgeries. Check the chimneys.',
    'The snowman census: scarves change, hats wander.',
    'Chimneys at dusk smoke in one plate and sulk in the other.',
    'Midnight sleigh bells: lamps lit, one lamp lying.',
    'Festival of snow — bunting against white is a forger’s canvas.',
  ],
  'clock-tower': [
    'The first bell rings true. The clock face may not.',
    'Gears and pigeons: both turn, only one should.',
    'A minute missing is still a difference. Find where it went.',
    'Midnight, twice: the hour bell keeps the forger’s hours.',
    'Festival of hours — the final plate. Time itself was forged here.',
  ],
};

export function caseNote(sceneId, actIndex) {
  const list = CASE_NOTES[sceneId];
  return list ? list[actIndex % list.length] : '';
}
