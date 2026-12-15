// TWINLIGHT ARCHIVE — lantern oil is time, hints and score.
//
// A spot-the-difference detective game. Two procedural paintings hang
// side by side; the right twin carries 5–12 forgeries from nine kinds
// of tampering. One resource runs everything: lantern oil drains with
// time, a wrong tap burns 7, a hint burns 10, and every find pours
// oil back with combo interest. Madame Vellum the archivist remembers
// your misses and hints per scene and says so.
//
// Modes: Campaign (60 cases = 12 scenes × 5 acts), Blitz (90-second
// chained cases), Zen (no drain). Keyboard + mouse throughout, a
// synchronised magnifier, a keyboard reticle, and an autopilot (A)
// that plays a whole case hands-free for cold-play verification.

import { CASES, SCENES, MODES } from './core/cases.js';
import { ACTS } from './core/palette.js';
import { makeRng, clamp, dist2 } from './core/rng.js';
import { paintPanel, PANEL_W, PANEL_H } from './core/paint.js';
import { forgeTwin } from './core/mutations.js';
import { ArchiveAudio } from './core/audio.js';
import { loadProgress, saveProgress, memoryFor } from './core/storage.js';
import { ARCHIVIST, pickLine } from './data/archivist-lines.js';
import { caseNote } from './data/case-notes.js';
import {
  VIEW_W, VIEW_H, LEFT_PANEL, RIGHT_PANEL,
  drawRoom, drawHUD, drawPanels, drawDesk, drawMenu, drawBanner,
} from './core/render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);
const audio = new ArchiveAudio();

const state = {
  screen: 'menu', // menu | play | complete | failed | paused
  mode: 'campaign',
  modeName: 'Campaign',
  menuSel: 0,
  caseDef: CASES[0],
  diffs: [],
  leftCanvas: null,
  rightCanvas: null,
  oil: 100,
  combo: 0,
  bestCombo: 0,
  score: 0,
  misses: 0,
  hintsUsed: 0,
  elapsed: 0,
  timeLeft: 90,
  blitzChain: 0,
  starsEarned: 0,
  archivistLine: ARCHIVIST.greet[0],
  lineCounter: 0,
  memoryLog: [],
  mouse: { x: 0, y: 0, panel: null },
  lens: false,
  reticle: { x: PANEL_W / 2, y: PANEL_H / 2, active: false },
  hintRing: null,
  missFlash: null,
  particles: [],
  shake: 0,
  now: 0,
  autopilot: false,
  autoTimer: 0,
  progress: loadProgress(),
  shotMode: params.get('shot') || null,
};
if (state.progress.muted) audio.muted = true;

function setStatus(msg) { if (statusEl) statusEl.textContent = msg; }
function say(list) {
  state.lineCounter++;
  state.archivistLine = pickLine(list, state.lineCounter * 7 + (state.caseDef ? state.caseDef.number : 0));
}

function makePanelCanvas(scene, elements, act, seed) {
  const c = document.createElement('canvas');
  c.width = PANEL_W;
  c.height = PANEL_H;
  paintPanel(c.getContext('2d'), scene, elements, act, seed);
  return c;
}

