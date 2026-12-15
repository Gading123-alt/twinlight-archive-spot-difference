// A second drawer of props: kites, instruments and small treasures
// the archivist keeps for scenes that need one more honest detail —
// or one more place for the forger to hide.

import { rect, rrect, circ, ell, tri, line, poly, glow, speckle, wash, shadow, shade, alpha } from './primitives.js';
import { makeRng } from './rng.js';

export const extra = {
  kite(ctx, e) {
    const dir = e.flip ? -1 : 1;
    ctx.strokeStyle = 'rgba(60,44,26,0.75)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, e.h * 0.42);
    ctx.quadraticCurveTo(dir * -26, e.h * 0.72, dir * -8, e.h * 0.98);
    ctx.stroke();
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const x = dir * (-26 * Math.sin(t * Math.PI * 0.8));
      const y = e.h * (0.42 + t * 0.52);
      tri(ctx, x - 9, y, x + 9, y, x, y + 11, i % 2 ? e.c2 : e.c);
    }
    poly(ctx, [[0, -e.h / 2], [e.w / 2, 0], [0, e.h / 2], [-e.w / 2, 0]], e.c);
    poly(ctx, [[0, -e.h / 2], [e.w / 2, 0], [0, 0]], shade(e.c, 1.16));
    poly(ctx, [[0, e.h / 2], [-e.w / 2, 0], [0, 0]], e.c2);
    line(ctx, 0, -e.h / 2, 0, e.h / 2, alpha(shade(e.c, 0.6), 0.8), 2.4);
    line(ctx, -e.w / 2, 0, e.w / 2, 0, alpha(shade(e.c, 0.6), 0.8), 2.4);
    circ(ctx, 0, 0, 5, '#f3e5c3');
  },
  pinwheel(ctx, e) {
    line(ctx, 0, 0, 0, e.h / 2 + 18, '#5d4028', 4.4);
    const rng = makeRng(e.seed);
    const base = rng.range(0, Math.PI);
    const colors = [e.c, e.c2, '#f2b705', '#1f9e8f', '#e86aa8', '#2f7fd0'];
    for (let i = 0; i < 6; i++) {
      const a = base + (i * Math.PI) / 3;
      const x = Math.cos(a) * e.w * 0.48, y = Math.sin(a) * e.h * 0.48;
      const px = Math.cos(a + 0.9) * e.w * 0.3, py = Math.sin(a + 0.9) * e.h * 0.3;
      poly(ctx, [[0, 0], [x, y], [px, py]], colors[i % colors.length]);
      poly(ctx, [[0, 0], [px, py], [Math.cos(a + 1.05) * e.w * 0.16, Math.sin(a + 1.05) * e.h * 0.16]],
        alpha('#000000', 0.16));
    }
    circ(ctx, 0, 0, 7, '#c9973f');
    circ(ctx, 0, 0, 3, '#8a6a2f');
  },
  teapot(ctx, e) {
    const dir = e.flip ? -1 : 1;
    shadow(ctx, e, 0.1);
    ell(ctx, 0, e.h * 0.08, e.w * 0.42, e.h * 0.38, e.c);
    ell(ctx, -e.w * 0.14, -e.h * 0.08, e.w * 0.2, e.h * 0.18, alpha('#ffffff', 0.45), -0.5);
    poly(ctx, [[dir * e.w * 0.34, -e.h * 0.12], [dir * e.w * 0.66, -e.h * 0.42], [dir * e.w * 0.58, e.h * 0.02], [dir * e.w * 0.36, e.h * 0.1]], shade(e.c, 0.92));
    ctx.beginPath();
    ctx.arc(-dir * e.w * 0.46, 0, e.w * 0.2, dir > 0 ? Math.PI * 0.55 : -Math.PI * 0.45, dir > 0 ? Math.PI * 1.45 : Math.PI * 0.45, dir < 0);
    ctx.strokeStyle = shade(e.c, 0.8);
    ctx.lineWidth = 6;
    ctx.stroke();
    ell(ctx, 0, -e.h * 0.3, e.w * 0.24, 8, shade(e.c, 1.12));
    circ(ctx, 0, -e.h * 0.4, 6, e.c2);
    ctx.strokeStyle = e.c2;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-e.w * 0.4, e.h * 0.16);
    ctx.quadraticCurveTo(0, e.h * 0.3, e.w * 0.4, e.h * 0.16);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(dir * e.w * 0.62, -e.h * 0.48);
    ctx.quadraticCurveTo(dir * e.w * 0.72, -e.h * 0.66, dir * e.w * 0.6, -e.h * 0.82);
    ctx.stroke();
  },
  scroll(ctx, e) {
    shadow(ctx, e, 0.1);
    rrect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, 8, e.c);
    ell(ctx, -e.w / 2, 0, 10, e.h / 2, shade(e.c, 0.82));
    ell(ctx, -e.w / 2, 0, 5, e.h * 0.3, shade(e.c, 0.66));
    ell(ctx, e.w / 2, 0, 10, e.h / 2, shade(e.c, 0.88));
    ell(ctx, e.w / 2, 0, 5, e.h * 0.3, shade(e.c, 0.7));
    const rng = makeRng(e.seed);
    ctx.fillStyle = 'rgba(90,64,40,0.8)';
    for (let y = -e.h / 2 + 14; y < e.h / 2 - 8; y += 12) {
      ctx.fillRect(-e.w / 2 + 16, y, rng.range(e.w * 0.4, e.w * 0.68), 3.6);
    }
    circ(ctx, e.w * 0.26, e.h * 0.22, 11, e.c2);
    circ(ctx, e.w * 0.26, e.h * 0.22, 6, shade(e.c2, 1.2));
    poly(ctx, [[e.w * 0.2, e.h * 0.3], [e.w * 0.14, e.h * 0.58], [e.w * 0.26, e.h * 0.46], [e.w * 0.34, e.h * 0.58], [e.w * 0.32, e.h * 0.3]], shade(e.c2, 0.85));
  },
  hourglass(ctx, e) {
    shadow(ctx, e, 0.1);
    rect(ctx, -e.w / 2, -e.h / 2, e.w, 9, e.c2);
    rect(ctx, -e.w / 2, e.h / 2 - 9, e.w, 9, e.c2);
    line(ctx, -e.w * 0.42, -e.h / 2 + 9, -e.w * 0.42, e.h / 2 - 9, shade(e.c2, 0.8), 5);
    line(ctx, e.w * 0.42, -e.h / 2 + 9, e.w * 0.42, e.h / 2 - 9, shade(e.c2, 0.8), 5);
    poly(ctx, [[-e.w * 0.34, -e.h / 2 + 10], [e.w * 0.34, -e.h / 2 + 10], [0, -2]], alpha('#d8eef4', 0.55));
    poly(ctx, [[-e.w * 0.34, e.h / 2 - 10], [e.w * 0.34, e.h / 2 - 10], [0, 2]], alpha('#d8eef4', 0.55));
    poly(ctx, [[-e.w * 0.26, -e.h * 0.3], [e.w * 0.26, -e.h * 0.3], [0, -3]], e.c);
    poly(ctx, [[-e.w * 0.3, e.h / 2 - 11], [e.w * 0.3, e.h / 2 - 11], [0, e.h * 0.16]], e.c);
    line(ctx, 0, -3, 0, e.h * 0.16, e.c, 3);
    circ(ctx, -e.w / 2 + 6, -e.h / 2 + 4.5, 3, '#eec979');
    circ(ctx, e.w / 2 - 6, e.h / 2 - 4.5, 3, '#eec979');
  },
  compass(ctx, e) {
    shadow(ctx, e, 0.1);
    circ(ctx, 0, 0, e.w / 2, '#8a6a2f');
    circ(ctx, 0, 0, e.w / 2 - 5, e.c);
    const rng = makeRng(e.seed);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(ctx, Math.cos(a) * (e.w / 2 - 13), Math.sin(a) * (e.w / 2 - 13),
        Math.cos(a) * (e.w / 2 - 8), Math.sin(a) * (e.w / 2 - 8), '#5d4630', i % 3 ? 2 : 3.6);
    }
    const needle = rng.range(0, Math.PI * 2);
    poly(ctx, [[Math.cos(needle) * e.w * 0.36, Math.sin(needle) * e.w * 0.36],
      [Math.cos(needle + 1.9) * e.w * 0.12, Math.sin(needle + 1.9) * e.w * 0.12],
      [Math.cos(needle - 1.9) * e.w * 0.12, Math.sin(needle - 1.9) * e.w * 0.12]], '#c63a2e');
    poly(ctx, [[Math.cos(needle + Math.PI) * e.w * 0.36, Math.sin(needle + Math.PI) * e.w * 0.36],
      [Math.cos(needle + 1.9) * e.w * 0.12, Math.sin(needle + 1.9) * e.w * 0.12],
      [Math.cos(needle - 1.9) * e.w * 0.12, Math.sin(needle - 1.9) * e.w * 0.12]], '#31585e');
    circ(ctx, 0, 0, 5.4, '#8a6a2f');
    ctx.beginPath(); ctx.arc(0, -e.h / 2 - 8, 8, 0, Math.PI * 2);
    ctx.strokeStyle = '#8a6a2f'; ctx.lineWidth = 4; ctx.stroke();
    ell(ctx, -e.w * 0.18, -e.h * 0.2, e.w * 0.16, e.h * 0.1, 'rgba(255,255,255,0.5)', -0.6);
  },
  mushroom(ctx, e) {
    shadow(ctx, e, 0.1);
    poly(ctx, [[-e.w * 0.18, e.h / 2], [-e.w * 0.12, -e.h * 0.05], [e.w * 0.12, -e.h * 0.05], [e.w * 0.18, e.h / 2]], '#f3e5c3');
    ctx.beginPath();
    ctx.arc(0, -e.h * 0.02, e.w / 2, Math.PI, 0);
    ctx.quadraticCurveTo(0, e.h * 0.16, -e.w / 2, -e.h * 0.02);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    const rng = makeRng(e.seed);
    for (let i = 0; i < 7; i++) {
      const x = rng.range(-e.w * 0.38, e.w * 0.38);
      const y = -e.h * 0.02 - Math.sqrt(Math.max(0, (e.w / 2) ** 2 - x * x)) * rng.range(0.3, 0.85);
      circ(ctx, x, y, rng.range(3.4, 6.4), e.c2);
    }
    ell(ctx, -e.w * 0.2, -e.h * 0.3, e.w * 0.16, e.h * 0.1, 'rgba(255,255,255,0.45)', -0.5);
    if (e.lit) glow(ctx, 0, -e.h * 0.1, e.w * 0.85, '#a8e8c8', 0.5);
  },
  sled(ctx, e) {
    const dir = e.flip ? -1 : 1;
    shadow(ctx, e, 0.1);
    ctx.strokeStyle = shade(e.c2, 0.8);
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-dir * e.w / 2, e.h * 0.34);
    ctx.lineTo(dir * e.w * 0.34, e.h * 0.34);
    ctx.quadraticCurveTo(dir * e.w * 0.56, e.h * 0.3, dir * e.w * 0.52, e.h * 0.02);
    ctx.stroke();
    for (const f of [-0.34, 0.02, 0.34]) line(ctx, dir * f * e.w, e.h * 0.32, dir * f * e.w, e.h * 0.05, shade(e.c2, 0.85), 5);
    for (let i = 0; i < 4; i++) rect(ctx, -e.w / 2 + i * 4, -e.h * 0.14 + i * 9, e.w - i * 8, 7, shade(e.c, 1 - i * 0.07));
    rrect(ctx, -dir * e.w * 0.1 - 17, -e.h * 0.46, 34, 30, 6, e.c2);
    line(ctx, -dir * e.w * 0.1 - 17, -e.h * 0.31, -dir * e.w * 0.1 + 17, -e.h * 0.31, shade(e.c2, 0.7), 4);
    ctx.strokeStyle = 'rgba(90,64,40,0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dir * e.w * 0.5, e.h * 0.05);
    ctx.quadraticCurveTo(dir * e.w * 0.72, -e.h * 0.1, dir * e.w * 0.66, -e.h * 0.34);
    ctx.stroke();
  },
  drum(ctx, e) {
    shadow(ctx, e, 0.1);
    rect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, e.c);
    ctx.save();
    ctx.beginPath(); ctx.rect(-e.w / 2, -e.h / 2, e.w, e.h); ctx.clip();
    ctx.strokeStyle = e.c2;
    ctx.lineWidth = 4;
    const n = 6;
    for (let i = 0; i < n; i++) {
      const x = -e.w / 2 + (i * e.w) / (n - 1);
      line(ctx, x, -e.h / 2 + 4, x + e.w / (n - 1) / 2, e.h / 2 - 4, e.c2, 3.4);
      line(ctx, x + e.w / (n - 1), -e.h / 2 + 4, x + e.w / (n - 1) / 2, e.h / 2 - 4, alpha(e.c2, 0.8), 3.4);
    }
    wash(ctx, e, 0.14);
    ctx.restore();
    ell(ctx, 0, -e.h / 2, e.w / 2, 9, '#f3e5c3');
    ell(ctx, 0, -e.h / 2, e.w * 0.38, 6, '#e8d9b0');
    line(ctx, -e.w * 0.3, -e.h / 2 - 26, -e.w * 0.08, -e.h / 2 - 4, '#8a6136', 5);
    circ(ctx, -e.w * 0.32, -e.h / 2 - 29, 6, '#a87c4a');
    line(ctx, e.w * 0.34, -e.h / 2 - 22, e.w * 0.1, -e.h / 2 - 4, '#8a6136', 5);
    circ(ctx, e.w * 0.36, -e.h / 2 - 25, 6, '#a87c4a');
  },
  key(ctx, e) {
    const dir = e.flip ? -1 : 1;
    ctx.strokeStyle = e.c;
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(-dir * e.w * 0.3, 0, e.w * 0.2, 0, Math.PI * 2); ctx.stroke();
    line(ctx, -dir * e.w * 0.12, 0, dir * e.w * 0.46, 0, e.c, 8);
    rect(ctx, dir * e.w * 0.3 - 4, 0, 8, e.h * 0.34, e.c);
    rect(ctx, dir * e.w * 0.44 - 4, 0, 8, e.h * 0.46, shade(e.c, 0.92));
    circ(ctx, -dir * e.w * 0.3, 0, 5, e.c2);
    if (e.lit) glow(ctx, 0, 0, e.w * 0.7, '#eec979', 0.45);
    speckle(ctx, e, 8, shade(e.c, 1.3), 2.2, 0.7);
  },
};
