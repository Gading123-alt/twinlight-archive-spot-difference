// Painters for the living and weather side of the paintings:
// trees, water, sky furniture, reef life, snow and sand.

import { rect, rrect, circ, ell, tri, line, poly, glow, speckle, wash, shadow, shade, alpha } from './primitives.js';
import { makeRng } from './rng.js';

export const nature = {
  tree(ctx, e) {
    shadow(ctx, e, 0.1);
    const lean = e.flip ? -1 : 1;
    poly(ctx, [[-7, e.h / 2], [-3, -e.h * 0.05], [lean * e.w * 0.16, -e.h * 0.3], [7, e.h / 2]], e.c2);
    line(ctx, 0, -e.h * 0.02, -e.w * 0.3, -e.h * 0.3, e.c2, 6);
    line(ctx, lean * 4, -e.h * 0.12, lean * e.w * 0.34, -e.h * 0.38, e.c2, 5);
    const rng = makeRng(e.seed);
    const blobs = [[0, -0.34, 0.46], [-0.3, -0.2, 0.34], [0.3, -0.22, 0.36], [-0.14, -0.46, 0.3], [0.16, -0.44, 0.32], [0, -0.14, 0.4]];
    for (const [fx, fy, fr] of blobs) {
      circ(ctx, fx * e.w + rng.range(-3, 3), fy * e.h, fr * e.w * 0.62, shade(e.c, rng.range(0.82, 1.12)));
    }
    for (let i = 0; i < 26; i++) {
      circ(ctx, rng.range(-e.w * 0.42, e.w * 0.42), rng.range(-e.h * 0.52, -e.h * 0.08),
        rng.range(2.4, 5), alpha(shade(e.c, rng.range(1.15, 1.4)), 0.8));
    }
  },
  pine(ctx, e) {
    shadow(ctx, e, 0.1);
    rect(ctx, -4, e.h * 0.28, 8, e.h * 0.22, e.c2);
    for (let i = 0; i < 4; i++) {
      const w = e.w * (1 - i * 0.2), y = e.h / 2 - i * e.h * 0.21;
      tri(ctx, -w / 2, y, 0, y - e.h * 0.34, w / 2, y, shade(e.c, 0.85 + i * 0.1));
      tri(ctx, -w / 2, y, 0, y - e.h * 0.34, 0, y, alpha('#ffffff', 0.16));
    }
    const rng = makeRng(e.seed);
    for (let i = 0; i < 12; i++) circ(ctx, rng.range(-e.w * 0.36, e.w * 0.36), rng.range(-e.h * 0.42, e.h * 0.3), 2.6, 'rgba(255,255,255,0.75)');
    circ(ctx, 0, -e.h / 2 - 4, 5, '#eec979');
  },
  palm(ctx, e) {
    shadow(ctx, e, 0.1);
    const lean = e.flip ? -1 : 1;
    ctx.strokeStyle = e.c2;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, e.h / 2);
    ctx.quadraticCurveTo(lean * e.w * 0.1, 0, lean * e.w * 0.34, -e.h * 0.42);
    ctx.stroke();
    ctx.strokeStyle = alpha(shade(e.c2, 0.7), 0.7);
    ctx.lineWidth = 2;
    for (let i = 1; i < 6; i++) {
      const t = i / 6;
      line(ctx, lean * e.w * 0.3 * t * t - 5, e.h / 2 - e.h * 0.92 * t, lean * e.w * 0.3 * t * t + 5, e.h / 2 - e.h * 0.92 * t, alpha(shade(e.c2, 0.7), 0.7), 2);
    }
    const tx = lean * e.w * 0.34, ty = -e.h * 0.42;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.15);
      ctx.strokeStyle = shade(e.c, 0.9 + (i % 3) * 0.12);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * e.w * 0.42, ty - Math.sin(a) * e.h * 0.3,
        tx + Math.cos(a) * e.w * 0.62, ty - Math.sin(a) * e.h * 0.16 + 16);
      ctx.stroke();
    }
    circ(ctx, tx - 7, ty + 8, 7, '#7a5230');
    circ(ctx, tx + 8, ty + 10, 6, '#8a6136');
  },
  cactus(ctx, e) {
    shadow(ctx, e, 0.1);
    rrect(ctx, -e.w * 0.2, -e.h / 2, e.w * 0.4, e.h, e.w * 0.2, e.c);
    rrect(ctx, -e.w * 0.52, -e.h * 0.28, e.w * 0.26, e.h * 0.42, e.w * 0.13, shade(e.c, 0.92));
    rrect(ctx, -e.w * 0.52, -e.h * 0.02, e.w * 0.4, e.h * 0.16, e.w * 0.08, shade(e.c, 0.92));
    rrect(ctx, e.w * 0.28, -e.h * 0.42, e.w * 0.26, e.h * 0.5, e.w * 0.13, shade(e.c, 1.05));
    rrect(ctx, e.w * 0.06, -e.h * 0.1, e.w * 0.4, e.h * 0.16, e.w * 0.08, shade(e.c, 1.05));
    ctx.strokeStyle = alpha(shade(e.c, 0.65), 0.75);
    ctx.lineWidth = 2;
    for (const f of [-0.1, 0.02, 0.13]) line(ctx, f * e.w, -e.h / 2 + 8, f * e.w, e.h / 2 - 6, alpha(shade(e.c, 0.65), 0.75), 2);
    const rng = makeRng(e.seed);
    for (let i = 0; i < 9; i++) circ(ctx, rng.range(-e.w * 0.4, e.w * 0.44), rng.range(-e.h * 0.42, e.h * 0.4), 2, '#e8f2d8');
    circ(ctx, 0, -e.h / 2 - 5, 8, e.c2);
    circ(ctx, 0, -e.h / 2 - 5, 3.6, '#ffe9a8');
  },
  sun(ctx, e) {
    glow(ctx, 0, 0, e.w * 1.15, e.c, 0.65);
    circ(ctx, 0, 0, e.w / 2, e.c);
    circ(ctx, -e.w * 0.14, -e.w * 0.14, e.w * 0.3, alpha('#fff6da', 0.75));
    ctx.strokeStyle = alpha(e.c, 0.75);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * e.w * 0.58, Math.sin(a) * e.w * 0.58);
      ctx.lineTo(Math.cos(a) * e.w * 0.74, Math.sin(a) * e.w * 0.74);
      ctx.stroke();
    }
  },
  moon(ctx, e) {
    glow(ctx, 0, 0, e.w * 0.95, '#f5ecc8', 0.5);
    circ(ctx, 0, 0, e.w / 2, e.c);
    circ(ctx, e.w * 0.24, -e.w * 0.14, e.w * 0.42, e.c2);
    const rng = makeRng(e.seed);
    for (let i = 0; i < 6; i++) circ(ctx, rng.range(-e.w * 0.34, 0), rng.range(-e.w * 0.3, e.w * 0.34), rng.range(2.5, 5.5), alpha(shade(e.c, 0.86), 0.8));
  },
  cloud(ctx, e) {
    const rng = makeRng(e.seed);
    ell(ctx, 0, 4, e.w * 0.5, e.h * 0.36, alpha(shade(e.c, 0.88), 0.92));
    for (const [fx, fy, fr] of [[-0.3, 0, 0.3], [-0.08, -0.22, 0.38], [0.2, -0.14, 0.34], [0.38, 0.04, 0.26]]) {
      ell(ctx, fx * e.w, fy * e.h, fr * e.w * 0.62, fr * e.h * 0.9, alpha(e.c, 0.96));
    }
    for (let i = 0; i < 8; i++) ell(ctx, rng.range(-e.w * 0.4, e.w * 0.4), rng.range(-e.h * 0.3, e.h * 0.1), rng.range(8, 18), rng.range(4, 7), alpha('#ffffff', 0.5));
  },
  star(ctx, e) {
    if (e.lit) glow(ctx, 0, 0, e.w * 1.5, '#ffeec0', 0.7);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? e.w * 0.22 : e.w / 2;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
  },
  bird(ctx, e) {
    const dir = e.flip ? -1 : 1;
    ell(ctx, 0, 0, e.w * 0.42, e.h * 0.32, e.c);
    circ(ctx, dir * e.w * 0.36, -e.h * 0.3, e.w * 0.2, shade(e.c, 1.08));
    tri(ctx, dir * e.w * 0.52, -e.h * 0.3, dir * e.w * 0.78, -e.h * 0.18, dir * e.w * 0.5, -e.h * 0.08, '#f2a03d');
    circ(ctx, dir * e.w * 0.4, -e.h * 0.34, 2.6, '#241a10');
    poly(ctx, [[-dir * e.w * 0.1, -e.h * 0.1], [-dir * e.w * 0.34, -e.h * 0.62], [dir * e.w * 0.18, -e.h * 0.3]], shade(e.c, 0.78));
    poly(ctx, [[-dir * e.w * 0.36, 0], [-dir * e.w * 0.72, -e.h * 0.28], [-dir * e.w * 0.62, e.h * 0.24]], shade(e.c, 0.68));
    ell(ctx, dir * e.w * 0.08, e.h * 0.14, e.w * 0.26, e.h * 0.18, alpha('#ffffff', 0.55));
  },
  wave(ctx, e) {
    ctx.strokeStyle = alpha(e.c, 0.85);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, 0);
    ctx.quadraticCurveTo(-e.w / 4, -e.h / 2, 0, 0);
    ctx.quadraticCurveTo(e.w / 4, e.h / 2, e.w / 2, 0);
    ctx.stroke();
    ctx.strokeStyle = alpha('#ffffff', 0.55);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-e.w / 2 + 6, 5);
    ctx.quadraticCurveTo(-e.w / 4, -e.h / 2 + 6, 2, 5);
    ctx.stroke();
  },
  mountain(ctx, e) {
    poly(ctx, [[-e.w / 2, e.h / 2], [-e.w * 0.12, -e.h / 2], [e.w * 0.2, -e.h * 0.14], [e.w / 2, e.h / 2]], e.c);
    poly(ctx, [[-e.w * 0.12, -e.h / 2], [e.w * 0.2, -e.h * 0.14], [e.w * 0.08, e.h / 2], [-e.w * 0.02, e.h / 2]], shade(e.c, 0.78));
    poly(ctx, [[-e.w * 0.24, -e.h * 0.24], [-e.w * 0.12, -e.h / 2], [0, -e.h * 0.26], [-e.w * 0.06, -e.h * 0.14], [-e.w * 0.14, -e.h * 0.2]], e.c2);
    speckle(ctx, e, 30, shade(e.c, 0.7), 3.4, 0.8);
  },
  dune(ctx, e) {
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, e.h / 2);
    ctx.quadraticCurveTo(-e.w * 0.1, -e.h / 2, e.w / 2, e.h * 0.18);
    ctx.lineTo(e.w / 2, e.h / 2);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    ctx.strokeStyle = alpha(shade(e.c, 1.18), 0.9);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, e.h / 2);
    ctx.quadraticCurveTo(-e.w * 0.1, -e.h / 2, e.w / 2, e.h * 0.18);
    ctx.stroke();
    speckle(ctx, e, 34, shade(e.c, 0.85), 2.4, 0.9);
  },
  rock(ctx, e) {
    shadow(ctx, e, 0.12);
    poly(ctx, [[-e.w / 2, e.h / 2], [-e.w * 0.34, -e.h * 0.2], [-e.w * 0.05, -e.h / 2], [e.w * 0.34, -e.h * 0.3], [e.w / 2, e.h / 2]], e.c);
    poly(ctx, [[-e.w * 0.05, -e.h / 2], [e.w * 0.34, -e.h * 0.3], [e.w / 2, e.h / 2], [e.w * 0.05, e.h / 2]], shade(e.c, 0.76));
    speckle(ctx, e, 18, shade(e.c, 1.2), 2.6, 0.85);
  },
  coral(ctx, e) {
    ctx.strokeStyle = e.c;
    ctx.lineCap = 'round';
    const branch = (x, y, angle, len, width, depth) => {
      const x2 = x + Math.cos(angle) * len, y2 = y + Math.sin(angle) * len;
      ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
      circ(ctx, x2, y2, width * 0.62, shade(e.c, 1.22));
      if (depth <= 0) return;
      branch(x2, y2, angle - 0.5, len * 0.72, width * 0.72, depth - 1);
      branch(x2, y2, angle + 0.44, len * 0.76, width * 0.72, depth - 1);
    };
    branch(0, e.h / 2, -Math.PI / 2 + (e.flip ? 0.24 : -0.1), e.h * 0.42, Math.max(6, e.w * 0.13), 3);
    ell(ctx, 0, e.h / 2, e.w * 0.4, 8, shade(e.c, 0.7));
  },
  anemone(ctx, e) {
    ell(ctx, 0, e.h * 0.3, e.w * 0.42, e.h * 0.24, shade(e.c, 0.8));
    const rng = makeRng(e.seed);
    ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) {
      const a = Math.PI + (i / 15) * Math.PI;
      const len = e.h * rng.range(0.4, 0.62);
      ctx.strokeStyle = shade(e.c, rng.range(0.95, 1.25));
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * e.w * 0.18, e.h * 0.26);
      ctx.quadraticCurveTo(Math.cos(a) * e.w * 0.34, e.h * 0.26 - len * 0.6,
        Math.cos(a) * e.w * 0.46, e.h * 0.26 - len);
      ctx.stroke();
      circ(ctx, Math.cos(a) * e.w * 0.46, e.h * 0.26 - len, 4, e.c2);
    }
  },
  fish(ctx, e) {
    const dir = e.flip ? -1 : 1;
    poly(ctx, [[-dir * e.w * 0.34, 0], [-dir * e.w * 0.62, -e.h * 0.44], [-dir * e.w * 0.62, e.h * 0.44]], shade(e.c, 0.8));
    ell(ctx, 0, 0, e.w * 0.46, e.h * 0.42, e.c);
    poly(ctx, [[-dir * e.w * 0.05, -e.h * 0.3], [dir * e.w * 0.16, -e.h * 0.66], [dir * e.w * 0.3, -e.h * 0.24]], shade(e.c, 0.85));
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0, e.w * 0.46, e.h * 0.42, 0, 0, Math.PI * 2); ctx.clip();
    for (const f of [-0.18, 0.08]) rect(ctx, dir * f * e.w - 5, -e.h / 2, 10, e.h, alpha(e.c2, 0.9));
    ell(ctx, dir * e.w * 0.16, e.h * 0.18, e.w * 0.3, e.h * 0.2, alpha('#ffffff', 0.4));
    ctx.restore();
    circ(ctx, dir * e.w * 0.3, -e.h * 0.12, 4.4, '#ffffff');
    circ(ctx, dir * e.w * 0.31, -e.h * 0.12, 2.4, '#241a10');
  },
  turtle(ctx, e) {
    const dir = e.flip ? -1 : 1;
    ell(ctx, -dir * e.w * 0.3, e.h * 0.3, e.w * 0.2, e.h * 0.16, shade(e.c, 0.8), dir * 0.6);
    ell(ctx, dir * e.w * 0.3, e.h * 0.32, e.w * 0.22, e.h * 0.16, shade(e.c, 0.85), -dir * 0.5);
    ell(ctx, 0, 0, e.w * 0.46, e.h * 0.44, e.c);
    ell(ctx, 0, -e.h * 0.06, e.w * 0.36, e.h * 0.32, shade(e.c, 1.14));
    ctx.strokeStyle = alpha(shade(e.c, 0.62), 0.85);
    ctx.lineWidth = 2.4;
    for (const f of [-0.2, 0, 0.2]) { ctx.beginPath(); ctx.ellipse(f * e.w, -e.h * 0.06, e.w * 0.11, e.h * 0.2, 0, 0, Math.PI * 2); ctx.stroke(); }
    circ(ctx, dir * e.w * 0.52, -e.h * 0.08, e.w * 0.14, shade(e.c, 1.05));
    circ(ctx, dir * e.w * 0.56, -e.h * 0.12, 2.6, '#241a10');
  },
  bubble(ctx, e) {
    circ(ctx, 0, 0, e.w / 2, alpha(e.c, 0.16));
    ctx.beginPath(); ctx.arc(0, 0, e.w / 2, 0, Math.PI * 2);
    ctx.strokeStyle = alpha('#ffffff', 0.75); ctx.lineWidth = 2; ctx.stroke();
    ell(ctx, -e.w * 0.18, -e.h * 0.2, e.w * 0.14, e.h * 0.09, alpha('#ffffff', 0.85), -0.6);
  },
  flower(ctx, e) {
    line(ctx, 0, e.h / 2, 0, 0, '#3f7a4a', 3.4);
    ell(ctx, -6, e.h * 0.24, 8, 4, '#57a05a', -0.6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ell(ctx, Math.cos(a) * e.w * 0.26, -e.h * 0.18 + Math.sin(a) * e.h * 0.2, e.w * 0.22, e.h * 0.16, e.c, a);
    }
    circ(ctx, 0, -e.h * 0.18, e.w * 0.17, e.c2);
  },
  plant(ctx, e) {
    poly(ctx, [[-e.w * 0.3, e.h / 2], [-e.w * 0.22, e.h * 0.12], [e.w * 0.22, e.h * 0.12], [e.w * 0.3, e.h / 2]], e.c2);
    rect(ctx, -e.w * 0.3, e.h * 0.04, e.w * 0.6, 8, shade(e.c2, 1.15));
    const rng = makeRng(e.seed);
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + rng.range(-0.85, 0.85);
      const len = e.h * rng.range(0.36, 0.58);
      ctx.strokeStyle = shade(e.c, rng.range(0.85, 1.2));
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, e.h * 0.08);
      ctx.quadraticCurveTo(Math.cos(a) * len * 0.5, e.h * 0.08 + Math.sin(a) * len * 0.7,
        Math.cos(a) * len, e.h * 0.08 + Math.sin(a) * len);
      ctx.stroke();
      ell(ctx, Math.cos(a) * len, e.h * 0.08 + Math.sin(a) * len, 9, 5, shade(e.c, 1.15), a);
    }
  },
  snowman(ctx, e) {
    shadow(ctx, e, 0.1);
    circ(ctx, 0, e.h * 0.26, e.w * 0.42, '#f4f8fc');
    circ(ctx, 0, -e.h * 0.2, e.w * 0.3, '#ffffff');
    ell(ctx, -e.w * 0.12, -e.h * 0.3, e.w * 0.14, e.h * 0.1, 'rgba(190,220,245,0.7)');
    circ(ctx, -e.w * 0.11, -e.h * 0.26, 3, '#241a10');
    circ(ctx, e.w * 0.11, -e.h * 0.26, 3, '#241a10');
    tri(ctx, 0, -e.h * 0.18, e.w * 0.34, -e.h * 0.12, 0, -e.h * 0.1, '#ef7d1a');
    rect(ctx, -e.w * 0.3, -e.h * 0.52, e.w * 0.6, 7, e.c);
    rect(ctx, -e.w * 0.2, -e.h * 0.78, e.w * 0.4, e.h * 0.28, shade(e.c, 0.9));
    rect(ctx, -e.w * 0.24, -e.h * 0.02, e.w * 0.48, 11, e.c2);
    rect(ctx, e.w * 0.1, 0, 11, e.h * 0.3, shade(e.c2, 0.9));
    line(ctx, -e.w * 0.34, e.h * 0.08, -e.w * 0.72, -e.h * 0.22, '#5d4028', 4.4);
    line(ctx, e.w * 0.34, e.h * 0.08, e.w * 0.7, -e.h * 0.3, '#5d4028', 4.4);
    circ(ctx, 0, e.h * 0.18, 3.4, '#241a10');
    circ(ctx, 0, e.h * 0.34, 3.4, '#241a10');
  },
  grass(ctx, e) {
    ctx.strokeStyle = e.c;
    ctx.lineCap = 'round';
    const rng = makeRng(e.seed);
    for (let i = 0; i < 11; i++) {
      const x = rng.range(-e.w / 2, e.w / 2);
      ctx.lineWidth = rng.range(2.4, 4);
      ctx.strokeStyle = shade(e.c, rng.range(0.8, 1.25));
      ctx.beginPath();
      ctx.moveTo(x, e.h / 2);
      ctx.quadraticCurveTo(x + rng.range(-4, 4), 0, x + rng.range(-11, 11), -e.h / 2 * rng.range(0.7, 1));
      ctx.stroke();
    }
  },
};