// Build a case: paint the truth, forge the twin, reset the lantern.
function startCase(caseDef, mode = state.mode, keepScore = false) {
  state.caseDef = caseDef;
  state.mode = mode;
  state.modeName = MODES[mode].name;
  const seedText = state.shotMode ? `${caseDef.seed}-shot-${params.get('seed') || '7'}` : caseDef.seed;
  const rng = makeRng(seedText);
  const elements = caseDef.scene.build(rng, caseDef.act);
  const { twin, diffs } = forgeTwin(elements, caseDef.diffs, rng);
  state.diffs = diffs;
  const paintSeed = rng.int(1, 999999);
  state.leftCanvas = makePanelCanvas(caseDef.scene, elements, caseDef.act, paintSeed);
  state.rightCanvas = makePanelCanvas(caseDef.scene, twin, caseDef.act, paintSeed);
  state.oil = 100;
  state.combo = 0;
  state.misses = 0;
  state.hintsUsed = 0;
  state.elapsed = 0;
  state.hintRing = null;
  state.missFlash = null;
  state.particles = [];
  state.shake = 0;
  state.starsEarned = 0;
  if (!keepScore) { state.score = 0; state.blitzChain = 0; state.timeLeft = 90; }
  state.screen = 'play';
  const mem = memoryFor(state.progress, caseDef.scene.id);
  mem.visits++;
  saveProgress(state.progress);
  state.memoryLog = [];
  if (mem.misses >= 3) {
    state.memoryLog.push(pickLine(ARCHIVIST.rememberMiss, mem.misses)
      .replace('{n}', mem.misses).replace('{scene}', caseDef.scene.name));
  } else if (mem.hints >= 3) {
    state.memoryLog.push(pickLine(ARCHIVIST.rememberHint, mem.hints)
      .replace('{n}', mem.hints).replace('{scene}', caseDef.scene.name));
  } else if (mem.solved >= 1 && mem.misses === 0) {
    state.memoryLog.push(pickLine(ARCHIVIST.rememberClean, mem.solved).replace('{scene}', caseDef.scene.name));
  }
  const note = caseNote(caseDef.scene.id, caseDef.actIndex);
  if (note) state.memoryLog.push(note);
  say(mode === 'blitz' ? ARCHIVIST.blitz : mode === 'zen' ? ARCHIVIST.zen : ARCHIVIST.greet);
  setStatus(`Case ${caseDef.number}/60 “${caseDef.title}” — ${caseDef.scene.name}, ${caseDef.act.name}. ` +
    `${diffs.length} forgeries hidden. Oil 100.`);
}

function burst(x, y, color, n = 26) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 60 + Math.random() * 150;
    state.particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 40,
      r: 2.4 + Math.random() * 3.4, life: 1, color,
    });
  }
}

function panelPoint(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * VIEW_W;
  const y = ((clientY - rect.top) / rect.height) * VIEW_H;
  for (const [panel, name] of [[LEFT_PANEL, 'left'], [RIGHT_PANEL, 'right']]) {
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      return { x, y, panel: name, lx: x - panel.x, ly: y - panel.y };
    }
  }
  return { x, y, panel: null, lx: 0, ly: 0 };
}

// The one verb of the game: tap a place in either painting.
function tapAt(lx, ly) {
  if (state.screen !== 'play') return false;
  audio.ensure();
  let best = null;
  let bestDist = Infinity;
  for (const d of state.diffs) {
    if (d.found) continue;
    const dd = dist2(lx, ly, d.x, d.y);
    if (dd < bestDist) { bestDist = dd; best = d; }
  }
  if (best && bestDist <= Math.max(40, best.r) ** 2) {
    best.found = true;
    state.combo++;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const oilBack = state.mode === 'zen' ? 0 : 5 + Math.min(state.combo, 6);
    state.oil = clamp(state.oil + oilBack, 0, 100);
    const points = 100 + state.combo * 25 + Math.round(state.oil);
    state.score += points;
    if (state.mode === 'blitz') state.timeLeft = Math.min(99, state.timeLeft + 2);
    burst(LEFT_PANEL.x + best.x, LEFT_PANEL.y + best.y, '#ffd98a');
    burst(RIGHT_PANEL.x + best.x, RIGHT_PANEL.y + best.y, '#ffb347');
    audio.found(state.combo);
    say(state.combo >= 3 ? ARCHIVIST.foundCombo : ARCHIVIST.found);
    const left = state.diffs.filter((d) => !d.found).length;
    setStatus(`Found: ${best.text} ${left} left. Oil ${Math.ceil(state.oil)}, combo ×${state.combo}, score ${state.score}.`);
    if (left === 0) completeCase();
    return true;
  }
  // a wrong tap burns oil
  state.misses++;
  state.combo = 0;
  state.shake = 5;
  state.missFlash = { x: lx, y: ly, t: 0 };
  if (state.mode !== 'zen') state.oil = clamp(state.oil - 7, 0, 100);
  if (state.mode === 'blitz') state.timeLeft = Math.max(0, state.timeLeft - 3);
  const mem = memoryFor(state.progress, state.caseDef.scene.id);
  mem.misses++;
  saveProgress(state.progress);
  audio.miss();
  say(ARCHIVIST.miss);
  setStatus(`Wrong tap — honest paint. Oil ${Math.ceil(state.oil)}, misses ${state.misses}.`);
  if (state.oil <= 0 && state.mode === 'campaign') failCase();
  return false;
}

