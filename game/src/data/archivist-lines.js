// Madame Vellum, the archivist. She remembers every miss and every
// hint, grouped by the kind of scene you were looking at, and she is
// not shy about mentioning it. Lines are keyed by situation; the game
// picks one deterministically from the case seed plus a counter.

export const ARCHIVIST = {
  name: 'Madame Vellum',
  title: 'Keeper of the Twinlight Archive',

  greet: [
    'Two paintings, one truth. Your lantern oil is time, hints and score — spend it like it matters.',
    'Mind the oil, detective. Every second, every wrong tap and every hint burns the same flame.',
    'The forger worked all night. Fortunately, so did I. Begin when ready.',
    'Left plate: the truth. Right plate: the lie. Or was it the other way? Check both.',
  ],
  found: [
    'There. The forger flinches somewhere.',
    'Clean catch. The oil thanks you.',
    'Yes — that one never belonged.',
    'Marked and filed. Keep the flame steady.',
    'The archive approves of your eyes.',
  ],
  foundCombo: [
    'A streak! The lantern burns brighter for it.',
    'Combo climbing — the forger is losing the thread.',
    'Again and again. Madame Vellum is almost smiling.',
  ],
  miss: [
    'That was honest paint. The oil paid for it.',
    'No — that detail is innocent. The flame is not.',
    'A wrong tap burns oil, detective. Look longer, tap once.',
    'The painting forgives you. The lantern does not.',
  ],
  hint: [
    'A hint, then. Watch the ring shrink — oil well spent, if you are quick.',
    'I will narrow the search. The flame will narrow with it.',
    'There, within the ring. Do not make me regret the oil.',
  ],
  complete: [
    'Case closed. Both plates agree again, and so do we.',
    'Every forgery found. The archive sleeps a little easier.',
    'Filed under: solved. Your lantern earned its keep.',
  ],
  failed: [
    'The oil is gone and the case goes cold. We relight and return.',
    'Darkness wins this round. The paintings will keep.',
    'Out of flame, out of time. Even I cannot read in the dark.',
  ],
  lowOil: [
    'The flame is guttering — find something, quickly.',
    'Oil low. Hints are a luxury you no longer own.',
    'Careful: the lantern is counting your heartbeats now.',
  ],
  // Memory lines: {scene} and {n} are filled from the archivist's log.
  rememberMiss: [
    'You missed {n} honest details in {scene} before. I kept count.',
    '{scene} again — last time it cost you {n} wrong taps.',
    'Careful in {scene}: your record there is {n} misses deep.',
  ],
  rememberHint: [
    'You leaned on my hints {n} times in {scene}. The oil remembers.',
    '{scene} has taken {n} hints from you already. Earn this one.',
  ],
  rememberClean: [
    'You have never missed in {scene}. Do not start tonight.',
    '{scene} respects you. Your record there is spotless.',
  ],
  blitz: [
    'Blitz rules: ninety seconds, case after case. Oil is score here, speed is everything.',
    'The clock is the lantern now. Chain the cases, feed the flame.',
  ],
  zen: [
    'Zen rules: no drain, no hurry. The paintings and you, for as long as it takes.',
    'A quiet case. The lantern burns without counting.',
  ],
  pause: [
    'Paused. Even archivists blink.',
    'The flame holds its breath.',
  ],
};

export function pickLine(list, seed) {
  return list[Math.abs(seed) % list.length];
}
