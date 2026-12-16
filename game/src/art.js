// All of the game's art: flat vector shapes drawn on canvas, one painter
// per object type. No images, no fonts, no network — every picture in both
// panels is these functions over the data in levels.js.

const TAU = Math.PI * 2;

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill();
}
function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, w) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
}
// Deterministic scatter so both panels (and every screenshot) match.
function scatter(seed, n) {
  const pts = []; let s = seed;
  for (let i = 0; i < n; i++) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const a = s / 2147483648;
    s = (s * 1103515245 + 12345) % 2147483648;
    pts.push([a, s / 2147483648]);
  }
  return pts;
}

// ---- scene backdrops, one per level -------------------------------------
export function paintBackdrop(ctx, level, w, h) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, level.sky[0]); grad.addColorStop(1, level.sky[1]);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
  if (level.id === 'greenhouse') paintGreenhouseBack(ctx, w, h);
  if (level.id === 'reef') paintReefBack(ctx, w, h);
  if (level.id === 'balloons') paintFairBack(ctx, w, h);
  ctx.fillStyle = level.ground;
  ctx.beginPath(); ctx.ellipse(w / 2, h + 46, w * 0.72, 96, 0, 0, TAU); ctx.fill();
}

function paintGreenhouseBack(ctx, w, h) {
  // Glass dome ribs and a big arched window behind the plants.
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5;
  for (const fx of [0.08, 0.26, 0.5, 0.74, 0.92]) {
    ctx.beginPath();
    ctx.moveTo(w * fx, h);
    ctx.quadraticCurveTo(w * (0.5 + (fx - 0.5) * 0.55), -h * 0.12, w / 2, -h * 0.1);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(w * 0.36, h * 0.78); ctx.lineTo(w * 0.36, h * 0.34);
  ctx.arc(w / 2, h * 0.34, w * 0.14, Math.PI, 0);
  ctx.lineTo(w * 0.64, h * 0.78); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(122,84,40,0.5)'; ctx.lineWidth = 6; ctx.stroke();
  line(ctx, w / 2, h * 0.2, w / 2, h * 0.78, 'rgba(122,84,40,0.5)', 5);
  line(ctx, w * 0.36, h * 0.52, w * 0.64, h * 0.52, 'rgba(122,84,40,0.5)', 5);
}

function paintReefBack(ctx, w, h) {
  // Light rays slanting down through the water, distant rock silhouettes.
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  for (const fx of [0.12, 0.38, 0.62, 0.86]) {
    ctx.beginPath();
    ctx.moveTo(w * fx, 0); ctx.lineTo(w * (fx + 0.09), 0);
    ctx.lineTo(w * (fx - 0.05), h); ctx.lineTo(w * (fx - 0.16), h);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(8,74,96,0.55)';
  ctx.beginPath(); ctx.ellipse(w * 0.06, h * 0.96, 130, 90, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(w * 0.97, h * 0.94, 150, 110, 0, 0, TAU); ctx.fill();
  for (const [a, b] of scatter(7, 46)) circle(ctx, a * w, b * h * 0.8, 2.2, 'rgba(255,255,255,0.5)');
}

function paintFairBack(ctx, w, h) {
  // Rolling hills behind the rooftops.
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.ellipse(w * 0.18, h * 0.86, 240, 90, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(94,178,110,0.55)';
  ctx.beginPath(); ctx.ellipse(w * 0.85, h * 0.9, 280, 110, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(w * 0.1, h * 0.98, 260, 100, 0, 0, TAU); ctx.fill();
}

// ---- object painters ------------------------------------------------------
// Each draws centred on (0,0) at scale 1; paintObject places it.
const PAINTERS = {
  sun(ctx, o) {
    ctx.save(); ctx.rotate(0.2);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(TAU / 8);
      tri(ctx, -7, -34, 7, -34, 0, -52, o.c2);
    }
    ctx.restore();
    circle(ctx, 0, 0, 30, o.c);
    circle(ctx, -9, -3, 3.4, '#8a5a1e'); circle(ctx, 9, -3, 3.4, '#8a5a1e');
    ctx.beginPath(); ctx.arc(0, 4, 11, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#8a5a1e'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.stroke();
  },
  cloud(ctx, o) {
    ellipse(ctx, 0, 6, 46, 20, o.c);
    circle(ctx, -24, 2, 20, o.c); circle(ctx, 4, -10, 26, o.c); circle(ctx, 30, 2, 18, o.c);
  },
  gear(ctx, o, t) {
    ctx.save(); ctx.rotate(t * 0.12);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(TAU / 8);
      rrect(ctx, -8, -46, 16, 20, 4, o.c);
    }
    circle(ctx, 0, 0, 34, o.c);
    circle(ctx, 0, 0, 22, o.c2);
    circle(ctx, 0, 0, 10, '#fff6e0');
    ctx.restore();
  },
  lantern(ctx, o) {
    line(ctx, 0, -64, 0, -26, '#7c4f16', 3);
    rrect(ctx, -13, -30, 26, 9, 3, '#7c4f16');
    ellipse(ctx, 0, 4, 27, 32, o.c);
    ctx.strokeStyle = o.c2; ctx.lineWidth = 3;
    for (const fx of [-0.55, 0, 0.55]) {
      ctx.beginPath(); ctx.ellipse(0, 4, Math.abs(fx) * 44 + 3, 32, 0, 0, TAU); ctx.stroke();
    }
    ellipse(ctx, 0, 4, 12, 18, 'rgba(255,255,220,0.75)');
    rrect(ctx, -13, 32, 26, 8, 3, '#7c4f16');
    line(ctx, 0, 40, 0, 54, o.c2, 4);
    circle(ctx, 0, 58, 5, o.c2);
  },
  clock(ctx, o) {
    circle(ctx, 0, 0, 36, o.c2);
    circle(ctx, 0, 0, 30, o.c);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      circle(ctx, Math.sin(a) * 24, -Math.cos(a) * 24, i % 3 === 0 ? 3 : 1.8, '#8a5a1e');
    }
    const hour = 10 + (o.clockShift || 0);
    const ha = ((hour % 12) / 12) * TAU;
    const ma = (10 / 60) * TAU;
    line(ctx, 0, 0, Math.sin(ha) * 15, -Math.cos(ha) * 15, '#5b3a12', 5);
    line(ctx, 0, 0, Math.sin(ma) * 22, -Math.cos(ma) * 22, '#5b3a12', 3.6);
    circle(ctx, 0, 0, 4, '#e05252');
  },
  shelfBottles(ctx, o) {
    rrect(ctx, -58, 26, 116, 10, 3, o.c);
    rrect(ctx, -58, -24, 116, 9, 3, o.c);
    const bottles = [
      [-40, 26, '#38bdf8', 34], [-14, 26, '#f472b6', 42], [14, 26, '#34d399', 30], [40, 26, '#facc15', 38],
      [-34, -24, '#a78bfa', 30], [-6, -24, '#fb923c', 36], [24, -24, '#2dd4bf', 28], [46, -24, '#f87171', 32],
    ];
    bottles.forEach(([x, base, col, hgt], idx) => {
      if (o.bottleGone && idx === 5) return;
      rrect(ctx, x - 9, base - hgt, 18, hgt, 6, col);
      rrect(ctx, x - 4, base - hgt - 10, 8, 12, 3, col);
      circle(ctx, x - 3, base - hgt + 10, 3, 'rgba(255,255,255,0.8)');
    });
  },
  plant(ctx, o) {
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.42;
      const len = 62 - Math.abs(i - 3) * 7;
      const x2 = Math.cos(a) * len, y2 = Math.sin(a) * len;
      line(ctx, 0, 30, x2, y2, o.c, 6);
      ellipse(ctx, x2, y2, 20, 10, i % 2 ? o.c2 : o.c, a);
    }
    tri(ctx, -26, 30, 26, 30, 18, 66, '#b4552d');
    tri(ctx, -26, 30, 26, 30, -18, 66, '#c65b39');
    rrect(ctx, -30, 20, 60, 14, 4, '#9c4423');
  },
  potPlant(ctx, o) {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.5;
      ellipse(ctx, Math.cos(a) * 26, -22 + Math.sin(a) * 22, 16, 8, o.c2, a);
    }
    circle(ctx, 0, -34, 8, '#ff6b9d'); circle(ctx, -22, -24, 6, '#ffd94d'); circle(ctx, 22, -26, 6, '#ff9f43');
    tri(ctx, -24, -6, 24, -6, 16, 34, o.c);
    rrect(ctx, -28, -14, 56, 12, 4, o.c);
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(-28, -4, 56, 4);
  },
  flower(ctx, o) {
    line(ctx, 0, 34, 0, 2, '#2e7d4f', 5);
    ellipse(ctx, -11, 20, 12, 6, '#57b06e', -0.6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      circle(ctx, Math.cos(a) * 14, -12 + Math.sin(a) * 14, 11, o.c);
    }
    circle(ctx, 0, -12, 9, o.c2);
  },
  butterfly(ctx, o, t) {
    const flap = 0.86 + Math.sin(t * 7 + o.x) * 0.14;
    ctx.save(); ctx.scale(flap, 1);
    ellipse(ctx, -17, -12, 18, 13, o.c, -0.5);
    ellipse(ctx, 17, -12, 18, 13, o.c, 0.5);
    ellipse(ctx, -14, 10, 14, 10, o.c2, 0.5);
    ellipse(ctx, 14, 10, 14, 10, o.c2, -0.5);
    circle(ctx, -18, -13, 5, 'rgba(255,255,255,0.85)');
    circle(ctx, 18, -13, 5, 'rgba(255,255,255,0.85)');
    ctx.restore();
    ellipse(ctx, 0, 0, 5, 17, '#3b2d4d');
    circle(ctx, 0, -19, 6, '#3b2d4d');
    line(ctx, -2, -23, -13, -34, '#3b2d4d', 2.6);
    line(ctx, 2, -23, 13, -34, '#3b2d4d', 2.6);
  },
  bird(ctx, o) {
    ellipse(ctx, 0, 0, 24, 16, o.c);
    circle(ctx, 20, -12, 12, o.c);
    tri(ctx, 30, -14, 44, -9, 30, -5, o.c2);
    circle(ctx, 23, -14, 3, '#1e293b');
    ellipse(ctx, -4, -2, 15, 9, 'rgba(255,255,255,0.45)', -0.4);
    tri(ctx, -22, -2, -40, -12, -36, 6, o.c);
    ellipse(ctx, 6, 8, 11, 8, 'rgba(255,255,255,0.8)');
  },
  wateringCan(ctx, o) {
    rrect(ctx, -26, -16, 52, 42, 8, o.c);
    tri(ctx, -24, 2, -58, -30, -48, -40, o.c);
    ellipse(ctx, -54, -36, 11, 7, o.c2, -0.7);
    ctx.beginPath(); ctx.arc(30, 2, 17, -1.2, 1.2);
    ctx.strokeStyle = o.c2; ctx.lineWidth = 7; ctx.stroke();
    rrect(ctx, -12, -26, 24, 12, 5, o.c2);
    circle(ctx, 0, 6, 8, 'rgba(255,255,255,0.85)');
    circle(ctx, 0, 6, 4, o.c2);
  },
  mushroom(ctx, o) {
    rrect(ctx, -9, -2, 18, 26, 7, o.c2);
    ctx.beginPath(); ctx.arc(0, 0, 28, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = o.c; ctx.fill();
    circle(ctx, -13, -13, 5, o.c2); circle(ctx, 9, -19, 6, o.c2); circle(ctx, 17, -7, 4, o.c2);
  },
  cat(ctx, o) {
    ellipse(ctx, 0, 14, 30, 20, o.c);
    circle(ctx, -22, -8, 19, o.c);
    tri(ctx, -38, -20, -34, -38, -24, -24, o.c);
    tri(ctx, -16, -24, -8, -38, -4, -20, o.c);
    tri(ctx, -35, -24, -33, -33, -27, -25, '#ffd6e8');
    circle(ctx, -28, -10, 3, '#3b2d4d'); circle(ctx, -15, -10, 3, '#3b2d4d');
    tri(ctx, -24, -3, -19, -3, -21.5, 1, '#e05252');
    line(ctx, -40, -2, -52, -5, '#3b2d4d', 2);
    line(ctx, -4, -2, 8, -5, '#3b2d4d', 2);
    ctx.beginPath(); ctx.arc(34, 2, 18, -0.4, 2.2);
    ctx.strokeStyle = o.c; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
    ctx.strokeStyle = o.c2; ctx.lineWidth = 5;
    for (const dx of [-6, 8, 20]) { ctx.beginPath(); ctx.moveTo(dx, 0); ctx.lineTo(dx, 14); ctx.stroke(); }
    ellipse(ctx, -18, 32, 12, 6, o.c); ellipse(ctx, 14, 32, 12, 6, o.c);
  },
  vine(ctx, o) {
    ctx.beginPath(); ctx.moveTo(0, -110);
    ctx.bezierCurveTo(26, -60, -20, -10, 8, 60);
    ctx.strokeStyle = o.c; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const y = -96 + i * 26;
      const x = Math.sin(i * 1.7) * 14;
      ellipse(ctx, x + (i % 2 ? 15 : -15), y, 15, 8, i % 2 ? '#57b06e' : o.c, i % 2 ? 0.6 : -0.6);
    }
    circle(ctx, 6, 66, 7, '#ff6b9d');
  },
  fish(ctx, o, t) {
    const wag = Math.sin(t * 5 + o.y) * 5;
    tri(ctx, -20, 0, -42, -17 + wag, -42, 17 + wag, o.c2);
    ellipse(ctx, 0, 0, 30, 19, o.c);
    tri(ctx, -4, -16, 8, -30, 14, -14, o.c2);
    ellipse(ctx, 8, 6, 12, 7, 'rgba(255,255,255,0.5)', 0.5);
    ctx.strokeStyle = o.c2; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(12, 0, 13, -1.1, 1.1); ctx.stroke();
    circle(ctx, 18, -5, 4, '#ffffff'); circle(ctx, 19, -5, 2.2, '#1e293b');
  },
  jellyfish(ctx, o, t) {
    const pulse = 1 + Math.sin(t * 2.4 + o.x) * 0.06;
    ctx.save(); ctx.scale(pulse, 1);
    ctx.beginPath(); ctx.arc(0, 0, 27, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = o.c; ctx.fill();
    ellipse(ctx, 0, 0, 27, 7, o.c2);
    circle(ctx, -9, -13, 3.4, '#3b2d4d'); circle(ctx, 9, -13, 3.4, '#3b2d4d');
    ctx.beginPath(); ctx.arc(0, -9, 7, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.strokeStyle = '#3b2d4d'; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = o.c2; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const dx of [-18, -6, 6, 18]) {
      ctx.beginPath(); ctx.moveTo(dx, 4);
      ctx.bezierCurveTo(dx + 8, 22, dx - 8, 36, dx + 3, 54); ctx.stroke();
    }
  },
  turtle(ctx, o) {
    ellipse(ctx, -34, 20, 16, 8, o.c2, 0.7);
    ellipse(ctx, 34, 20, 16, 8, o.c2, -0.7);
    ellipse(ctx, 0, 0, 46, 32, o.c);
    ellipse(ctx, 0, -4, 36, 24, o.c2);
    for (const [x, y, r] of [[0, -8, 13], [-22, 2, 10], [22, 2, 10], [-11, -20, 8], [12, -19, 8]]) {
      circle(ctx, x, y, r, o.c);
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    }
    circle(ctx, 52, -6, 14, '#7fc98a');
    circle(ctx, 57, -10, 3, '#1e293b');
    ctx.beginPath(); ctx.arc(56, -2, 6, 0.1 * Math.PI, 0.7 * Math.PI);
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.4; ctx.stroke();
    // The post satchel on its back.
    rrect(ctx, -16, -44, 32, 22, 5, '#b4552d');
    tri(ctx, -16, -44, 16, -44, 0, -30, '#8a3d1f');
    circle(ctx, 0, -34, 4, '#ffd94d');
  },
  coral(ctx, o) {
    ctx.strokeStyle = o.c; ctx.lineCap = 'round';
    const branch = (x, y, a, len, w, depth) => {
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      line(ctx, x, y, x2, y2, o.c, w);
      circle(ctx, x2, y2, w * 0.62, o.c2);
      if (depth === 0) return;
      branch(x2, y2, a - 0.55, len * 0.72, w * 0.72, depth - 1);
      branch(x2, y2, a + 0.5, len * 0.72, w * 0.72, depth - 1);
    };
    branch(0, 34, -Math.PI / 2, 34, 13, 3);
    branch(-16, 36, -Math.PI / 2 - 0.4, 26, 10, 2);
    branch(16, 36, -Math.PI / 2 + 0.4, 26, 10, 2);
  },
  seaweed(ctx, o, t) {
    for (const dx of [-14, 0, 14]) {
      const sway = Math.sin(t * 1.6 + dx) * 7;
      ctx.beginPath(); ctx.moveTo(dx, 44);
      ctx.bezierCurveTo(dx + sway, 10, dx - sway, -24, dx + sway, -52);
      ctx.strokeStyle = o.c; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
      circle(ctx, dx + sway, -52, 6, o.c);
    }
  },
  starfish(ctx, o) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * TAU;
      const r = i % 2 ? 14 : 30;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = o.c; ctx.fill();
    for (const [x, y] of [[0, 0], [-11, -6], [11, -6], [-7, 11], [7, 11], [0, -17]]) {
      circle(ctx, x, y, 3.2, o.c2);
    }
    circle(ctx, -4, -2, 2, '#3b2d4d'); circle(ctx, 4, -2, 2, '#3b2d4d');
  },
  shell(ctx, o) {
    ctx.beginPath(); ctx.arc(0, 14, 30, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = o.c; ctx.fill();
    ctx.strokeStyle = o.c2; ctx.lineWidth = 3.4;
    for (const a of [0.25, 0.5, 0.75]) {
      const ang = Math.PI + a * Math.PI;
      line(ctx, 0, 14, Math.cos(ang) * 29, 14 + Math.sin(ang) * 29, o.c2, 3.4);
    }
    ellipse(ctx, 0, 16, 30, 8, o.c2);
  },
  crab(ctx, o) {
    ctx.strokeStyle = o.c2; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(side * 24, 8 + i * 4);
        ctx.lineTo(side * (44 + i * 4), 22 + i * 7); ctx.stroke();
      }
      line(ctx, side * 22, -8, side * 40, -26, o.c, 8);
      circle(ctx, side * 46, -32, 15, o.c);
      tri(ctx, side * 46, -32, side * 62, -44, side * 58, -24, o.c2);
    }
    ellipse(ctx, 0, 2, 32, 22, o.c);
    ellipse(ctx, 0, 8, 22, 13, 'rgba(255,255,255,0.35)');
    line(ctx, -9, -16, -11, -30, o.c2, 4); line(ctx, 9, -16, 11, -30, o.c2, 4);
    circle(ctx, -11, -33, 6, '#ffffff'); circle(ctx, 11, -33, 6, '#ffffff');
    circle(ctx, -11, -33, 3, '#1e293b'); circle(ctx, 11, -33, 3, '#1e293b');
    ctx.beginPath(); ctx.arc(0, 0, 9, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 3; ctx.stroke();
  },
  chest(ctx, o) {
    rrect(ctx, -42, -8, 84, 44, 6, o.c);
    ctx.beginPath(); ctx.arc(0, -8, 42, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = o.c; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-42, -12, 84, 7);
    rrect(ctx, -8, -46, 16, 82, 4, o.c2);
    circle(ctx, 0, -4, 11, o.c2);
    circle(ctx, 0, -7, 4, '#8a5a1e');
    rrect(ctx, -2.4, -5, 4.8, 9, 2, '#8a5a1e');
    for (const dx of [-30, 30]) circle(ctx, dx, 24, 4, o.c2);
  },
  oyster(ctx, o) {
    ctx.save(); ctx.rotate(-0.5);
    ctx.beginPath(); ctx.arc(0, 6, 32, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = o.c; ctx.fill();
    ctx.restore();
    ellipse(ctx, 0, 12, 34, 15, o.c);
    ellipse(ctx, 0, 8, 26, 11, '#e9d5ff');
    circle(ctx, 0, 2, 11, o.c2);
    circle(ctx, -4, -2, 4, 'rgba(255,255,255,0.9)');
  },
  bubbles(ctx, o, t) {
    const rise = (t * 14 + o.x) % 26;
    for (const [x, y, r] of [[0, 18, 9], [16, -4, 7], [-14, -16, 6], [4, -34, 5]]) {
      const yy = y - rise * 0.4;
      ctx.beginPath(); ctx.arc(x, yy, r, 0, TAU);
      ctx.fillStyle = 'rgba(223,246,255,0.35)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; ctx.stroke();
      circle(ctx, x - r * 0.35, yy - r * 0.35, r * 0.24, 'rgba(255,255,255,0.95)');
    }
  },
  anchor(ctx, o) {
    ctx.strokeStyle = o.c; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -34, 10, 0, TAU); ctx.lineWidth = 7; ctx.stroke();
    line(ctx, 0, -24, 0, 36, o.c, 9);
    line(ctx, -24, -12, 24, -12, o.c, 8);
    ctx.beginPath(); ctx.arc(0, 2, 36, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.lineWidth = 9; ctx.stroke();
    tri(ctx, -38, 16, -22, 30, -44, 34, o.c2);
    tri(ctx, 38, 16, 22, 30, 44, 34, o.c2);
  },
  letter(ctx, o) {
    ctx.save(); ctx.rotate(-0.08);
    rrect(ctx, -34, -22, 68, 44, 5, o.c);
    tri(ctx, -34, -22, 34, -22, 0, 8, '#f3e5c3');
    ctx.strokeStyle = '#d9c391'; ctx.lineWidth = 3;
    ctx.strokeRect(-34, -22, 68, 44);
    circle(ctx, 0, 4, 9, o.c2);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, 5);
    ctx.restore();
  },
  anemone(ctx, o, t) {
    ellipse(ctx, 0, 22, 26, 14, o.c2);
    for (let i = 0; i < 11; i++) {
      const a = Math.PI + (i / 10) * Math.PI;
      const sway = Math.sin(t * 2 + i) * 4;
      const x2 = Math.cos(a) * 30 + sway, y2 = 16 + Math.sin(a) * 34;
      line(ctx, Math.cos(a) * 10, 18, x2, y2, o.c, 7);
      circle(ctx, x2, y2, 6, o.c);
    }
  },
  balloon(ctx, o, t) {
    const bob = Math.sin(t * 0.9 + o.x * 0.05) * 4;
    ctx.save(); ctx.translate(0, bob);
    // Envelope with curved stripes, clipped to the balloon silhouette.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.bezierCurveTo(-40, 8, -38, -44, 0, -52);
    ctx.bezierCurveTo(38, -44, 40, 8, 0, 34);
    ctx.closePath(); ctx.clip();
    ctx.fillStyle = o.c; ctx.fillRect(-42, -54, 84, 92);
    ctx.fillStyle = o.c2;
    for (const fx of [-0.62, 0, 0.62]) {
      ctx.beginPath(); ctx.ellipse(fx * 38, -8, 11, 48, 0, 0, TAU); ctx.fill();
    }
    ellipse(ctx, -14, -26, 10, 18, 'rgba(255,255,255,0.4)', 0.4);
    ctx.restore();
    line(ctx, -12, 32, -9, 48, '#7c4f16', 2.6);
    line(ctx, 12, 32, 9, 48, '#7c4f16', 2.6);
    rrect(ctx, -13, 48, 26, 18, 4, '#a06a35');
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-13, 55, 26, 4);
    ctx.restore();
  },
  kite(ctx, o) {
    tri(ctx, 0, -38, 26, 0, 0, 0, o.c);
    tri(ctx, 0, -38, -26, 0, 0, 0, o.c2);
    tri(ctx, 0, 44, 26, 0, 0, 0, o.c2);
    tri(ctx, 0, 44, -26, 0, 0, 0, o.c);
    ctx.beginPath(); ctx.moveTo(0, 44);
    ctx.bezierCurveTo(16, 66, -14, 82, 4, 104);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.6; ctx.stroke();
    for (const [x, y, col] of [[9, 60, '#e05252'], [-6, 78, '#38bdf8'], [3, 96, '#f59e0b']]) {
      tri(ctx, x - 8, y, x + 8, y, x, y + 10, col);
    }
  },
  house(ctx, o) {
    rrect(ctx, -38, -8, 76, 52, 4, o.c);
    tri(ctx, -46, -8, 46, -8, 0, -48, o.c2);
    rrect(ctx, 22, -44, 13, 24, 3, '#b08968');
    rrect(ctx, -11, 12, 22, 32, 8, '#8a5a3b');
    circle(ctx, 6, 28, 3, '#ffd94d');
    rrect(ctx, -30, 4, 17, 17, 3, '#bfe8ff');
    rrect(ctx, 14, 4, 17, 17, 3, '#bfe8ff');
    line(ctx, -21.5, 4, -21.5, 21, '#ffffff', 2.6);
    line(ctx, 22.5, 4, 22.5, 21, '#ffffff', 2.6);
    circle(ctx, 0, -24, 8, '#fff6e0');
    circle(ctx, 0, -24, 4.5, '#bfe8ff');
  },
  tree(ctx, o) {
    rrect(ctx, -6, 6, 12, 40, 5, o.c2);
    circle(ctx, 0, -22, 30, o.c);
    circle(ctx, -24, -4, 21, o.c);
    circle(ctx, 24, -4, 21, o.c);
    circle(ctx, -10, -30, 16, 'rgba(255,255,255,0.18)');
    for (const [x, y] of [[-16, -18], [12, -32], [20, -6], [-4, -8]]) {
      circle(ctx, x, y, 4.6, '#e05252');
    }
  },
  tent(ctx, o) {
    tri(ctx, -46, 34, 46, 34, 0, -38, o.c);
    tri(ctx, -15, 34, 15, 34, 0, -12, '#5b3a12');
    tri(ctx, -46, 34, -15, 34, 0, -38, 'rgba(255,255,255,0.22)');
    line(ctx, 0, -38, 0, -56, '#7c4f16', 3.4);
    tri(ctx, 0, -56, 24, -49, 0, -42, o.c2);
    for (const fx of [-30, 30]) circle(ctx, fx, 22, 4, o.c2);
  },
  bunting(ctx, o) {
    const cols = ['#e05252', '#ffd94d', '#38bdf8', '#34d399', '#f472b6'];
    for (const [x0, x1, sag] of [[-300, 0, 34], [0, 300, 34]]) {
      ctx.beginPath(); ctx.moveTo(x0, -16);
      ctx.quadraticCurveTo((x0 + x1) / 2, -16 + sag * 2, x1, -16);
      ctx.strokeStyle = 'rgba(71,85,105,0.7)'; ctx.lineWidth = 2.6; ctx.stroke();
      for (let i = 1; i < 10; i++) {
        const u = i / 10;
        const x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * ((x0 + x1) / 2) + u * u * x1;
        const y = (1 - u) * (1 - u) * -16 + 2 * (1 - u) * u * (-16 + sag * 2) + u * u * -16;
        tri(ctx, x - 11, y, x + 11, y, x, y + 24, cols[i % cols.length]);
      }
    }
  },
  flag(ctx, o, t) {
    line(ctx, 0, 26, 0, -30, '#7c4f16', 4.4);
    const wave = Math.sin(t * 3) * 3;
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(18, -34 + wave, 36, -27 + wave);
    ctx.quadraticCurveTo(18, -18 + wave, 0, -13);
    ctx.closePath(); ctx.fillStyle = o.c; ctx.fill();
    circle(ctx, 0, -33, 5, '#ffd94d');
  },
};

// Draw one object at its panel position. `t` is seconds, for gentle motion.
export function paintObject(ctx, obj, t) {
  const painter = PAINTERS[obj.t];
  if (!painter) return;
  ctx.save();
  ctx.translate(obj.x, obj.y);
  if (obj.flip) ctx.scale(-1, 1);
  ctx.scale(obj.s, obj.s);
  painter(ctx, obj, t);
  ctx.restore();
}
