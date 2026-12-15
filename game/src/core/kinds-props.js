// Painters for props and small life: lanterns, boats, barrels, flags,
// instruments, food, furniture — the details a forger loves to touch.

import { rect, rrect, circ, ell, tri, line, poly, glow, speckle, wash, shadow, shade, alpha } from './primitives.js';
import { makeRng } from './rng.js';

export const props = {
  lantern(ctx, e) {
    line(ctx, 0, -e.h / 2 - 16, 0, -e.h / 2, '#3d2c18', 2.6);
    if (e.lit) glow(ctx, 0, 0, e.w * 1.35, '#ffb347', 0.75);
    ell(ctx, 0, 0, e.w / 2, e.h / 2, e.lit ? e.c : shade(e.c, 0.55));
    ctx.strokeStyle = alpha(shade(e.c, 0.6), 0.85);
    ctx.lineWidth = 2;
    for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) {
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.abs(f) * e.w * 0.5 + 2, e.h / 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    line(ctx, -e.w / 2, 0, e.w / 2, 0, alpha(shade(e.c, 0.6), 0.7), 2);
    rect(ctx, -e.w * 0.3, -e.h / 2 - 4, e.w * 0.6, 7, '#8a6a2f');
    rect(ctx, -e.w * 0.3, e.h / 2 - 3, e.w * 0.6, 7, '#8a6a2f');
    line(ctx, 0, e.h / 2 + 4, 0, e.h / 2 + 16, e.c2, 3);
    circ(ctx, 0, e.h / 2 + 19, 4, e.c2);
    if (e.lit) ell(ctx, 0, 0, e.w * 0.2, e.h * 0.3, 'rgba(255,240,190,0.9)');
  },
  lamp(ctx, e) {
    shadow(ctx, e, 0.08);
    line(ctx, 0, e.h / 2, 0, -e.h * 0.3, '#33302e', 6);
    line(ctx, 0, e.h / 2, -11, e.h / 2, '#33302e', 7);
    line(ctx, 0, e.h / 2, 11, e.h / 2, '#33302e', 7);
    if (e.lit) glow(ctx, 0, -e.h * 0.42, e.w * 1.25, '#ffca6a', 0.8);
    poly(ctx, [[-e.w * 0.34, -e.h * 0.24], [-e.w * 0.24, -e.h * 0.58], [e.w * 0.24, -e.h * 0.58], [e.w * 0.34, -e.h * 0.24]],
      e.lit ? '#ffd98a' : '#46586e');
    tri(ctx, -e.w * 0.46, -e.h * 0.56, 0, -e.h * 0.82, e.w * 0.46, -e.h * 0.56, e.c);
    circ(ctx, 0, -e.h * 0.86, 4.4, '#eec979');
    line(ctx, 0, -e.h * 0.58, 0, -e.h * 0.24, '#33302e', 3);
  },
  boat(ctx, e) {
    const dir = e.flip ? -1 : 1;
    ell(ctx, 0, e.h * 0.52, e.w * 0.55, 8, 'rgba(20,40,60,0.35)');
    poly(ctx, [[-e.w / 2, -e.h * 0.05], [e.w / 2, -e.h * 0.05], [e.w * 0.34, e.h * 0.42], [-e.w * 0.3, e.h * 0.42]], e.c);
    rect(ctx, -e.w / 2, -e.h * 0.16, e.w, 11, shade(e.c, 1.2));
    rect(ctx, -e.w * 0.42, e.h * 0.14, e.w * 0.84, 7, e.c2);
    line(ctx, dir * e.w * 0.06, -e.h * 0.1, dir * e.w * 0.06, -e.h * 1.05, '#5d4028', 5);
    poly(ctx, [[dir * e.w * 0.1, -e.h * 1.02], [dir * e.w * 0.52, -e.h * 0.18], [dir * e.w * 0.1, -e.h * 0.18]], '#f5efe0');
    poly(ctx, [[dir * e.w * 0.02, -e.h * 0.94], [-dir * e.w * 0.34, -e.h * 0.2], [dir * e.w * 0.02, -e.h * 0.2]], shade(e.c2, 1.1));
    tri(ctx, dir * e.w * 0.06, -e.h * 1.05, dir * e.w * 0.34, -e.h * 0.98, dir * e.w * 0.06, -e.h * 0.9, e.c2);
    if (e.lit) { glow(ctx, -dir * e.w * 0.4, -e.h * 0.3, 30, '#ffb347', 0.8); circ(ctx, -dir * e.w * 0.4, -e.h * 0.3, 7, '#ffd98a'); }
    speckle(ctx, e, 12, shade(e.c, 0.75), 2.6, 0.8);
  },
  barrel(ctx, e) {
    shadow(ctx, e, 0.12);
    ctx.beginPath();
    ctx.moveTo(-e.w * 0.4, -e.h / 2);
    ctx.quadraticCurveTo(-e.w * 0.56, 0, -e.w * 0.4, e.h / 2);
    ctx.lineTo(e.w * 0.4, e.h / 2);
    ctx.quadraticCurveTo(e.w * 0.56, 0, e.w * 0.4, -e.h / 2);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = alpha(shade(e.c, 0.7), 0.8);
    for (const f of [-0.24, 0, 0.24]) ctx.fillRect(f * e.w - 1.5, -e.h / 2, 3, e.h);
    wash(ctx, e, 0.14);
    ctx.restore();
    ell(ctx, 0, -e.h / 2, e.w * 0.4, 7, shade(e.c, 1.22));
    rect(ctx, -e.w * 0.5, -e.h * 0.3, e.w, 6, '#4a3820');
    rect(ctx, -e.w * 0.5, e.h * 0.24, e.w, 6, '#4a3820');
  },
  crate(ctx, e) {
    shadow(ctx, e, 0.12);
    rect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, e.c);
    ctx.strokeStyle = shade(e.c, 0.62);
    ctx.lineWidth = 4;
    ctx.strokeRect(-e.w / 2 + 2, -e.h / 2 + 2, e.w - 4, e.h - 4);
    line(ctx, -e.w / 2, -e.h / 2, e.w / 2, e.h / 2, alpha(shade(e.c, 0.62), 0.85), 4);
    line(ctx, e.w / 2, -e.h / 2, -e.w / 2, e.h / 2, alpha(shade(e.c, 0.62), 0.85), 4);
    speckle(ctx, e, 12, shade(e.c, 0.8), 2.4);
    wash(ctx, e, 0.1);
  },
  jar(ctx, e) {
    shadow(ctx, e, 0.12);
    ctx.beginPath();
    ctx.moveTo(-e.w * 0.24, -e.h / 2);
    ctx.quadraticCurveTo(-e.w * 0.52, -e.h * 0.1, -e.w * 0.42, e.h * 0.34);
    ctx.quadraticCurveTo(-e.w * 0.36, e.h / 2, 0, e.h / 2);
    ctx.quadraticCurveTo(e.w * 0.36, e.h / 2, e.w * 0.42, e.h * 0.34);
    ctx.quadraticCurveTo(e.w * 0.52, -e.h * 0.1, e.w * 0.24, -e.h / 2);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    ell(ctx, 0, -e.h / 2, e.w * 0.26, 6, shade(e.c, 0.72));
    ctx.strokeStyle = e.c2;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-e.w * 0.44, -e.h * 0.05); ctx.quadraticCurveTo(0, e.h * 0.08, e.w * 0.44, -e.h * 0.05); ctx.stroke();
    ell(ctx, -e.w * 0.2, -e.h * 0.16, e.w * 0.12, e.h * 0.2, 'rgba(255,255,255,0.4)', 0.4);
  },
  fruitpile(ctx, e) {
    shadow(ctx, e, 0.12);
    poly(ctx, [[-e.w / 2, e.h * 0.1], [e.w / 2, e.h * 0.1], [e.w * 0.34, e.h / 2], [-e.w * 0.34, e.h / 2]], '#8a6136');
    const rng = makeRng(e.seed);
    const rows = [[-0.3, -0.02], [0, -0.08], [0.3, -0.02], [-0.16, -0.3], [0.16, -0.3], [0, -0.52]];
    for (const [fx, fy] of rows) {
      circ(ctx, fx * e.w, fy * e.h, e.w * 0.19, shade(e.c, rng.range(0.9, 1.12)));
      circ(ctx, fx * e.w - 4, fy * e.h - 5, 4, 'rgba(255,255,255,0.55)');
      ell(ctx, fx * e.w + 5, fy * e.h - e.w * 0.18, 6, 3.4, '#57a05a', -0.5);
    }
  },
  fruit(ctx, e) {
    circ(ctx, 0, 0, e.w / 2, e.c);
    circ(ctx, -e.w * 0.18, -e.h * 0.2, e.w * 0.16, 'rgba(255,255,255,0.6)');
    ell(ctx, 4, -e.h / 2 - 2, 6, 3.4, '#57a05a', -0.5);
  },
  flag(ctx, e) {
    line(ctx, -e.w / 2, -e.h / 2 - 8, -e.w / 2, e.h / 2 + 14, '#5d4028', 4.4);
    circ(ctx, -e.w / 2, -e.h / 2 - 11, 4.6, '#eec979');
    const wave = e.flip ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, -e.h / 2);
    ctx.quadraticCurveTo(0, -e.h / 2 + wave * 9, e.w / 2, -e.h / 2 + wave * 4);
    ctx.lineTo(e.w / 2, e.h / 2 + wave * 4);
    ctx.quadraticCurveTo(0, e.h / 2 + wave * 9, -e.w / 2, e.h / 2);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    circ(ctx, e.w * 0.02, wave * 4, e.h * 0.24, e.c2);
    circ(ctx, e.w * 0.02, wave * 4, e.h * 0.12, shade(e.c, 1.15));
  },
  bunting(ctx, e) {
    ctx.strokeStyle = 'rgba(60,44,26,0.85)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-e.w / 2, -e.h / 2);
    ctx.quadraticCurveTo(0, e.h * 0.4, e.w / 2, -e.h / 2);
    ctx.stroke();
    const colors = [e.c, e.c2, '#f2b705', '#1f9e8f', '#e86aa8', '#2f7fd0'];
    const n = 9;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = -e.w / 2 + e.w * t;
      const y = -e.h / 2 + Math.sin(t * Math.PI) * e.h * 0.42;
      tri(ctx, x - 13, y, x + 13, y, x, y + 30, colors[i % colors.length]);
      tri(ctx, x, y, x + 13, y, x, y + 30, alpha('#000000', 0.14));
    }
  },
  balloon(ctx, e) {
    line(ctx, 0, e.h * 0.34, 6, e.h / 2 + 26, 'rgba(60,44,26,0.7)', 2);
    ell(ctx, 0, -e.h * 0.08, e.w / 2, e.h * 0.44, e.c);
    ell(ctx, -e.w * 0.18, -e.h * 0.26, e.w * 0.16, e.h * 0.2, 'rgba(255,255,255,0.55)', -0.4);
    tri(ctx, -6, e.h * 0.34, 6, e.h * 0.34, 0, e.h * 0.46, shade(e.c, 0.75));
    ctx.strokeStyle = alpha(shade(e.c, 0.7), 0.7);
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(0, -e.h * 0.08, e.w * 0.24, e.h * 0.44, 0, 0, Math.PI * 2); ctx.stroke();
  },
  umbrella(ctx, e) {
    const dir = e.flip ? -1 : 1;
    line(ctx, 0, e.h / 2, dir * 4, -e.h * 0.1, '#4a3820', 4.4);
    ctx.beginPath();
    ctx.arc(dir * 4, -e.h * 0.08, e.w / 2, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(dir * 4, -e.h * 0.08, e.w / 2, Math.PI, 0); ctx.closePath(); ctx.clip();
    for (let i = 0; i < 6; i += 2) {
      poly(ctx, [[dir * 4, -e.h * 0.08], [dir * 4 - e.w / 2 + (i * e.w) / 6, -e.h * 0.08],
        [dir * 4 - e.w / 2 + ((i + 1) * e.w) / 6, -e.h * 0.08]], e.c2);
    }
    ctx.restore();
    for (let i = 0; i <= 6; i++) circ(ctx, dir * 4 - e.w / 2 + (i * e.w) / 6, -e.h * 0.08, 5, shade(e.c, 0.85));
    line(ctx, dir * 4, -e.h * 0.08 - e.w / 2, dir * 4, -e.h * 0.08 - e.w / 2 - 12, '#4a3820', 3.4);
  },
  bench(ctx, e) {
    shadow(ctx, e, 0.1);
    for (let i = 0; i < 3; i++) rect(ctx, -e.w / 2, -e.h / 2 + i * 11, e.w, 8, shade(e.c, 1 - i * 0.08));
    rect(ctx, -e.w / 2, e.h * 0.08, e.w, 10, e.c);
    rect(ctx, -e.w / 2 + 8, e.h * 0.2, 8, e.h * 0.3, '#33302e');
    rect(ctx, e.w / 2 - 16, e.h * 0.2, 8, e.h * 0.3, '#33302e');
    line(ctx, -e.w / 2 + 4, -e.h / 2, -e.w / 2 + 4, e.h * 0.12, '#33302e', 5);
    line(ctx, e.w / 2 - 4, -e.h / 2, e.w / 2 - 4, e.h * 0.12, '#33302e', 5);
  },
  table(ctx, e) {
    shadow(ctx, e, 0.1);
    ell(ctx, 0, -e.h * 0.3, e.w / 2, e.h * 0.2, e.c);
    ell(ctx, 0, -e.h * 0.34, e.w * 0.44, e.h * 0.16, shade(e.c, 1.14));
    line(ctx, 0, -e.h * 0.2, 0, e.h * 0.36, shade(e.c, 0.65), 7);
    ell(ctx, 0, e.h * 0.42, e.w * 0.3, 7, shade(e.c, 0.6));
    circ(ctx, -e.w * 0.2, -e.h * 0.42, 9, e.c2);
    circ(ctx, e.w * 0.22, -e.h * 0.4, 8, shade(e.c2, 1.15));
    if (e.lit) { glow(ctx, 0, -e.h * 0.52, 30, '#ffb347', 0.8); circ(ctx, 0, -e.h * 0.52, 6, '#ffd98a'); }
  },
  cup(ctx, e) {
    shadow(ctx, e, 0.1);
    poly(ctx, [[-e.w / 2, -e.h / 2], [e.w / 2, -e.h / 2], [e.w * 0.36, e.h / 2], [-e.w * 0.36, e.h / 2]], e.c);
    ell(ctx, 0, -e.h / 2, e.w / 2, 7, shade(e.c, 0.72));
    ell(ctx, 0, -e.h / 2, e.w * 0.4, 5, '#5d3a22');
    ctx.beginPath(); ctx.arc(e.w / 2 + 4, -e.h * 0.08, e.w * 0.24, -1.2, 1.2);
    ctx.strokeStyle = e.c; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2.6;
    for (const f of [-0.18, 0.14]) {
      ctx.beginPath();
      ctx.moveTo(f * e.w, -e.h / 2 - 8);
      ctx.quadraticCurveTo(f * e.w + 6, -e.h / 2 - 20, f * e.w, -e.h / 2 - 32);
      ctx.stroke();
    }
    circ(ctx, 0, e.h * 0.05, e.w * 0.16, e.c2);
  },
  cake(ctx, e) {
    shadow(ctx, e, 0.1);
    ell(ctx, 0, e.h * 0.42, e.w * 0.56, 9, '#d8cdb4');
    rrect(ctx, -e.w / 2, -e.h * 0.05, e.w, e.h * 0.48, 7, e.c);
    rrect(ctx, -e.w * 0.38, -e.h * 0.42, e.w * 0.76, e.h * 0.42, 7, shade(e.c, 1.1));
    ctx.fillStyle = e.c2;
    for (let i = 0; i < 7; i++) {
      const x = -e.w / 2 + ((i + 0.5) * e.w) / 7;
      circ(ctx, x, -e.h * 0.02, 8, e.c2);
      circ(ctx, x, -e.h * 0.4, 6.4, shade(e.c2, 1.08));
    }
    for (const f of [-0.22, 0, 0.22]) {
      circ(ctx, f * e.w, -e.h * 0.5, 7, '#c22e3e');
      circ(ctx, f * e.w - 2.4, -e.h * 0.54, 2.4, 'rgba(255,255,255,0.7)');
    }
  },
  telescope(ctx, e) {
    const dir = e.flip ? -1 : 1;
    line(ctx, 0, e.h * 0.05, -e.w * 0.34, e.h / 2, '#4a3820', 6);
    line(ctx, 0, e.h * 0.05, e.w * 0.34, e.h / 2, '#4a3820', 6);
    line(ctx, 0, e.h * 0.05, 0, e.h / 2, '#5d4630', 5);
    ctx.save();
    ctx.translate(0, -e.h * 0.12);
    ctx.rotate(dir * -0.52);
    rrect(ctx, -e.w * 0.52, -13, e.w * 1.04, 26, 11, e.c);
    rect(ctx, e.w * 0.3, -15, 14, 30, '#8a6a2f');
    rect(ctx, -e.w * 0.56, -9, 16, 18, shade(e.c, 0.7));
    ell(ctx, e.w * 0.52, 0, 6, 12, '#bfe0ea');
    ctx.restore();
    circ(ctx, 0, e.h * 0.05, 9, '#8a6a2f');
    if (e.lit) glow(ctx, dir * e.w * 0.44, -e.h * 0.38, 26, '#bfe0ea', 0.6);
  },
  globe(ctx, e) {
    shadow(ctx, e, 0.1);
    line(ctx, 0, e.h * 0.34, 0, e.h / 2, '#5d4028', 7);
    ell(ctx, 0, e.h / 2, e.w * 0.36, 8, '#5d4028');
    circ(ctx, 0, -e.h * 0.08, e.w * 0.44, e.c);
    const rng = makeRng(e.seed);
    ctx.save();
    ctx.beginPath(); ctx.arc(0, -e.h * 0.08, e.w * 0.44, 0, Math.PI * 2); ctx.clip();
    for (let i = 0; i < 6; i++) {
      ell(ctx, rng.range(-e.w * 0.34, e.w * 0.34), -e.h * 0.08 + rng.range(-e.h * 0.3, e.h * 0.3),
        rng.range(10, 22), rng.range(7, 15), e.c2, rng.range(0, 3));
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.8;
    for (const f of [-0.24, 0, 0.24]) { ctx.beginPath(); ctx.ellipse(0, -e.h * 0.08, Math.abs(f) * e.w + 4, e.w * 0.44, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, -e.h * 0.08, e.w * 0.5, 0.4, Math.PI * 1.25);
    ctx.strokeStyle = '#8a6a2f'; ctx.lineWidth = 4; ctx.stroke();
  },
  gear(ctx, e) {
    ctx.fillStyle = e.c;
    const teeth = 9;
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      rect(ctx, e.w * 0.34, -e.w * 0.09, e.w * 0.18, e.w * 0.18, e.c);
      ctx.restore();
    }
    circ(ctx, 0, 0, e.w * 0.4, e.c);
    circ(ctx, 0, 0, e.w * 0.3, shade(e.c, 1.14));
    circ(ctx, 0, 0, e.w * 0.14, e.c2);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      circ(ctx, Math.cos(a) * e.w * 0.24, Math.sin(a) * e.w * 0.24, e.w * 0.055, shade(e.c, 0.65));
    }
  },
  bell(ctx, e) {
    line(ctx, 0, -e.h / 2 - 12, 0, -e.h / 2, '#4a3820', 4);
    ctx.beginPath();
    ctx.moveTo(-e.w * 0.2, -e.h / 2);
    ctx.quadraticCurveTo(-e.w * 0.44, -e.h * 0.05, -e.w * 0.5, e.h * 0.34);
    ctx.lineTo(e.w * 0.5, e.h * 0.34);
    ctx.quadraticCurveTo(e.w * 0.44, -e.h * 0.05, e.w * 0.2, -e.h / 2);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    rect(ctx, -e.w * 0.52, e.h * 0.3, e.w * 1.04, 9, shade(e.c, 0.78));
    ell(ctx, -e.w * 0.18, -e.h * 0.12, e.w * 0.12, e.h * 0.24, 'rgba(255,246,214,0.65)', 0.25);
    circ(ctx, 0, e.h * 0.46, 8, shade(e.c, 0.62));
    if (e.lit) glow(ctx, 0, 0, e.w * 0.8, '#eec979', 0.45);
  },
  cat(ctx, e) {
    const dir = e.flip ? -1 : 1;
    shadow(ctx, e, 0.1);
    ell(ctx, 0, e.h * 0.18, e.w * 0.4, e.h * 0.34, e.c);
    circ(ctx, dir * e.w * 0.3, -e.h * 0.24, e.w * 0.27, shade(e.c, 1.06));
    tri(ctx, dir * e.w * 0.12, -e.h * 0.42, dir * e.w * 0.16, -e.h * 0.72, dir * e.w * 0.34, -e.h * 0.46, e.c);
    tri(ctx, dir * e.w * 0.36, -e.h * 0.46, dir * e.w * 0.52, -e.h * 0.7, dir * e.w * 0.52, -e.h * 0.36, e.c);
    circ(ctx, dir * e.w * 0.22, -e.h * 0.26, 3, '#241a10');
    circ(ctx, dir * e.w * 0.4, -e.h * 0.26, 3, '#241a10');
    tri(ctx, dir * e.w * 0.28, -e.h * 0.16, dir * e.w * 0.36, -e.h * 0.16, dir * e.w * 0.32, -e.h * 0.1, '#e86aa8');
    ctx.strokeStyle = e.c;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-dir * e.w * 0.36, e.h * 0.3);
    ctx.quadraticCurveTo(-dir * e.w * 0.66, e.h * 0.1, -dir * e.w * 0.56, -e.h * 0.34);
    ctx.stroke();
    ctx.strokeStyle = alpha(shade(e.c, 0.7), 0.8);
    ctx.lineWidth = 3.4;
    for (const f of [-0.16, 0.02, 0.2]) line(ctx, f * e.w, -e.h * 0.02, f * e.w - 5, e.h * 0.3, alpha(shade(e.c, 0.7), 0.8), 3.4);
    ell(ctx, dir * e.w * 0.2, e.h * 0.46, e.w * 0.18, 7, shade(e.c, 1.1));
  },
  anchor(ctx, e) {
    ctx.strokeStyle = e.c;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -e.h * 0.36, e.w * 0.16, 0, Math.PI * 2); ctx.stroke();
    line(ctx, 0, -e.h * 0.2, 0, e.h * 0.4, e.c, 7);
    line(ctx, -e.w * 0.3, -e.h * 0.08, e.w * 0.3, -e.h * 0.08, e.c, 6);
    ctx.beginPath();
    ctx.arc(0, e.h * 0.08, e.w * 0.44, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
    tri(ctx, -e.w * 0.44, e.h * 0.16, -e.w * 0.6, e.h * 0.34, -e.w * 0.26, e.h * 0.36, e.c);
    tri(ctx, e.w * 0.44, e.h * 0.16, e.w * 0.6, e.h * 0.34, e.w * 0.26, e.h * 0.36, e.c);
    speckle(ctx, e, 10, shade(e.c, 1.3), 2.4, 0.7);
  },
  suitcase(ctx, e) {
    shadow(ctx, e, 0.1);
    rrect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, 9, e.c);
    rect(ctx, -e.w * 0.3, -e.h / 2, 10, e.h, e.c2);
    rect(ctx, e.w * 0.2, -e.h / 2, 10, e.h, e.c2);
    ctx.beginPath(); ctx.arc(0, -e.h / 2 - 2, e.w * 0.2, Math.PI, 0);
    ctx.strokeStyle = shade(e.c, 0.6); ctx.lineWidth = 6; ctx.stroke();
    const rng = makeRng(e.seed);
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(rng.range(-e.w * 0.36, e.w * 0.36), rng.range(-e.h * 0.3, e.h * 0.3));
      ctx.rotate(rng.range(-0.4, 0.4));
      rrect(ctx, -13, -9, 26, 18, 3, rng.pick(['#f2b705', '#1f9e8f', '#e86aa8', '#f5efe0']));
      ctx.restore();
    }
    wash(ctx, e, 0.1);
  },
  book(ctx, e) {
    shadow(ctx, e, 0.1);
    rrect(ctx, -e.w / 2, -e.h / 2, e.w, e.h, 4, e.c);
    rect(ctx, -e.w / 2 + 6, -e.h / 2 + 5, e.w - 12, e.h - 10, alpha(e.c2, 0.9));
    rect(ctx, -e.w / 2, -e.h / 2, 9, e.h, shade(e.c, 0.72));
    const rng = makeRng(e.seed);
    ctx.fillStyle = 'rgba(60,44,26,0.75)';
    for (let y = -e.h / 2 + 16; y < e.h / 2 - 10; y += 11) ctx.fillRect(-e.w / 2 + 15, y, rng.range(e.w * 0.4, e.w * 0.66), 3.4);
    circ(ctx, e.w * 0.18, -e.h * 0.28, 8, alpha('#c9973f', 0.9));
  },
  candle(ctx, e) {
    shadow(ctx, e, 0.1);
    rrect(ctx, -e.w * 0.3, -e.h * 0.18, e.w * 0.6, e.h * 0.68, 6, e.c);
    ell(ctx, 0, -e.h * 0.18, e.w * 0.3, 7, shade(e.c, 1.12));
    if (e.lit) {
      glow(ctx, 0, -e.h * 0.42, e.w * 1.05, '#ffb347', 0.85);
      ell(ctx, 0, -e.h * 0.42, 8, 17, '#ffb347');
      ell(ctx, 0, -e.h * 0.38, 4.4, 10, '#fff2c4');
    } else {
      ctx.strokeStyle = 'rgba(120,120,130,0.7)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(0, -e.h * 0.24);
      ctx.quadraticCurveTo(8, -e.h * 0.42, 0, -e.h * 0.58);
      ctx.stroke();
    }
    ell(ctx, 0, e.h / 2, e.w * 0.52, 7, '#8a6a2f');
    speckle(ctx, e, 8, shade(e.c, 0.85), 2.4, 0.6);
  },
};
