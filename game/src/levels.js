// Level data for The Clockwork Greenhouse: three hand-placed scenes.
// Each scene is a list of objects on a 640x480 panel. The right-hand picture
// is the same list with the level's differences applied: an object removed,
// recoloured, moved, resized, flipped, or one extra object that only the
// right picture has. Hit-testing reads the same data, so what you see is
// exactly what you can click.

export const PANEL_W = 640;
export const PANEL_H = 480;

// t: painter name (see art.js) · x,y: centre · s: scale · c/c2: colours
// flip: mirror horizontally · rot: degrees
const o = (t, x, y, s, c, c2, extra = {}) => ({ t, x, y, s, c, c2, ...extra });

export const LEVELS = [
  {
    id: 'greenhouse',
    name: 'The Clockwork Greenhouse',
    sub: 'Level 1 · warm-up among the brass and leaves',
    par: 90,
    sky: ['#bfe8d8', '#e9f7df'],
    ground: '#7fae5a',
    objects: [
      o('sun', 552, 66, 1, '#ffd94d', '#ffb52e'),
      o('cloud', 120, 58, 1, '#ffffff'),
      o('cloud', 330, 42, 0.75, '#ffffff'),
      o('gear', 86, 150, 1.15, '#c98f3d', '#8a5a1e'),
      o('gear', 566, 176, 0.8, '#b07a34', '#7c4f16'),
      o('lantern', 196, 108, 1, '#ff8a5c', '#c94f2a'),
      o('lantern', 452, 96, 1, '#ffd166', '#d99a26'),
      o('lantern', 322, 132, 0.85, '#7fd1c0', '#3d9c86'),
      o('clock', 322, 212, 1, '#fff6e0', '#8a5a1e'),
      o('shelfBottles', 118, 262, 1, '#8a5a3b'),
      o('plant', 70, 392, 1.5, '#2e7d4f', '#57b06e'),
      o('plant', 566, 396, 1.35, '#256b45', '#4da564'),
      o('potPlant', 196, 416, 1.1, '#c65b39', '#3f9e5f'),
      o('potPlant', 316, 428, 0.95, '#3d7ea6', '#57b06e'),
      o('potPlant', 438, 414, 1.15, '#8e5aa8', '#2e7d4f'),
      o('flower', 140, 330, 1, '#ff6b9d', '#ffd94d'),
      o('flower', 500, 322, 1, '#ff9f43', '#fff3b0'),
      o('flower', 252, 344, 0.85, '#c084fc', '#ffffff'),
      o('flower', 398, 338, 0.85, '#fb7185', '#ffe08a'),
      o('butterfly', 238, 196, 1, '#f472b6', '#7c3aed'),
      o('butterfly', 430, 232, 0.9, '#38bdf8', '#1d4ed8', { flip: true }),
      o('bird', 150, 150, 0.9, '#4dabf7', '#ffd94d'),
      o('wateringCan', 492, 430, 1, '#e05252', '#9c2b2b'),
      o('mushroom', 262, 452, 0.9, '#e05252', '#fff6e0'),
      o('mushroom', 372, 456, 0.7, '#f59e0b', '#fff6e0'),
      o('cat', 322, 346, 1, '#f4a259', '#bc4b26'),
      o('vine', 36, 250, 1, '#2e7d4f'),
      o('vine', 606, 262, 1, '#2e7d4f', null, { flip: true }),
    ],
    diffs: [
      { i: 5, kind: 'recolor', c: '#5aa9e6', c2: '#2b6cb0', r: 34, label: 'the left lantern turned blue' },
      { i: 9, kind: 'move', dx: 0, dy: 0, bottleGone: true, r: 40, label: 'a potion bottle vanished from the shelf' },
      { i: 19, kind: 'flip', r: 34, label: 'the pink butterfly turned around' },
      { i: 22, kind: 'recolor', c: '#3d9c86', c2: '#256b5a', r: 38, label: 'the watering can turned green' },
      { i: 8, kind: 'move', dx: 0, dy: 0, clockShift: 2, r: 40, label: 'the clock jumped two hours' },
      { i: 15, kind: 'resize', sMul: 1.55, r: 36, label: 'one flower grew much bigger' },
      { kind: 'extra', obj: o('butterfly', 512, 140, 0.8, '#facc15', '#b45309'), r: 34, label: 'a third butterfly arrived' },
    ],
  },
  {
    id: 'reef',
    name: 'The Coral Post Office',
    sub: 'Level 2 · letters delivered by turtle',
    par: 120,
    sky: ['#0b5e7a', '#37b6c9'],
    ground: '#e8d29a',
    objects: [
      o('turtle', 322, 128, 1.25, '#3f9e5f', '#256b45'),
      o('fish', 110, 96, 1, '#ff9f43', '#e05252'),
      o('fish', 196, 158, 0.85, '#ffd94d', '#f59e0b'),
      o('fish', 486, 92, 1, '#f472b6', '#be185d', { flip: true }),
      o('fish', 548, 196, 0.8, '#38bdf8', '#1d4ed8', { flip: true }),
      o('fish', 88, 232, 0.75, '#a78bfa', '#6d28d9'),
      o('fish', 430, 262, 0.7, '#34d399', '#047857', { flip: true }),
      o('jellyfish', 258, 84, 0.9, '#f9a8d4', '#ec4899'),
      o('jellyfish', 586, 300, 0.8, '#c4b5fd', '#8b5cf6'),
      o('coral', 70, 420, 1.4, '#fb7185', '#be123c'),
      o('coral', 576, 424, 1.25, '#ff9f43', '#c2410c'),
      o('coral', 210, 448, 0.95, '#f472b6', '#9d174d'),
      o('seaweed', 150, 396, 1.1, '#2e9e6b'),
      o('seaweed', 492, 400, 1, '#27ae60', null, { flip: true }),
      o('seaweed', 352, 420, 0.85, '#3fbf7f'),
      o('starfish', 282, 448, 1, '#ff8a5c', '#c94f2a'),
      o('starfish', 448, 452, 0.8, '#c084fc', '#7c3aed'),
      o('shell', 160, 452, 1, '#ffd6e8', '#f472b6'),
      o('crab', 322, 440, 1.1, '#e05252', '#9c2b2b'),
      o('chest', 530, 352, 1, '#8a5a3b', '#ffd94d'),
      o('oyster', 104, 348, 1, '#7c6aae', '#ffffff'),
      o('bubbles', 238, 250, 1, '#dff6ff'),
      o('bubbles', 512, 140, 0.8, '#dff6ff'),
      o('anchor', 416, 372, 0.95, '#5b6b7a', '#39434e'),
      o('letter', 322, 208, 1, '#fff6e0', '#e05252'),
      o('anemone', 250, 392, 1, '#2dd4bf', '#0f766e'),
      o('anemone', 596, 356, 0.85, '#facc15', '#b45309'),
    ],
    diffs: [
      { i: 1, kind: 'recolor', c: '#38bdf8', c2: '#1d4ed8', r: 36, label: 'the orange fish turned blue' },
      { i: 18, kind: 'move', dx: 64, dy: 0, r: 44, label: 'the crab scuttled sideways' },
      { i: 7, kind: 'remove', r: 36, label: 'a jellyfish drifted away' },
      { i: 19, kind: 'recolor', c: '#5b4a8a', c2: '#ffd94d', r: 42, label: 'the treasure chest turned purple' },
      { i: 15, kind: 'resize', sMul: 0.55, r: 34, label: 'the starfish shrank' },
      { i: 0, kind: 'flip', r: 52, label: 'the turtle turned around' },
      { i: 24, kind: 'recolor', c: '#fff6e0', c2: '#2563eb', r: 34, label: 'the letter got a blue stamp' },
      { kind: 'extra', obj: o('fish', 168, 300, 0.8, '#facc15', '#b45309'), r: 34, label: 'an extra yellow fish joined' },
    ],
  },
  {
    id: 'balloons',
    name: 'The Sky Balloon Fair',
    sub: 'Level 3 · nine differences over the rooftops',
    par: 150,
    sky: ['#7ec8f7', '#ffe3ec'],
    ground: '#8fce6e',
    objects: [
      o('sun', 76, 70, 1, '#ffd94d', '#ffb52e'),
      o('cloud', 240, 56, 1, '#ffffff'),
      o('cloud', 520, 48, 0.85, '#ffffff'),
      o('cloud', 408, 118, 0.7, '#ffffff'),
      o('balloon', 150, 176, 1.25, '#e05252', '#ffd94d'),
      o('balloon', 322, 128, 1.45, '#7c5cd6', '#38bdf8'),
      o('balloon', 500, 184, 1.2, '#2fbfa5', '#ffd166'),
      o('balloon', 238, 262, 0.9, '#f472b6', '#fff6e0'),
      o('balloon', 438, 278, 0.85, '#ff9f43', '#e05252'),
      o('bird', 356, 216, 0.8, '#334155', '#f59e0b'),
      o('bird', 96, 282, 0.7, '#334155', '#f59e0b'),
      o('bird', 572, 104, 0.75, '#334155', '#f59e0b', { flip: true }),
      o('kite', 576, 252, 1, '#ffd94d', '#e05252'),
      o('house', 96, 420, 1.15, '#fff1d6', '#c94f2a'),
      o('house', 250, 434, 1, '#ffe3ec', '#7c5cd6'),
      o('house', 404, 424, 1.1, '#e0f2fe', '#2b6cb0'),
      o('house', 548, 436, 0.95, '#fef9c3', '#b45309'),
      o('tree', 176, 428, 1.1, '#2e7d4f', '#8a5a3b'),
      o('tree', 330, 440, 0.95, '#57b06e', '#8a5a3b'),
      o('tree', 478, 432, 1.05, '#256b45', '#8a5a3b'),
      o('tent', 322, 366, 0.9, '#e05252', '#fff6e0'),
      o('bunting', 322, 330, 1, '#e05252'),
      o('flower', 60, 468, 0.8, '#ff6b9d', '#ffd94d'),
      o('flower', 200, 470, 0.8, '#c084fc', '#ffffff'),
      o('flower', 452, 470, 0.8, '#ff9f43', '#fff3b0'),
      o('flower', 600, 466, 0.8, '#fb7185', '#ffe08a'),
      o('flag', 404, 352, 1, '#e05252'),
    ],
    diffs: [
      { i: 5, kind: 'recolor', c: '#e05252', c2: '#ffd94d', r: 56, label: 'the big balloon changed its stripes' },
      { i: 0, kind: 'remove', r: 40, label: 'the sun went behind a cloud' },
      { i: 12, kind: 'flip', r: 36, label: 'the kite flipped over' },
      { i: 13, kind: 'recolor', c: '#fff1d6', c2: '#256b45', r: 44, label: 'one roof turned green' },
      { i: 9, kind: 'move', dx: -58, dy: 26, r: 40, label: 'a bird flew to a new spot' },
      { i: 20, kind: 'recolor', c: '#2fbfa5', c2: '#fff6e0', r: 40, label: 'the tent turned teal' },
      { i: 17, kind: 'resize', sMul: 1.5, r: 42, label: 'one tree grew taller' },
      { i: 26, kind: 'recolor', c: '#2563eb', r: 32, label: 'the rooftop flag turned blue' },
      { kind: 'extra', obj: o('balloon', 64, 150, 0.75, '#38bdf8', '#ffffff'), r: 40, label: 'a sixth balloon floated in' },
    ],
  },
];

