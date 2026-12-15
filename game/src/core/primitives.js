// Small canvas primitives shared by every element painter.
// All coordinates are element-local: the painter has already translated
// to the element centre and applied flip, so -w/2..w/2 is the box.

import { shade, alpha } from './palette.js';
import { makeRng } from './rng.js';

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}
export function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  ctx.fillStyle = fill;
  ctx.fill();
}
export function circ(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}
export function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}
export function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}
export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}
export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}
// A soft radial glow, for lit windows, lanterns and lamps.
export function glow(ctx, x, y, r, color, strength = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, alpha(color, strength));
  g.addColorStop(1, alpha(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
// Deterministic speckle inside a box: stone, foliage, sand, paper grain.
export function speckle(ctx, e, n, color, size = 2.2, spread = 0.92) {
  const rng = makeRng(e.seed * 31 + 7);
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const x = rng.range(-e.w / 2, e.w / 2) * spread;
    const y = rng.range(-e.h / 2, e.h / 2) * spread;
    ctx.globalAlpha = rng.range(0.12, 0.4);
    ctx.fillRect(x, y, size * rng.range(0.6, 1.6), size * rng.range(0.6, 1.6));
  }
  ctx.globalAlpha = 1;
}
// Vertical shading wash: light from the top-left, as in the archive's
// house style. Every solid form gets it so flat shapes read as painted.
export function wash(ctx, e, strength = 0.16) {
  const g = ctx.createLinearGradient(-e.w / 2, -e.h / 2, e.w / 2, e.h / 2);
  g.addColorStop(0, `rgba(255,244,214,${strength})`);
  g.addColorStop(0.55, 'rgba(255,244,214,0)');
  g.addColorStop(1, `rgba(20,12,6,${strength + 0.05})`);
  ctx.fillStyle = g;
  ctx.fillRect(-e.w / 2, -e.h / 2, e.w, e.h);
}
export function outline(ctx, e, color = 'rgba(36,26,16,0.55)', width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.strokeRect(-e.w / 2, -e.h / 2, e.w, e.h);
}
export function shadow(ctx, e, squash = 0.16) {
  ell(ctx, 0, e.h / 2 - 2, e.w * 0.52, Math.max(4, e.h * squash), 'rgba(24,16,8,0.28)');
}
export { shade, alpha };
