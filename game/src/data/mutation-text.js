// How the case file words each of the nine forgeries. The description
// is written from the element's own label, so the found list reads like
// a detective's notebook rather than a debug log.

export const MUTATION_KINDS = [
  'recolor', 'remove', 'add', 'resize', 'flip', 'move', 'count', 'pattern', 'light',
];

export const MUTATION_NAMES = {
  recolor: 'Repainted',
  remove: 'Stolen away',
  add: 'Smuggled in',
  resize: 'Wrong size',
  flip: 'Turned around',
  move: 'Moved',
  count: 'One too many',
  pattern: 'Patterned',
  light: 'Light tampered',
};

const TEMPLATES = {
  recolor: [
    (label) => `${cap(label)} was repainted in a forger’s pigment.`,
    (label) => `Someone repainted ${label} and hoped the lantern would not notice.`,
    (label) => `${cap(label)} wears a colour it never owned.`,
  ],
  remove: [
    (label) => `${cap(label)} is missing from the twin.`,
    (label) => `The forger stole ${label} clean out of the painting.`,
    (label) => `Where ${label} should be, there is only background.`,
  ],
  add: [
    (label) => `An extra ${stripThe(label)} was smuggled into the twin.`,
    (label) => `${cap(label)} appears twice — the second one is the forgery.`,
    (label) => `The twin gained ${label} that the original never had.`,
  ],
  resize: [
    (label) => `${cap(label)} is the wrong size in the twin.`,
    (label) => `The forger scaled ${label} and broke the perspective.`,
    (label) => `${cap(label)} grew (or shrank) between the two plates.`,
  ],
  flip: [
    (label) => `${cap(label)} faces the other way in the twin.`,
    (label) => `Someone turned ${label} around like a page.`,
    (label) => `${cap(label)} is mirrored — a classic forger’s slip.`,
  ],
  move: [
    (label) => `${cap(label)} has shifted from its true place.`,
    (label) => `The forger nudged ${label} and left the shadow behind.`,
    (label) => `${cap(label)} sits a hand’s breadth from where it belongs.`,
  ],
  count: [
    (label) => `There is one ${stripThe(label)} too many in the twin.`,
    (label) => `Count again: ${label} has a twin of its own.`,
    (label) => `The forger could not resist adding another ${stripThe(label)}.`,
  ],
  pattern: [
    (label) => `${cap(label)} gained a pattern it never wore.`,
    (label) => `Stripes and dots: ${label} was dressed up by the forger.`,
    (label) => `${cap(label)} is patterned in the twin, plain in the truth.`,
  ],
  light: [
    (label) => `The light of ${label} was tampered with.`,
    (label) => `${cap(label)} burns in one plate and sleeps in the other.`,
    (label) => `Someone snuffed (or lit) ${label} between the twins.`,
  ],
};

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function stripThe(s) { return s.replace(/^the /, '').replace(/^a /, '').replace(/^an /, ''); }

export function describeMutation(kind, label, rng) {
  const list = TEMPLATES[kind] || TEMPLATES.recolor;
  return rng.pick(list)(label);
}