// The objects the right-hand picture draws, with every difference applied.
// Removed objects come back as null so indices stay lined up with the left.
export function rightObjects(level) {
  const list = level.objects.map((obj) => ({ ...obj }));
  for (const d of level.diffs) {
    if (d.kind === 'extra') { list.push({ ...d.obj, extra: true }); continue; }
    const obj = list[d.i];
    if (!obj) continue;
    if (d.kind === 'remove') list[d.i] = null;
    else if (d.kind === 'recolor') { obj.c = d.c; if (d.c2) obj.c2 = d.c2; }
    else if (d.kind === 'move') { obj.x += d.dx || 0; obj.y += d.dy || 0; }
    else if (d.kind === 'resize') obj.s = obj.s * d.sMul;
    else if (d.kind === 'flip') obj.flip = !obj.flip;
    if (d.clockShift) obj.clockShift = d.clockShift;
    if (d.bottleGone) obj.bottleGone = true;
  }
  return list;
}

// Where a difference can be clicked: one or two centres (a moved object
// counts in both its old and new home) plus a generous radius.
export function diffSpots(level, diff) {
  if (diff.kind === 'extra') return [{ x: diff.obj.x, y: diff.obj.y }];
  const obj = level.objects[diff.i];
  const spots = [{ x: obj.x, y: obj.y }];
  if (diff.kind === 'move' && (diff.dx || diff.dy)) {
    spots.push({ x: obj.x + (diff.dx || 0), y: obj.y + (diff.dy || 0) });
  }
  return spots;
}

// Index of the unfound difference at panel point (x, y), or -1 for a miss.
export function hitTest(level, found, x, y) {
  let best = -1;
  let bestDist = Infinity;
  level.diffs.forEach((diff, idx) => {
    if (found.has(idx)) return;
    for (const spot of diffSpots(level, diff)) {
      const dist = Math.hypot(x - spot.x, y - spot.y);
      if (dist <= diff.r && dist < bestDist) { best = idx; bestDist = dist; }
    }
  });
  return best;
}
