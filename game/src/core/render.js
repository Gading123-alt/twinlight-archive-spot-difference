// All screen drawing except the paintings themselves: the archive
// room, the brass HUD, markers, the archivist's desk and the case
// file. The paintings are pre-rendered to offscreen canvases by main
// and blitted here, so a frame stays cheap even with particles.

import { PANEL_W, PANEL_H } from './paint.js';
import { alpha, shade } from './palette.js';
import { MUTATION_NAMES } from '../data/mutation-text.js';

export const VIEW_W = 1600;
export const VIEW_H = 900;
export const LEFT_PANEL = { x: 36, y: 134, w: PANEL_W, h: PANEL_H };
export const RIGHT_PANEL = { x: 824, y: 134, w: PANEL_W, h: PANEL_H };

const SERIF = 'Georgia, "Times New Roman", serif';

function rr(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}
function text(ctx, str, x, y, size, color, align = 'left', weight = 'normal', font = SERIF) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function wrap(ctx, str, x, y, maxWidth, lineHeight, size, color, maxLines = 3) {
  ctx.font = `${size}px ${SERIF}`;
  const words = String(str).split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) { lines.push(line); line = word; }
    else line = trial;
  }
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((l, i) => text(ctx, l, x, y + i * lineHeight, size, color));
  return Math.min(lines.length, maxLines);
}

export function drawRoom(ctx, state) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#2a1e12');
  g.addColorStop(0.5, '#1e150c');
  g.addColorStop(1, '#140e08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // wall panelling
  ctx.strokeStyle = 'rgba(201,151,63,0.13)';
  ctx.lineWidth = 2;
  for (let x = 80; x < VIEW_W; x += 160) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VIEW_H); ctx.stroke(); }
  for (let y = 120; y < VIEW_H; y += 180) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke(); }
  // lantern glow breathing behind the panels
  const flicker = 0.5 + Math.sin(state.now * 0.004) * 0.05 + Math.sin(state.now * 0.017) * 0.03;
  const glow = ctx.createRadialGradient(800, 400, 60, 800, 400, 780);
  glow.addColorStop(0, `rgba(255,179,71,${0.20 * flicker + 0.08})`);
  glow.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}

function drawLantern(ctx, x, y, oil, now) {
  const flame = Math.max(0, Math.min(1, oil / 100));
  const sway = Math.sin(now * 0.002) * 2;
  ctx.save();
  ctx.translate(x + sway, y);
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 58);
  g.addColorStop(0, `rgba(255,190,90,${0.55 * flame + 0.05})`);
  g.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -34, 9, Math.PI, 0); ctx.stroke();
  rr(ctx, -17, -26, 34, 52, 7, 'rgba(60,42,20,0.9)', '#c9973f');
  if (flame > 0.02) {
    const fh = 12 + flame * 20 + Math.sin(now * 0.02) * 2;
    ctx.beginPath();
    ctx.moveTo(0, 14 - fh);
    ctx.quadraticCurveTo(9, 6, 5, 15);
    ctx.quadraticCurveTo(0, 19, -5, 15);
    ctx.quadraticCurveTo(-9, 6, 0, 14 - fh);
    ctx.fillStyle = '#ffb347';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 10, 3.6, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fff2c4';
    ctx.fill();
  }
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(-19, -30, 38, 7);
  ctx.fillRect(-19, 24, 38, 7);
  ctx.restore();
}