function useHint() {
  if (state.screen !== 'play') return;
  const unfound = state.diffs.filter((d) => !d.found);
  if (!unfound.length) return;
  audio.ensure();
  state.hintsUsed++;
  state.combo = 0;
  if (state.mode !== 'zen') state.oil = clamp(state.oil - 10, 0, 100);
  const mem = memoryFor(state.progress, state.caseDef.scene.id);
  mem.hints++;
  saveProgress(state.progress);
  const target = unfound[state.hintsUsed % unfound.length];
  state.hintRing = { x: target.x, y: target.y, t: 0 };
  audio.hint();
  say(ARCHIVIST.hint);
  setStatus(`Hint ring shrinking on a forgery. Oil ${Math.ceil(state.oil)}.`);
  if (state.oil <= 0 && state.mode === 'campaign') failCase();
}

function starsFor() {
  let stars = 1;
  if (state.misses <= 2 && state.hintsUsed <= 1) stars = 2;
  if (state.misses === 0 && state.hintsUsed === 0 && state.oil >= 35) stars = 3;
  if (state.mode === 'zen') stars = state.misses === 0 ? 3 : state.misses <= 2 ? 2 : 1;
  return stars;
}

function completeCase() {
  state.starsEarned = starsFor();
  state.score += Math.round(state.oil) * 2 + state.starsEarned * 150;
  const mem = memoryFor(state.progress, state.caseDef.scene.id);
  mem.solved++;
  state.progress.casesSolved++;
  if (state.mode === 'campaign') {
    const prev = state.progress.stars[state.caseDef.index] || 0;
    state.progress.stars[state.caseDef.index] = Math.max(prev, state.starsEarned);
  }
  if (state.mode === 'blitz') {
    state.blitzChain++;
    state.timeLeft = Math.min(99, state.timeLeft + 12);
    state.progress.bestBlitz = Math.max(state.progress.bestBlitz, state.blitzChain);
  }
  saveProgress(state.progress);
  audio.complete();
  say(ARCHIVIST.complete);
  state.screen = 'complete';
  state.autoTimer = 0;
  setStatus(`Case closed: ${state.caseDef.title}. ${state.starsEarned} stars, score ${state.score}.`);
}

function failCase() {
  state.screen = 'failed';
  audio.failed();
  say(ARCHIVIST.failed);
  setStatus(`The lantern died on case ${state.caseDef.number}. Found ` +
    `${state.diffs.filter((d) => d.found).length} of ${state.diffs.length}.`);
}

function nextCase() {
  if (state.mode === 'blitz') {
    const rng = makeRng(`blitz-${state.blitzChain}-${Math.floor(state.score)}-${Date.now() % 100000}`);
    startCase(CASES[rng.int(0, CASES.length - 1)], 'blitz', true);
  } else if (state.mode === 'zen') {
    startCase(CASES[(state.caseDef.index + 1) % CASES.length], 'zen');
  } else {
    startCase(CASES[(state.caseDef.index + 1) % CASES.length], 'campaign');
  }
}

function startMode(mode) {
  audio.ensure();
  if (mode === 'blitz') {
    const rng = makeRng(`blitz-open-${Date.now() % 100000}`);
    startCase(CASES[rng.int(12, 47)], 'blitz');
  } else if (mode === 'zen') {
    startCase(CASES[3], 'zen');
  } else {
    // resume at the first unsolved campaign case
    const firstOpen = CASES.find((c) => !(state.progress.stars[c.index] > 0)) || CASES[0];
    startCase(firstOpen, 'campaign');
  }
}

// --- autopilot: plays whole cases hands-free (cold-play gate) ---
function autopilotStep(dt) {
  if (!state.autopilot) return;
  state.autoTimer += dt;
  if (state.screen === 'menu') {
    if (state.autoTimer > 0.4) { state.autoTimer = 0; startMode('campaign'); }
    return;
  }
  if (state.screen === 'complete' || state.screen === 'failed') {
    if (state.autoTimer > 1.1) { state.autoTimer = 0; nextCase(); }
    return;
  }
  if (state.screen !== 'play') return;
  if (state.autoTimer < 0.42) return;
  state.autoTimer = 0;
  const next = state.diffs.find((d) => !d.found);
  if (!next) return;
  state.reticle.active = true;
  state.reticle.x = next.x;
  state.reticle.y = next.y;
  tapAt(next.x, next.y);
}

