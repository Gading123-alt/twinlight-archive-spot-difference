// Painters for built things: walls, roofs, windows, stalls, towers.
// Each painter receives a context already translated to the element
// centre (and mirrored when the element is flipped) plus the element.

import { rect, rrect, circ, ell, tri, line, poly, glow, speckle, wash, outline, shadow, shade, alpha } from './primitives.js';
import { makeRng } from './rng.js';

export const architecture = {
  building(ctx, e) {
    shadow(ctx, e);
    rect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, e.c);
    // stone courses
    const rng = makeRng(e.seed);
    ctx.fillStyle = alpha(shade(e.c, 0.82), 0.5);
    for (let y = -e.h / 2 + 14; y < e.h / 2 - 6; y += 16) ctx.fillRect(-e.w / 2, y, e.w, 2);
    for (let i = 0; i < e.w / 9; i++) ctx.fillRect(rng.range(-e.w / 2, e.w / 2), rng.range(-e.h / 2, e.h / 2), 12, 2);
    rect(ctx, -e.w / 2, e.h / 2 - 12, e.w, 12, shade(e.c, 0.72));
    rect(ctx, -e.w / 2, -e.h / 2, e.w, 7, shade(e.c, 1.14));
    wash(ctx, e, 0.13);
    outline(ctx, e);
  },
  roof(ctx, e) {
    poly(ctx, [[-e.w / 2, e.h / 2], [0, -e.h / 2], [e.w / 2, e.h / 2]], e.c);
    poly(ctx, [[0, -e.h / 2], [e.w / 2, e.h / 2], [0, e.h / 2]], shade(e.c, 0.8));
    ctx.strokeStyle = alpha(shade(e.c, 0.6), 0.65);
    ctx.lineWidth = 2;
    for (let t = 0.22; t < 1; t += 0.2) {
      ctx.beginPath();
      ctx.moveTo(-e.w / 2 * (1 - t) - 2, -e.h / 2 + e.h * t);
      ctx.lineTo(e.w / 2 * (1 - t) + 2, -e.h / 2 + e.h * t);
      ctx.stroke();
    }
    line(ctx, 0, -e.h / 2, 0, e.h / 2, alpha(shade(e.c, 0.55), 0.7), 3);
    circ(ctx, 0, -e.h / 2 - 3, 5, shade(e.c, 1.25));
  },
  dome(ctx, e) {
    shadow(ctx, e, 0.1);
    ctx.beginPath();
    ctx.arc(0, e.h / 2, e.w / 2, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, e.h / 2, e.w / 2, Math.PI * 1.5, 0);
    ctx.lineTo(0, e.h / 2);
    ctx.closePath();
    ctx.fillStyle = shade(e.c, 0.82);
    ctx.fill();
    ctx.strokeStyle = alpha(shade(e.c, 0.6), 0.6);
    ctx.lineWidth = 2;
    for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
      ctx.beginPath();
      ctx.moveTo(f * e.w * 0.42, e.h / 2 - Math.sqrt(Math.max(0, (e.w / 2) ** 2 - (f * e.w / 2) ** 2)) * 0.98);
      ctx.quadraticCurveTo(f * e.w * 0.62, e.h / 2 - e.w * 0.2, f * e.w / 2, e.h / 2);
      ctx.stroke();
    }
    rect(ctx, -e.w / 2 - 4, e.h / 2 - 6, e.w + 8, 9, shade(e.c, 0.7));
    line(ctx, 0, -e.h / 2 - 14, 0, -e.h / 2 + 4, '#8a6a2f', 3);
    circ(ctx, 0, -e.h / 2 - 17, 6, '#eec979');
  },
  window(ctx, e) {
    if (e.lit) glow(ctx, 0, 0, e.w * 1.5, '#ffca6a', 0.55);
    rrect(ctx, -e.w / 2 - 3, -e.h / 2 - 3, e.w + 6, e.h + 6, 4, shade(e.c2, 0.9));
    rect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, e.lit ? e.c : '#33455c');
    if (e.lit) {
      rect(ctx, -e.w / 2, -e.h / 2, e.w, e.h * 0.45, alpha('#ffe9b0', 0.55));
      // a curtain silhouette, different in every window
      const rng = makeRng(e.seed);
      poly(ctx, [[-e.w / 2, -e.h / 2], [-e.w / 2 + e.w * rng.range(0.25, 0.45), -e.h / 2],
        [-e.w / 2 + 3, e.h / 2], [-e.w / 2, e.h / 2]], 'rgba(160,74,44,0.75)');
      if (rng.chance(0.4)) circ(ctx, e.w * 0.16, e.h * 0.1, 5, 'rgba(90,50,30,0.8)');
    } else {
      poly(ctx, [[-e.w / 2, e.h / 2], [-e.w / 6, -e.h / 2], [e.w / 6, -e.h / 2], [-e.w / 2 + 4, e.h / 2]],
        'rgba(190,220,240,0.35)');
    }
    line(ctx, 0, -e.h / 2, 0, e.h / 2, shade(e.c2, 0.85), 3);
    line(ctx, -e.w / 2, 0, e.w / 2, 0, shade(e.c2, 0.85), 3);
    rect(ctx, -e.w / 2 - 5, e.h / 2 + 2, e.w + 10, 5, shade(e.c2, 1.1));
  },
  door(ctx, e) {
    rrect(ctx, -e.w / 2 - 4, -e.h / 2 - 5, e.w + 8, e.h + 5, 6, shade(e.c2, 1.15));
    rrect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, 5, e.c);
    ctx.strokeStyle = alpha(shade(e.c, 0.6), 0.8);
    ctx.lineWidth = 2;
    for (const f of [-0.25, 0, 0.25]) line(ctx, f * e.w, -e.h / 2 + 4, f * e.w, e.h / 2 - 4, alpha(shade(e.c, 0.6), 0.8), 2);
    rect(ctx, -e.w / 2 + 4, -e.h * 0.32, e.w - 8, e.h * 0.2, alpha(shade(e.c, 1.18), 0.8));
    circ(ctx, e.w * 0.32, 2, 4, '#eec979');
    circ(ctx, e.w * 0.32, 2, 1.8, '#8a6a2f');
    if (e.lit) glow(ctx, 0, -e.h * 0.22, e.w * 0.9, '#ffca6a', 0.4);
    wash(ctx, e, 0.1);
  },
  chimney(ctx, e) {
    rect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, e.c);
    rect(ctx, -e.w / 2 - 3, -e.h / 2 - 5, e.w + 6, 8, shade(e.c, 0.75));
    speckle(ctx, e, 14, shade(e.c, 0.7), 3);
    const rng = makeRng(e.seed);
    for (let i = 0; i < 4; i++) {
      ell(ctx, rng.range(-4, 10) + i * 5, -e.h / 2 - 14 - i * 13, 8 + i * 3.4, 6 + i * 2.2,
        `rgba(235,230,222,${0.5 - i * 0.1})`);
    }
    wash(ctx, e, 0.12);
  },
  sign(ctx, e) {
    shadow(ctx, e, 0.08);
    rrect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, 5, e.c);
    rrect(ctx, -e.w / 2 + 3, -e.h / 2 + 3, e.w - 6, e.h - 6, 4, shade(e.c, 1.12));
    // painted lettering: bars of unequal length, like a real shop sign
    const rng = makeRng(e.seed);
    let x = -e.w / 2 + 10;
    ctx.fillStyle = e.c2;
    while (x < e.w / 2 - 14) {
      const lw = rng.range(5, 11);
      ctx.fillRect(x, -5, lw, 10);
      ctx.fillRect(x, -5, lw, 3);
      x += lw + rng.range(4, 8);
    }
    circ(ctx, -e.w / 2 + 6, 0, 2.6, '#eec979');
    circ(ctx, e.w / 2 - 6, 0, 2.6, '#eec979');
  },
  awning(ctx, e) {
    shadow(ctx, e, 0.1);
    const stripes = 7;
    for (let i = 0; i < stripes; i++) {
      const x = -e.w / 2 + (i * e.w) / stripes;
      const w = e.w / stripes;
      poly(ctx, [[x, -e.h / 2], [x + w, -e.h / 2], [x + w + 5, e.h / 2 - 7], [x - 5, e.h / 2 - 7]],
        i % 2 ? e.c2 : e.c);
      circ(ctx, x + w / 2, e.h / 2 - 7, w / 2, i % 2 ? shade(e.c2, 0.92) : shade(e.c, 0.92));
    }
    line(ctx, -e.w / 2, -e.h / 2, e.w / 2, -e.h / 2, shade(e.c, 0.6), 4);
    wash(ctx, e, 0.08);
  },
  stall(ctx, e) {
    shadow(ctx, e);
    rect(ctx, -e.w / 2, -e.h / 2 + 18, e.w, e.h - 18, e.c);
    rect(ctx, -e.w / 2 - 6, -e.h / 2 + 10, e.w + 12, 12, shade(e.c, 1.22));
    ctx.fillStyle = alpha(shade(e.c, 0.7), 0.8);
    for (let x = -e.w / 2 + 12; x < e.w / 2 - 6; x += 20) ctx.fillRect(x, -e.h / 2 + 24, 3, e.h - 30);
    line(ctx, -e.w / 2 + 6, -e.h / 2 + 12, -e.w / 2 + 6, -e.h / 2 - 34, shade(e.c, 0.65), 5);
    line(ctx, e.w / 2 - 6, -e.h / 2 + 12, e.w / 2 - 6, -e.h / 2 - 34, shade(e.c, 0.65), 5);
    wash(ctx, e, 0.12);
    outline(ctx, e);
  },
  tower(ctx, e) {
    shadow(ctx, e);
    poly(ctx, [[-e.w / 2, e.h / 2], [-e.w * 0.38, -e.h / 2], [e.w * 0.38, -e.h / 2], [e.w / 2, e.h / 2]], e.c);
    const rng = makeRng(e.seed);
    ctx.fillStyle = alpha(shade(e.c, 0.8), 0.55);
    for (let y = -e.h / 2 + 18; y < e.h / 2 - 8; y += 20) {
      const t = (y + e.h / 2) / e.h;
      const half = e.w * (0.38 + 0.12 * t);
      ctx.fillRect(-half, y, half * 2, 2.5);
      for (let i = 0; i < 3; i++) ctx.fillRect(rng.range(-half, half), y + 6, 13, 2.5);
    }
    rect(ctx, -e.w * 0.44, -e.h / 2 - 8, e.w * 0.88, 12, shade(e.c, 0.78));
    wash(ctx, e, 0.14);
  },
  clockface(ctx, e) {
    if (e.lit) glow(ctx, 0, 0, e.w * 0.85, '#ffca6a', 0.5);
    circ(ctx, 0, 0, e.w / 2, '#8a6a2f');
    circ(ctx, 0, 0, e.w / 2 - 5, e.lit ? '#ffedb8' : '#e9dfc8');
    const rng = makeRng(e.seed);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r1 = e.w / 2 - 13, r2 = e.w / 2 - (i % 3 ? 9 : 7);
      line(ctx, Math.cos(a) * r1, Math.sin(a) * r1, Math.cos(a) * r2, Math.sin(a) * r2, '#4a3820', i % 3 ? 2 : 4);
    }
    const hourA = rng.range(0, Math.PI * 2);
    const minA = hourA + rng.range(0.8, 2.6);
    line(ctx, 0, 0, Math.cos(hourA) * e.w * 0.24, Math.sin(hourA) * e.w * 0.24, '#33240f', 6);
    line(ctx, 0, 0, Math.cos(minA) * e.w * 0.36, Math.sin(minA) * e.w * 0.36, '#33240f', 4);
    circ(ctx, 0, 0, 5, '#8a6a2f');
  },
  arch(ctx, e) {
    shadow(ctx, e, 0.08);
    rect(ctx, -e.w / 2, -e.h / 2, e.w * 0.2, e.h, e.c);
    rect(ctx, e.w / 2 - e.w * 0.2, -e.h / 2, e.w * 0.2, e.h, e.c);
    ctx.beginPath();
    ctx.arc(0, -e.h / 2 + e.w * 0.28, e.w / 2, Math.PI, 0);
    ctx.arc(0, -e.h / 2 + e.w * 0.28, e.w * 0.3, 0, Math.PI, true);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    speckle(ctx, e, 26, shade(e.c, 0.78), 3.4);
    circ(ctx, 0, -e.h / 2 + 6, 9, shade(e.c, 1.2));
    wash(ctx, e, 0.1);
  },
  bridge(ctx, e) {
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, e.h / 2);
    ctx.quadraticCurveTo(0, -e.h * 0.9, e.w / 2, e.h / 2);
    ctx.lineTo(e.w / 2, e.h / 2 + 10);
    ctx.quadraticCurveTo(0, -e.h * 0.55, -e.w / 2, e.h / 2 + 10);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    ctx.strokeStyle = shade(e.c, 0.65);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, e.h / 2 - 16);
    ctx.quadraticCurveTo(0, -e.h * 1.05, e.w / 2, e.h / 2 - 16);
    ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      const t = i / 8, x = -e.w / 2 + e.w * t;
      const y = e.h / 2 - Math.sin(t * Math.PI) * e.h * 0.72;
      line(ctx, x, y - 16, x, y + 2, shade(e.c, 0.65), 3.4);
      if (i % 2 === 0) circ(ctx, x, y - 20, 4, '#eec979');
    }
    speckle(ctx, e, 20, shade(e.c, 0.8), 3);
  },
  lighthouse(ctx, e) {
    shadow(ctx, e);
    poly(ctx, [[-e.w / 2, e.h / 2], [-e.w * 0.3, -e.h / 2], [e.w * 0.3, -e.h / 2], [e.w / 2, e.h / 2]], e.c);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, e.h / 2); ctx.lineTo(-e.w * 0.3, -e.h / 2);
    ctx.lineTo(e.w * 0.3, -e.h / 2); ctx.lineTo(e.w / 2, e.h / 2);
    ctx.closePath(); ctx.clip();
    for (let i = 0; i < 4; i++) rect(ctx, -e.w / 2, -e.h / 2 + i * e.h * 0.26, e.w, e.h * 0.13, e.c2);
    wash(ctx, e, 0.16);
    ctx.restore();
    rect(ctx, -e.w * 0.42, -e.h / 2 - 10, e.w * 0.84, 10, '#4a3820');
    if (e.lit) {
      glow(ctx, 0, -e.h / 2 - 26, 54, '#ffe9a8', 0.85);
      poly(ctx, [[0, -e.h / 2 - 26], [150, -e.h / 2 - 62], [150, -e.h / 2 + 8]], 'rgba(255,233,168,0.20)');
    }
    rect(ctx, -13, -e.h / 2 - 40, 26, 30, e.lit ? '#ffe9a8' : '#33455c');
    tri(ctx, -20, -e.h / 2 - 40, 0, -e.h / 2 - 62, 20, -e.h / 2 - 40, shade(e.c2, 0.9));
  },
  tent(ctx, e) {
    shadow(ctx, e);
    tri(ctx, -e.w / 2, e.h / 2, 0, -e.h / 2, e.w / 2, e.h / 2, e.c);
    tri(ctx, 0, -e.h / 2, e.w / 2, e.h / 2, 0, e.h / 2, shade(e.c, 0.8));
    tri(ctx, -e.w * 0.16, e.h / 2, 0, -e.h * 0.05, e.w * 0.16, e.h / 2, e.lit ? '#ffd98a' : shade(e.c, 0.55));
    if (e.lit) glow(ctx, 0, e.h * 0.22, e.w * 0.4, '#ffca6a', 0.5);
    line(ctx, 0, -e.h / 2, 0, -e.h / 2 - 18, '#5d4028', 3);
    tri(ctx, 0, -e.h / 2 - 18, 24, -e.h / 2 - 12, 0, -e.h / 2 - 5, e.c2);
    line(ctx, -e.w / 2, e.h / 2, -e.w / 2 - 16, e.h / 2 + 6, 'rgba(60,44,26,0.7)', 2);
    line(ctx, e.w / 2, e.h / 2, e.w / 2 + 16, e.h / 2 + 6, 'rgba(60,44,26,0.7)', 2);
  },
  shelf(ctx, e) {
    rect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, shade(e.c, 0.85));
    const rng = makeRng(e.seed);
    const rows = Math.max(2, Math.round(e.h / 52));
    for (let r = 0; r < rows; r++) {
      const yBase = -e.h / 2 + ((r + 1) * e.h) / rows;
      let x = -e.w / 2 + 7;
      while (x < e.w / 2 - 14) {
        const bw = rng.range(8, 15), bh = rng.range(e.h / rows * 0.62, e.h / rows * 0.86);
        const bookColor = rng.pick(['#a83a32', '#2f5d8a', '#3f7a4a', '#c9973f', '#6e4a8a', '#b8642e', '#31585e', '#8a2f4a']);
        rect(ctx, x, yBase - bh - 5, bw, bh, bookColor);
        rect(ctx, x + 2, yBase - bh + 2, bw - 4, 3, 'rgba(243,229,195,0.8)');
        if (rng.chance(0.16)) { ctx.save(); ctx.translate(x + bw / 2, yBase - 5); ctx.rotate(0.22); rect(ctx, -bw / 2, -bh, bw, bh, shade(bookColor, 0.85)); ctx.restore(); }
        x += bw + rng.range(1.5, 5);
      }
      rect(ctx, -e.w / 2, yBase - 5, e.w, 6, e.c);
    }
    rect(ctx, -e.w / 2 - 4, -e.h / 2 - 6, e.w + 8, 9, shade(e.c, 1.15));
    wash(ctx, e, 0.1);
  },
  glasshouse(ctx, e) {
    shadow(ctx, e, 0.1);
    poly(ctx, [[-e.w / 2, e.h / 2], [-e.w / 2, -e.h * 0.08], [0, -e.h / 2], [e.w / 2, -e.h * 0.08], [e.w / 2, e.h / 2]],
      alpha(e.c, 0.42));
    // plants inside, seen through the glass
    const rng = makeRng(e.seed);
    for (let i = 0; i < 7; i++) {
      const x = rng.range(-e.w * 0.4, e.w * 0.4);
      ell(ctx, x, e.h / 2 - rng.range(14, 44), rng.range(13, 24), rng.range(18, 34),
        rng.pick(['#3f7a4a', '#57a05a', '#2e5d3a', '#7ab648']));
    }
    ctx.strokeStyle = e.c2;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, e.h / 2); ctx.lineTo(-e.w / 2, -e.h * 0.08); ctx.lineTo(0, -e.h / 2);
    ctx.lineTo(e.w / 2, -e.h * 0.08); ctx.lineTo(e.w / 2, e.h / 2);
    ctx.stroke();
    for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) {
      line(ctx, f * e.w / 2, e.h / 2, f * e.w * 0.28, -e.h * (0.5 - Math.abs(f) * 0.42), alpha(e.c2, 0.85), 2.6);
    }
    line(ctx, -e.w / 2, e.h * 0.16, e.w / 2, e.h * 0.16, alpha(e.c2, 0.85), 2.6);
    poly(ctx, [[-e.w * 0.36, e.h / 2], [-e.w * 0.1, -e.h * 0.3], [e.w * 0.05, -e.h * 0.3], [-e.w * 0.2, e.h / 2]],
      'rgba(255,255,255,0.20)');
    if (e.lit) glow(ctx, 0, 0, e.w * 0.55, '#cfe8a8', 0.3);
  },
  train(ctx, e) {
    shadow(ctx, e, 0.1);
    rrect(ctx, -e.w / 2, -e.h / 2, e.w, e.h * 0.78, 12, e.c);
    rect(ctx, -e.w / 2, -e.h / 2, e.w, 12, shade(e.c, 1.18));
    rect(ctx, -e.w / 2, e.h * 0.08, e.w, 9, e.c2);
    const wins = Math.max(3, Math.round(e.w / 52));
    for (let i = 0; i < wins; i++) {
      const x = -e.w / 2 + ((i + 0.5) * e.w) / wins;
      rrect(ctx, x - 15, -e.h / 2 + 20, 30, e.h * 0.34, 5, e.lit ? '#ffd98a' : '#2c3e52');
      if (e.lit && i % 2 === 0) circ(ctx, x, -e.h / 2 + 20 + e.h * 0.2, 6, 'rgba(90,50,30,0.85)');
    }
    for (const f of [-0.36, -0.14, 0.14, 0.36]) {
      circ(ctx, f * e.w, e.h / 2 - 8, 13, '#2b2118');
      circ(ctx, f * e.w, e.h / 2 - 8, 5.5, '#8a8f96');
    }
    if (e.lit) glow(ctx, e.w / 2 - 6, -e.h * 0.1, 34, '#ffe9a8', 0.8);
    circ(ctx, e.w / 2 - 6, -e.h * 0.1, 8, e.lit ? '#ffe9a8' : '#5a4632');
    wash(ctx, e, 0.1);
  },
  windmill(ctx, e) {
    shadow(ctx, e);
    poly(ctx, [[-e.w * 0.3, e.h / 2], [-e.w * 0.17, -e.h / 2], [e.w * 0.17, -e.h / 2], [e.w * 0.3, e.h / 2]], e.c);
    speckle(ctx, e, 22, shade(e.c, 0.82), 3);
    const rng = makeRng(e.seed);
    const baseA = rng.range(0, Math.PI / 2);
    for (let i = 0; i < 4; i++) {
      const a = baseA + (i * Math.PI) / 2;
      const bx = Math.cos(a) * e.w * 0.52, by = -e.h / 2 + Math.sin(a) * e.w * 0.52;
      line(ctx, 0, -e.h / 2, bx, by, '#5d4028', 5);
      ctx.save();
      ctx.translate(bx * 0.72, -e.h / 2 + (by + e.h / 2) * 0.72);
      ctx.rotate(a + Math.PI / 2);
      rect(ctx, -4, -e.w * 0.2, e.w * 0.24, e.w * 0.4, alpha(e.c2, 0.92));
      ctx.strokeStyle = shade(e.c2, 0.7);
      ctx.lineWidth = 1.6;
      for (let s = -2; s <= 2; s++) line(ctx, -4, s * e.w * 0.08, e.w * 0.24 - 4, s * e.w * 0.08, alpha(shade(e.c2, 0.7), 0.8), 1.6);
      ctx.restore();
    }
    circ(ctx, 0, -e.h / 2, 9, '#8a6a2f');
    rrect(ctx, -13, e.h / 2 - 46, 26, 46, 10, shade(e.c, 0.55));
  },
};