export function drawHUD(ctx, state) {
  rr(ctx, 24, 16, VIEW_W - 48, 104, 14, 'rgba(36,26,16,0.92)', 'rgba(201,151,63,0.75)');
  drawLantern(ctx, 84, 68, state.oil, state.now);
  text(ctx, 'TWINLIGHT ARCHIVE', 132, 46, 34, '#f3e5c3', 'left', 'bold');
  const c = state.caseDef;
  const subtitle = c
    ? `Case ${c.number}/60 · ${c.title} — ${c.scene.name} · ${c.act.short}`
    : 'Lantern oil is time, hints and score';
  text(ctx, subtitle, 134, 86, 21, '#d8c49a');
  // oil bar: the resource that is also the timer and the score
  const barX = 760, barY = 40, barW = 300;
  text(ctx, state.mode === 'zen' ? 'LANTERN (ZEN)' : state.mode === 'blitz' ? 'BLITZ CLOCK' : 'LANTERN OIL', barX, 30, 16, '#c9973f', 'left', 'bold');
  rr(ctx, barX, barY, barW, 26, 8, '#241a10', 'rgba(201,151,63,0.8)');
  const frac = state.mode === 'blitz' ? Math.max(0, state.timeLeft / 90) : Math.max(0, state.oil / 100);
  const oilGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  oilGrad.addColorStop(0, frac < 0.25 ? '#c63a2e' : '#ef7d1a');
  oilGrad.addColorStop(1, frac < 0.25 ? '#ef7d1a' : '#ffd98a');
  if (frac > 0.01) rr(ctx, barX + 3, barY + 3, (barW - 6) * frac, 20, 6, oilGrad);
  const oilLabel = state.mode === 'blitz' ? `${Math.ceil(state.timeLeft)}s` : `${Math.ceil(state.oil)} oil`;
  ctx.save();
  ctx.shadowColor = 'rgba(36,26,16,0.9)';
  ctx.shadowBlur = 5;
  text(ctx, oilLabel, barX + barW / 2, barY + 14, 19, '#fff6e0', 'center', 'bold');
  ctx.restore();
  text(ctx, `Combo ×${state.combo}`, barX, 92, 22, state.combo >= 3 ? '#ffd98a' : '#d8c49a', 'left', 'bold');
  text(ctx, `Score ${state.score}`, barX + 150, 92, 22, '#d8c49a', 'left', 'bold');
  // the counter: how many forgeries remain
  const left = state.diffs.filter((d) => !d.found).length;
  rr(ctx, 1120, 28, 196, 80, 12, left === 0 ? 'rgba(63,122,74,0.95)' : 'rgba(122,58,32,0.95)', '#eec979');
  text(ctx, `${left} LEFT`, 1218, 62, 44, '#fff6e0', 'center', 'bold');
  text(ctx, `of ${state.diffs.length} forgeries`, 1218, 94, 17, '#f3e5c3', 'center');
  // stars + strikes
  const stars = state.progress.stars[state.caseDef ? state.caseDef.index : -1] || 0;
  text(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), 1360, 52, 34, '#eec979', 'left');
  text(ctx, `Misses ${state.misses} · Hints ${state.hintsUsed}`, 1360, 92, 19, '#d8c49a');
}