// --- deterministic screenshot states (?shot=cover|atlas|blitz|complete&seed=7) ---
function setupShot(kind) {
  const bySceneAct = (sceneId, actIndex) =>
    CASES.find((c) => c.scene.id === sceneId && c.actIndex === actIndex);
  if (kind === 'cover') {
    startCase(bySceneAct('night-market', 2), 'campaign');
    preFind(4); state.oil = 68; state.combo = 4; state.score = 1450;
    state.hintRing = { x: state.diffs.find((d) => !d.found).x, y: state.diffs.find((d) => !d.found).y, t: 1.5 };
    state.archivistLine = 'Four forgeries filed, four still hiding. The lantern is patient — for now.';
  } else if (kind === 'atlas') {
    startCase(bySceneAct('old-library', 3), 'campaign');
    preFind(3); state.oil = 74; state.combo = 3; state.score = 980;
    state.archivistLine = 'The case file grows. Every found forgery is named and shamed below.';
  } else if (kind === 'blitz') {
    startCase(bySceneAct('festival-square', 4), 'blitz');
    preFind(3); state.oil = 82; state.combo = 5; state.score = 2210; state.timeLeft = 63; state.blitzChain = 2;
    state.archivistLine = 'Blitz: the clock is the lantern. Chain the cases, feed the flame.';
  } else if (kind === 'complete') {
    startCase(bySceneAct('harbor', 1), 'campaign');
    preFind(state.diffs.length - 1);
    state.oil = 57; state.combo = state.diffs.length - 1; state.score = 1680;
    const last = state.diffs.find((d) => !d.found);
    last.found = true;
    state.combo++;
    completeCase();
    state.archivistLine = 'Every forgery found. The harbor agrees with itself again.';
  } else {
    startCase(CASES[0], 'campaign');
    preFind(2);
  }
  setStatus(`Twinlight Archive screenshot state: ${kind}. ` +
    `${state.diffs.filter((d) => !d.found).length} left of ${state.diffs.length}.`);
  requestAnimationFrame(() => { window.__shotReady = true; });
}
function preFind(n) {
  state.diffs.slice(0, n).forEach((d) => { d.found = true; });
}

// --- input ---
canvas.addEventListener('pointermove', (ev) => {
  const p = panelPoint(ev.clientX, ev.clientY);
  state.mouse = { x: p.x, y: p.y, panel: p.panel };
  if (p.panel) { state.reticle.x = p.lx; state.reticle.y = p.ly; }
});
canvas.addEventListener('pointerdown', (ev) => {
  audio.ensure();
  const p = panelPoint(ev.clientX, ev.clientY);
  if (ev.button === 2) { state.lens = true; return; }
  if (state.screen === 'menu') {
    const modes = ['campaign', 'blitz', 'zen'];
    for (let i = 0; i < 3; i++) {
      const y = 452 + i * 76;
      if (p.x >= 470 && p.x <= 1130 && p.y >= y - 32 && p.y <= y + 32) { startMode(modes[i]); return; }
    }
    return;
  }
  if (state.screen === 'complete' || state.screen === 'failed') { nextCase(); return; }
  if (state.screen === 'play' && p.panel) tapAt(p.lx, p.ly);
});
window.addEventListener('pointerup', () => { if (!keys.has('m')) state.lens = false; });
canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());

