// The element model. A painting is a list of elements; the twin is the
// same list with a handful of mutations applied to a deep copy. Keeping
// paintings as data (not pixels) is what lets the archive describe every
// difference in words, mark it precisely and replay a case exactly.
//
// x,y are the element centre inside a 740x540 panel. w,h its size.
// mut marks an element the forger is allowed to tamper with: it must be
// big enough to read at thumbnail size and carry a human label, because
// the case file will name it ("the red lantern above the fish stall").

let serial = 0;

export function E(kind, x, y, w, h, color, color2, label, opts = {}) {
  return {
    id: serial++,
    k: kind, x, y, w, h,
    c: color, c2: color2 || color,
    label: label || kind,
    mut: !!opts.mut,
    lit: !!opts.lit,
    flip: !!opts.flip,
    pattern: opts.pattern || null,
    hidden: false,
    layer: opts.layer ?? 2,
    seed: opts.seed ?? (serial * 7919) % 100000,
    alpha: opts.alpha ?? 1,
  };
}

export function cloneElements(elements) {
  return elements.map((e) => ({ ...e }));
}

// A row of similar things: windows along a wall, books on a shelf,
// lanterns on a string, waves on the water.
export function row(list, rng, spec) {
  const { kind, x0, x1, y, n, w, h, colors, label, jitterY = 0, mutEvery = 0, litChance = 0, layer = 3 } = spec;
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const x = x0 + (x1 - x0) * t;
    const color = Array.isArray(colors) ? colors[i % colors.length] : colors;
    list.push(E(kind, x, y + rng.range(-jitterY, jitterY), w * rng.range(0.9, 1.1), h * rng.range(0.9, 1.1),
      color, spec.color2 || color, label, {
        mut: mutEvery > 0 && i % mutEvery === 0,
        lit: rng.chance(litChance),
        layer,
        seed: rng.int(1, 99999),
      }));
  }
  return list;
}

// Scattered small life: stars, bubbles, flowers, pebbles, sparks.
export function scatter(list, rng, spec) {
  const { kind, x0, x1, y0, y1, n, w, h, colors, label, layer = 1, alpha = 1 } = spec;
  for (let i = 0; i < n; i++) {
    const color = Array.isArray(colors) ? rng.pick(colors) : colors;
    list.push(E(kind, rng.range(x0, x1), rng.range(y0, y1), w * rng.range(0.6, 1.5), h * rng.range(0.6, 1.5),
      color, spec.color2 || color, label, { layer, alpha, seed: rng.int(1, 99999) }));
  }
  return list;
}

// A building with a roof, lit windows and a door: the workhorse of every
// street scene. Windows and the door are mutable so the forger can snuff
// a light, repaint a door or steal a window outright.
export function building(list, rng, spec) {
  const { x, y, w, h, wall, roof, label, windows = 3, litChance = 0.5, roofKind = 'roof' } = spec;
  list.push(E('building', x, y, w, h, wall, roof, label, { layer: 2, seed: rng.int(1, 99999) }));
  list.push(E(roofKind, x, y - h / 2 - h * 0.10, w * 1.12, h * 0.24, roof, wall, `the roof of ${label}`,
    { mut: w >= 90, layer: 3, seed: rng.int(1, 99999) }));
  const cols = Math.max(1, Math.round(w / 46));
  const rows = Math.max(1, Math.round(h / 62));
  let placed = 0;
  for (let r = 0; r < rows && placed < windows + 2; r++) {
    for (let c = 0; c < cols && placed < windows + 2; c++) {
      const wx = x - w / 2 + (c + 0.5) * (w / cols);
      const wy = y - h / 2 + (r + 0.62) * (h / (rows + 0.4));
      list.push(E('window', wx, wy, 24, 30, '#ffd98a', '#5a4632', `a window of ${label}`,
        { mut: true, lit: rng.chance(litChance), layer: 4, seed: rng.int(1, 99999) }));
      placed++;
    }
  }
  list.push(E('door', x + rng.range(-w / 5, w / 5), y + h / 2 - 26, 30, 52, spec.door || '#6e3b22', '#3d2415',
    `the door of ${label}`, { mut: true, layer: 4, seed: rng.int(1, 99999) }));
  if (spec.chimney) {
    list.push(E('chimney', x + w * 0.28, y - h / 2 - h * 0.16, 20, 34, '#8a5a44', '#5d3a2a',
      `the chimney of ${label}`, { mut: true, layer: 3, seed: rng.int(1, 99999) }));
  }
  if (spec.sign) {
    list.push(E('sign', x, y - h / 2 + 16, Math.min(w * 0.72, 96), 24, spec.sign, '#f3e5c3',
      `the sign of ${label}`, { mut: true, layer: 5, seed: rng.int(1, 99999) }));
  }
  return list;
}

// A market stall: counter, striped awning, goods, a hanging lantern.
export function stall(list, rng, spec) {
  const { x, y, w, awning, goods, label } = spec;
  list.push(E('stall', x, y, w, 86, '#7a5230', '#54371e', label, { layer: 3, seed: rng.int(1, 99999) }));
  list.push(E('awning', x, y - 58, w * 1.14, 34, awning, '#f3e5c3', `the awning of ${label}`,
    { mut: true, layer: 5, seed: rng.int(1, 99999) }));
  const kinds = ['crate', 'jar', 'fruitpile', 'barrel'];
  for (let i = 0; i < 3; i++) {
    list.push(E(kinds[(i + rng.int(0, 3)) % kinds.length], x - w / 3 + i * (w / 3), y + 6, 34, 32,
      goods[i % goods.length], goods[(i + 1) % goods.length], `the goods at ${label}`,
      { mut: i === 1, layer: 5, seed: rng.int(1, 99999) }));
  }
  list.push(E('lantern', x + w * 0.42, y - 34, 26, 34, '#e4572e', '#ffd98a', `the lantern of ${label}`,
    { mut: true, lit: true, layer: 6, seed: rng.int(1, 99999) }));
  return list;
}

// A tree with a leaning trunk and layered canopy blobs.
export function tree(list, rng, spec) {
  const { x, y, s, leaf, label, fruit } = spec;
  list.push(E('tree', x, y, 64 * s, 120 * s, leaf, '#5d4028', label,
    { mut: true, layer: 3, seed: rng.int(1, 99999), flip: rng.chance(0.5) }));
  if (fruit) {
    for (let i = 0; i < 6; i++) {
      list.push(E('fruit', x + rng.range(-26, 26) * s, y - rng.range(18, 52) * s, 13, 13,
        fruit, fruit, `fruit on ${label}`, { layer: 5, seed: rng.int(1, 99999) }));
    }
  }
  return list;
}