function drawMarkers(ctx, state, panel) {
  for (const d of state.diffs) {
    if (!d.found) continue;
    const x = panel.x + d.x, y = panel.y + d.y;
    const pulse = 1 + Math.sin(state.now * 0.005 + d.x) * 0.05;
    ctx.beginPath();
    ctx.arc(x, y, d.r * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, d.r * pulse + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(198,58,46,0.9)';
    ctx.lineWidth = 3;
    ctx.stroke();
    // tick badge
    ctx.beginPath();
    ctx.arc(x + d.r * 0.72, y - d.r * 0.72, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#3f7a4a';
    ctx.fill();
    ctx.strokeStyle = '#f3e5c3';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + d.r * 0.72 - 6, y - d.r * 0.72);
    ctx.lineTo(x + d.r * 0.72 - 1.5, y - d.r * 0.72 + 5);
    ctx.lineTo(x + d.r * 0.72 + 7, y - d.r * 0.72 - 5);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

export function drawPanels(ctx, state) {
  const shakeX = state.shake > 0 ? Math.sin(state.now * 0.09) * state.shake : 0;
  for (const [panel, img, label] of [
    [LEFT_PANEL, state.leftCanvas, 'THE TRUTH'],
    [RIGHT_PANEL, state.rightCanvas, 'THE TWIN'],
  ]) {
    ctx.save();
    ctx.translate(shakeX, 0);
    // gilt frame with corner ornaments
    rr(ctx, panel.x - 10, panel.y - 10, panel.w + 20, panel.h + 20, 10, '#3d2c18', '#c9973f');
    if (img) ctx.drawImage(img, panel.x, panel.y);
    ctx.strokeStyle = 'rgba(238,201,121,0.9)';
    ctx.lineWidth = 3;
    for (const [cx, cy] of [[panel.x - 10, panel.y - 10], [panel.x + panel.w + 10, panel.y - 10],
      [panel.x - 10, panel.y + panel.h + 10], [panel.x + panel.w + 10, panel.y + panel.h + 10]]) {
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fillStyle = '#c9973f'; ctx.fill();
    }
    rr(ctx, panel.x + 14, panel.y + panel.h - 42, 150, 30, 7, 'rgba(36,26,16,0.82)', 'rgba(201,151,63,0.8)');
    text(ctx, label, panel.x + 89, panel.y + panel.h - 26, 18, '#f3e5c3', 'center', 'bold');
    drawMarkers(ctx, state, panel);
    ctx.restore();
  }
  // hint ring, shrinking onto its target in both panels
  if (state.hintRing) {
    const t = Math.min(1, state.hintRing.t / 2.4);
    const r = 150 - t * 105;
    for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
      const x = panel.x + state.hintRing.x, y = panel.y + state.hintRing.y;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(34, r), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(24,183,196,${0.95 - t * 0.35})`;
      ctx.lineWidth = 5;
      ctx.setLineDash([14, 9]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#18b7c4';
      ctx.fill();
    }
  }
  // keyboard reticle, mirrored in both panels
  if (state.reticle.active && state.screen === 'play') {
    for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
      const x = panel.x + state.reticle.x, y = panel.y + state.reticle.y;
      ctx.strokeStyle = '#18b7c4';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.stroke();
      for (const [dx, dy] of [[-38, 0], [38, 0], [0, -38], [0, 38]]) {
        ctx.beginPath();
        ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
        ctx.lineTo(x + dx, y + dy);
        ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fillStyle = '#18b7c4'; ctx.fill();
    }
  }
  // magnifier lens, synchronised across both panels
  if (state.lens && state.mouse.panel) {
    const src = state.mouse.panel === 'left' ? state.leftCanvas : state.rightCanvas;
    const other = state.mouse.panel === 'left' ? state.rightCanvas : state.leftCanvas;
    const base = state.mouse.panel === 'left' ? LEFT_PANEL : RIGHT_PANEL;
    const otherBase = state.mouse.panel === 'left' ? RIGHT_PANEL : LEFT_PANEL;
    const lx = state.mouse.x - base.x, ly = state.mouse.y - base.y;
    for (const [img, panel] of [[src, base], [other, otherBase]]) {
      if (!img) continue;
      const cx = panel.x + lx, cy = panel.y + ly, r = 104, zoom = 1.9;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(img, lx - r / zoom, ly - r / zoom, (2 * r) / zoom, (2 * r) / zoom, cx - r, cy - r, 2 * r, 2 * r);
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 6; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,246,224,0.85)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.72, cy + r * 0.72);
      ctx.lineTo(cx + r * 0.72 + 44, cy + r * 0.72 + 44);
      ctx.strokeStyle = '#8a6a2f'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
    }
  }
  // particles
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // miss flash
  if (state.missFlash) {
    const a = Math.max(0, 1 - state.missFlash.t / 0.6);
    for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
      const x = panel.x + state.missFlash.x, y = panel.y + state.missFlash.y;
      ctx.strokeStyle = `rgba(198,58,46,${a})`;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18);
      ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18);
      ctx.stroke();
    }
  }
}

export function drawDesk(ctx, state) {
  // archivist panel
  rr(ctx, 24, 694, 772, 190, 14, 'rgba(36,26,16,0.94)', 'rgba(201,151,63,0.75)');
  // portrait medallion: Madame Vellum in profile, painted simply
  ctx.save();
  ctx.beginPath(); ctx.arc(104, 776, 56, 0, Math.PI * 2); ctx.clip();
  const pg = ctx.createLinearGradient(48, 720, 160, 832);
  pg.addColorStop(0, '#5d4630'); pg.addColorStop(1, '#33241a');
  ctx.fillStyle = pg; ctx.fillRect(48, 720, 112, 112);
  ctx.beginPath(); ctx.arc(104, 762, 30, 0, Math.PI * 2); ctx.fillStyle = '#e8c39a'; ctx.fill();
  ctx.beginPath(); ctx.arc(104, 738, 32, Math.PI, 0); ctx.fillStyle = '#d8d2c8'; ctx.fill();
  ctx.beginPath(); ctx.arc(104, 716, 15, 0, Math.PI * 2); ctx.fillStyle = '#c9c2b4'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(104, 824, 42, 26, 0, Math.PI, 0); ctx.fillStyle = '#31585e'; ctx.fill();
  ctx.strokeStyle = '#241a10'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(92, 762, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(118, 762, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(102, 762); ctx.lineTo(108, 762); ctx.stroke();
  ctx.beginPath(); ctx.arc(105, 784, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.arc(104, 776, 56, 0, Math.PI * 2);
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, 'Madame Vellum · Keeper of the Archive', 182, 726, 21, '#eec979', 'left', 'bold');
  wrap(ctx, `“${state.archivistLine}”`, 182, 758, 596, 27, 21, '#f3e5c3', 3);
  const mem = state.memoryLog.slice(-2);
  mem.forEach((line, i) => text(ctx, `✎ ${line}`, 182, 838 + i * 24, 17, '#b8a888'));
  // case file panel
  rr(ctx, 812, 694, 764, 190, 14, 'rgba(243,229,195,0.97)', 'rgba(201,151,63,0.9)');
  text(ctx, 'CASE FILE — forgeries found', 840, 724, 21, '#5d4630', 'left', 'bold');
  const found = state.diffs.filter((d) => d.found);
  if (!found.length) {
    text(ctx, 'Nothing filed yet. Tap a difference in either painting.', 840, 762, 20, '#7a6448');
    text(ctx, 'Oil burns with time · wrong tap −7 · hint −10 · find +oil & combo', 840, 796, 19, '#7a6448');
  } else {
    found.slice(-5).forEach((d, i) => {
      text(ctx, `${found.length - Math.min(5, found.length) + i + 1}. [${MUTATION_NAMES[d.kind]}]`, 840, 748 + i * 23, 18, '#8a4a32', 'left', 'bold');
      const label = d.text.length > 74 ? d.text.slice(0, 73) + '…' : d.text;
      text(ctx, label, 1010, 748 + i * 23, 18, '#3d2c18');
    });
  }
  text(ctx, 'Click difference · H hint · M / right-click lens · Arrows+Enter reticle · P pause · R restart · A autopilot', 840, 866, 17, '#7a6448');
}

export function drawMenu(ctx, state) {
  ctx.fillStyle = 'rgba(16,11,6,0.78)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  rr(ctx, 380, 150, 840, 600, 20, 'rgba(36,26,16,0.97)', '#c9973f');
  text(ctx, 'TWINLIGHT ARCHIVE', 800, 226, 54, '#f3e5c3', 'center', 'bold');
  text(ctx, 'Lantern oil is time, hints and score.', 800, 272, 26, '#eec979', 'center');
  wrap(ctx, 'Two near-identical paintings hang side by side. One is true; the other carries the forger’s ' +
    'touches. Find every difference before your lantern oil runs out — oil drains with time, a wrong tap ' +
    'burns it, a hint burns more, and every find feeds the flame back with combo interest.',
    470, 322, 660, 30, 21, '#d8c49a', 4);
  const options = [
    ['1 · CAMPAIGN', '60 cases · 12 painted scenes · 5 acts · 5→12 forgeries'],
    ['2 · BLITZ', '90 seconds · chained cases · oil becomes score'],
    ['3 · ZEN', 'No oil drain · no hurry · just the paintings'],
  ];
  options.forEach(([title, blurb], i) => {
    const y = 452 + i * 76;
    const selected = state.menuSel === i;
    rr(ctx, 470, y - 32, 660, 64, 12, selected ? 'rgba(122,58,32,0.95)' : 'rgba(60,44,26,0.9)',
      selected ? '#ffd98a' : 'rgba(201,151,63,0.6)');
    text(ctx, title, 506, y - 8, 27, '#fff6e0', 'left', 'bold');
    text(ctx, blurb, 506, y + 18, 19, '#e8d9b0');
  });
  text(ctx, '↑ ↓ choose · Enter begin · click a mode · A autopilot demo', 800, 706, 20, '#b8a888', 'center');
}

export function drawBanner(ctx, state) {
  if (state.screen !== 'complete' && state.screen !== 'failed' && state.screen !== 'paused') return;
  ctx.fillStyle = 'rgba(16,11,6,0.55)';
  ctx.fillRect(0, 120, VIEW_W, 574);
  rr(ctx, 470, 300, 660, 250, 18, 'rgba(36,26,16,0.97)', '#eec979');
  if (state.screen === 'paused') {
    text(ctx, 'PAUSED', 800, 380, 52, '#f3e5c3', 'center', 'bold');
    text(ctx, 'The flame holds its breath. Press P to resume.', 800, 446, 23, '#d8c49a', 'center');
    return;
  }
  const done = state.screen === 'complete';
  text(ctx, done ? 'CASE CLOSED' : 'THE LANTERN DIES', 800, 362, 50, done ? '#a8d8a8' : '#e88a7a', 'center', 'bold');
  if (done) {
    text(ctx, '★'.repeat(state.starsEarned) + '☆'.repeat(3 - state.starsEarned), 800, 422, 46, '#eec979', 'center');
    text(ctx, `Score ${state.score} · oil left ${Math.ceil(state.oil)} · misses ${state.misses} · hints ${state.hintsUsed}`,
      800, 472, 22, '#f3e5c3', 'center');
    text(ctx, state.mode === 'blitz' ? 'Next case coming…' : 'Enter / click for the next case · Esc for menu', 800, 512, 20, '#b8a888', 'center');
  } else {
    text(ctx, `Found ${state.diffs.filter((d) => d.found).length} of ${state.diffs.length} forgeries before the dark.`,
      800, 430, 23, '#f3e5c3', 'center');
    text(ctx, 'Enter / click to relight and retry · Esc for menu', 800, 486, 20, '#b8a888', 'center');
  }
}
