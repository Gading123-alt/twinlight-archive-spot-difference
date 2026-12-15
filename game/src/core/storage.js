// Progress persistence: stars per campaign case, the archivist's
// memory of your misses and hints per scene, and best blitz chain.
// Everything is wrapped in try/catch — a browser that refuses storage
// still gets a fully playable game.

const KEY = 'twinlight-archive-v1';

export function loadProgress() {
  const fresh = { stars: {}, memory: {}, bestBlitz: 0, casesSolved: 0, muted: false };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw);
    return { ...fresh, ...parsed, stars: parsed.stars || {}, memory: parsed.memory || {} };
  } catch {
    return fresh;
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch { /* storage unavailable: play on without it */ }
}

export function memoryFor(progress, sceneId) {
  if (!progress.memory[sceneId]) progress.memory[sceneId] = { misses: 0, hints: 0, visits: 0, solved: 0 };
  return progress.memory[sceneId];
}