const keys = new Set();
window.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  keys.add(key);
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) ev.preventDefault();
  audio.ensure();
  if (key === 'a') {
    state.autopilot = !state.autopilot;
    state.autoTimer = 0;
    setStatus(state.autopilot ? 'Autopilot on: Madame Vellum plays hands-free.' : 'Autopilot off.');
    return;
  }
  if (state.screen === 'menu') {
    if (key === 'arrowdown') state.menuSel = (state.menuSel + 1) % 3;
    if (key === 'arrowup') state.menuSel = (state.menuSel + 2) % 3;
    if (key === '1') startMode('campaign');
    if (key === '2') startMode('blitz');
    if (key === '3') startMode('zen');
    if (key === 'enter' || key === ' ') startMode(['campaign', 'blitz', 'zen'][state.menuSel]);
    return;
  }
  if (key === 'escape') { state.screen = 'menu'; state.autopilot = false; return; }
  if (key === 'p') {
    if (state.screen === 'play') { state.screen = 'paused'; say(ARCHIVIST.pause); }
    else if (state.screen === 'paused') state.screen = 'play';
    return;
  }
  if (state.screen === 'complete' || state.screen === 'failed') {
    if (key === 'enter' || key === ' ') nextCase();
    return;
  }
  if (state.screen !== 'play') return;
  const step = ev.shiftKey ? 42 : 18;
  if (key === 'arrowleft') { state.reticle.active = true; state.reticle.x = clamp(state.reticle.x - step, 10, PANEL_W - 10); }
  if (key === 'arrowright') { state.reticle.active = true; state.reticle.x = clamp(state.reticle.x + step, 10, PANEL_W - 10); }
  if (key === 'arrowup') { state.reticle.active = true; state.reticle.y = clamp(state.reticle.y - step, 10, PANEL_H - 10); }
  if (key === 'arrowdown') { state.reticle.active = true; state.reticle.y = clamp(state.reticle.y + step, 10, PANEL_H - 10); }
  if (key === 'enter' || key === ' ') { state.reticle.active = true; tapAt(state.reticle.x, state.reticle.y); }
  if (key === 'h') useHint();
  if (key === 'm') state.lens = true;
  if (key === 'r') startCase(state.caseDef, state.mode, state.mode === 'blitz');
  if (key === 'n') nextCase();
});
window.addEventListener('keyup', (ev) => {
  const key = ev.key.toLowerCase();
  keys.delete(key);
  if (key === 'm') state.lens = false;
});

// --- main loop ---
let lastTime = performance.now();
let lowOilWarned = false;
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.now = now;
  if (state.screen === 'play' && !state.shotMode) {
    state.elapsed += dt;
    if (state.mode === 'campaign') {
      // oil drain grows gently with act and forgery count
      const drain = 0.42 + state.caseDef.actIndex * 0.07 + state.diffs.length * 0.012;
      state.oil = clamp(state.oil - drain * dt, 0, 100);
      if (state.oil <= 25 && !lowOilWarned) { lowOilWarned = true; say(ARCHIVIST.lowOil); }
      if (state.oil > 40) lowOilWarned = false;
      if (state.oil <= 0) failCase();
    } else if (state.mode === 'blitz') {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      state.oil = clamp((state.timeLeft / 90) * 100, 0, 100);
      if (state.timeLeft <= 0) failCase();
    }
  }
  if (state.hintRing) {
    state.hintRing.t += dt;
    if (state.hintRing.t > 2.6 && !state.shotMode) state.hintRing = null;
  }
  if (state.missFlash) {
    state.missFlash.t += dt;
    if (state.missFlash.t > 0.6) state.missFlash = null;
  }
  state.shake = Math.max(0, state.shake - dt * 14);
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const p of state.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vy += 130 * dt;
    p.life -= dt * 1.4;
  }
  autopilotStep(dt);
  drawRoom(ctx, state);
  drawHUD(ctx, state);
  drawPanels(ctx, state);
  drawDesk(ctx, state);
  if (state.screen === 'menu') drawMenu(ctx, state);
  drawBanner(ctx, state);
  requestAnimationFrame(frame);
}

// --- boot ---
startCase(CASES[0], 'campaign');
state.screen = 'menu';
setStatus('Twinlight Archive: 60 cases, 12 painted scenes, 9 kinds of forgery. Press Enter or A for autopilot.');
if (state.shotMode) setupShot(state.shotMode);
if (params.get('auto') === '1') state.autopilot = true;
requestAnimationFrame(frame);

// Test / verification surface: real state, real tap verb.
window.__game = {
  state,
  CASES, SCENES, ACTS,
  tapAt, useHint, startCase, startMode, nextCase,
  panels: { left: LEFT_PANEL, right: RIGHT_PANEL },
  get left() { return state.diffs.filter((d) => !d.found).length; },
  get found() { return state.diffs.filter((d) => d.found).length; },
};
