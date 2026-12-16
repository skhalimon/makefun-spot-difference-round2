// Game state and input for The Clockwork Greenhouse.
// Two canvases show the same scene; the right one carries the differences
// from levels.js. Clicking either panel (or moving the keyboard ring and
// pressing Enter) marks a difference on both pictures at once.

import { LEVELS, PANEL_W, PANEL_H, rightObjects, diffSpots, hitTest } from './levels.js';
import { paintBackdrop, paintObject } from './art.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('panel-left'), $('panel-right')];
const ctxs = canvases.map((c) => c.getContext('2d'));
const wraps = [$('wrap-left'), $('wrap-right')];

const state = {
  levelIndex: 0,
  found: new Set(),
  hints: 3,
  hintSpot: null,       // {x, y, until} pulsing ring from the last hint
  misses: [],           // {x, y, at} red crosses that fade out
  bursts: [],           // sparkle particles on a find
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  startedAt: 0,
  elapsed: 0,
  paused: false,
  finished: false,
  score: 0,
  mistakes: 0,
  combo: 0,
  lastFindAt: 0,
  frozenTime: null,     // screenshot mode pins the clock and the motion
};

const level = () => LEVELS[state.levelIndex];
const now = () => (state.frozenTime !== null ? state.frozenTime : performance.now() / 1000);

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function message(text) { $('message').textContent = text; }

function startLevel(index, keepScore = false) {
  state.levelIndex = index;
  state.found = new Set();
  state.hints = 3;
  state.hintSpot = null;
  state.misses = [];
  state.bursts = [];
  state.elapsed = 0;
  state.startedAt = now();
  state.paused = false;
  state.finished = false;
  state.mistakes = 0;
  state.combo = 0;
  if (!keepScore) state.score = 0;
  $('overlay').classList.remove('show');
  $('level-sub').textContent =
    `${level().name} — ${level().sub}. ${level().diffs.length} differences to find.`;
  message('Find every difference. A wrong click costs 25 points.');
  buildLevelTabs();
  refreshHud();
}

function buildLevelTabs() {
  const tabs = $('level-tabs');
  tabs.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const b = document.createElement('button');
    b.textContent = `${i + 1}. ${lv.name.replace('The ', '')}`;
    if (i === state.levelIndex) b.className = 'level-on';
    b.onclick = () => { sound.unlock(); sound.click(); startLevel(i); };
    tabs.appendChild(b);
    tabs.appendChild(document.createTextNode(' '));
  });
}

function refreshHud() {
  const total = level().diffs.length;
  const left = total - state.found.size;
  $('left-count').textContent = left === 0 ? 'ALL FOUND!' : `${left} LEFT`;
  const pips = $('pips');
  pips.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const pip = document.createElement('i');
    if (i < state.found.size) pip.className = 'on';
    pips.appendChild(pip);
  }
  $('score').textContent = state.score;
  $('mistakes').textContent = state.mistakes;
  $('hints-left').textContent = state.hints;
  $('btn-hint').disabled = state.hints === 0 || state.finished;
  $('timer').textContent = fmtTime(state.elapsed);
}

// ---- marking a difference -------------------------------------------------
function markAt(x, y, side) {
  if (state.finished || state.paused) return;
  sound.unlock();
  const idx = hitTest(level(), state.found, x, y);
  if (idx >= 0) {
    state.found.add(idx);
    const t = now();
    state.combo = t - state.lastFindAt < 6 ? state.combo + 1 : 1;
    state.lastFindAt = t;
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    sound.found(state.combo);
    for (const spot of diffSpots(level(), level().diffs[idx])) spawnBurst(spot.x, spot.y);
    const left = level().diffs.length - state.found.size;
    message(`✓ ${cap(level().diffs[idx].label)}! +${gained}` +
      (state.combo > 1 ? ` · combo ×${state.combo}` : '') +
      (left ? ` · ${left} to go.` : ''));
    if (left === 0) finishLevel();
  } else {
    state.mistakes += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.misses.push({ x, y, at: now() });
    sound.wrong();
    wraps[side].classList.remove('shake');
    void wraps[side].offsetWidth;
    wraps[side].classList.add('shake');
    message('✗ Nothing different there. −25 points.');
  }
  refreshHud();
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function spawnBurst(x, y) {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    state.bursts.push({
      x, y, vx: Math.cos(a) * (46 + (i % 4) * 16), vy: Math.sin(a) * (46 + (i % 4) * 16) - 24,
      at: now(), hue: [45, 150, 200, 330][i % 4],
    });
  }
}

function useHint() {
  if (state.finished || state.paused || state.hints === 0) return;
  sound.unlock();
  const unfound = level().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  const idx = unfound[Math.floor(Math.random() * unfound.length)];
  const spot = diffSpots(level(), level().diffs[idx])[0];
  state.hintSpot = { x: spot.x, y: spot.y, until: now() + 2.6 };
  state.hints -= 1;
  state.score = Math.max(0, state.score - 40);
  sound.hint();
  message('Something differs inside the pulsing ring. −40 points.');
  refreshHud();
}

function finishLevel() {
  state.finished = true;
  const secs = Math.round(state.elapsed);
  const timeBonus = Math.max(0, level().par - secs) * 2;
  state.score += timeBonus;
  const stars = state.mistakes === 0 && secs <= level().par ? 3
    : state.mistakes <= 3 ? 2 : 1;
  sound.complete();
  const last = state.levelIndex === LEVELS.length - 1;
  $('card-title').textContent = last ? 'Fair champion!' : 'Level complete!';
  $('card-stars').textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  $('card-text').innerHTML =
    `All ${level().diffs.length} differences in <b>${level().name}</b> found in ` +
    `<b>${fmtTime(secs)}</b> with ${state.mistakes} miss${state.mistakes === 1 ? '' : 'es'}.` +
    (timeBonus ? `<br>Time bonus +${timeBonus}.` : '') +
    `<br>Score so far: <b>${state.score}</b>.` +
    (last ? '<br>That was the last scene — play any level again from the tabs below.' : '');
  $('card-next').textContent = last ? 'Back to level 1' : 'Next level →';
  $('overlay').classList.add('show');
  refreshHud();
}

// ---- drawing ---------------------------------------------------------------
function drawPanel(ctx, objects, t) {
  paintBackdrop(ctx, level(), PANEL_W, PANEL_H);
  for (const obj of objects) if (obj) paintObject(ctx, obj, t);

  // Markers on every difference found so far, on both pictures.
  for (const idx of state.found) {
    const diff = level().diffs[idx];
    for (const spot of diffSpots(level(), diff)) drawMarker(ctx, spot.x, spot.y, diff.r);
  }
  // Fading red crosses where a click missed.
  for (const miss of state.misses) {
    const age = t - miss.at;
    if (age > 0.9) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age / 0.9;
    ctx.strokeStyle = '#e05252'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const r = 15;
    ctx.beginPath();
    ctx.moveTo(miss.x - r, miss.y - r); ctx.lineTo(miss.x + r, miss.y + r);
    ctx.moveTo(miss.x + r, miss.y - r); ctx.lineTo(miss.x - r, miss.y + r);
    ctx.stroke();
    ctx.restore();
  }
  // Hint ring, pulsing on both panels.
  if (state.hintSpot && t < state.hintSpot.until) {
    const pulse = 1 + Math.sin(t * 7) * 0.14;
    ctx.save();
    ctx.strokeStyle = '#f5b921'; ctx.lineWidth = 5;
    ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * 40;
    ctx.beginPath(); ctx.arc(state.hintSpot.x, state.hintSpot.y, 52 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  // Sparkles from the last find.
  for (const p of state.bursts) {
    const age = t - p.at;
    if (age > 0.8) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age / 0.8;
    ctx.fillStyle = `hsl(${p.hue} 90% 62%)`;
    ctx.beginPath();
    ctx.arc(p.x + p.vx * age, p.y + p.vy * age + 90 * age * age, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Keyboard ring, mirrored on both pictures.
  if (state.cursor.visible && !state.finished) {
    ctx.save();
    ctx.strokeStyle = '#22304a'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 27.5, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e05252';
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(20,38,52,0.55)';
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = '#fff8ea';
    ctx.font = '800 44px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('Paused', PANEL_W / 2, PANEL_H / 2);
  }
}

function drawMarker(ctx, x, y, r) {
  ctx.save();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(x, y, r * 0.82, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#e05252'; ctx.lineWidth = 4.6;
  ctx.beginPath(); ctx.arc(x, y, r * 0.82, 0, Math.PI * 2); ctx.stroke();
  // Check badge at the ring's top-right.
  const bx = x + r * 0.58, by = y - r * 0.58;
  ctx.fillStyle = '#17877b';
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 7, by - 5.5);
  ctx.stroke();
  ctx.restore();
}

function frame() {
  const t = now();
  if (!state.paused && !state.finished) {
    state.elapsed = t - state.startedAt;
    $('timer').textContent = fmtTime(state.elapsed);
  }
  state.misses = state.misses.filter((m) => t - m.at < 1);
  state.bursts = state.bursts.filter((p) => t - p.at < 0.9);
  drawPanel(ctxs[0], level().objects, t);
  drawPanel(ctxs[1], rightObjects(level()), t);
  // A screenshot pose is a still: draw it once and stop.
  if (state.frozenTime === null) requestAnimationFrame(frame);
}

// ---- input -----------------------------------------------------------------
canvases.forEach((canvas, side) => {
  canvas.addEventListener('pointerdown', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * PANEL_W;
    const y = ((ev.clientY - rect.top) / rect.height) * PANEL_H;
    state.cursor = { x, y, visible: false };
    markAt(x, y, side);
  });
});

const KEYS = {
  ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16],
  a: [-16, 0], d: [16, 0], w: [0, -16], s: [0, 16],
};
document.addEventListener('keydown', (ev) => {
  const move = KEYS[ev.key] || KEYS[ev.key.toLowerCase()];
  if (move) {
    ev.preventDefault();
    state.cursor.visible = true;
    const step = ev.shiftKey ? 3 : 1;
    state.cursor.x = Math.min(PANEL_W - 8, Math.max(8, state.cursor.x + move[0] * step));
    state.cursor.y = Math.min(PANEL_H - 8, Math.max(8, state.cursor.y + move[1] * step));
    return;
  }
  const key = ev.key.toLowerCase();
  if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    state.cursor.visible = true;
    markAt(state.cursor.x, state.cursor.y, 0);
  } else if (key === 'h') useHint();
  else if (key === 'p') togglePause();
  else if (key === 'r') { sound.click(); startLevel(state.levelIndex); }
  else if (key === 'm') toggleSound();
  else if (['1', '2', '3'].includes(key)) startLevel(Number(key) - 1);
});

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  if (state.paused) state.pausedAt = now();
  else state.startedAt += now() - state.pausedAt;
  $('btn-pause').textContent = state.paused ? 'Resume (P)' : 'Pause (P)';
  sound.click();
}
function toggleSound() {
  const muted = sound.toggleMute();
  $('btn-sound').textContent = muted ? 'Muted (M)' : 'Sound (M)';
  if (!muted) sound.click();
}

$('btn-hint').onclick = useHint;
$('btn-pause').onclick = () => { sound.unlock(); togglePause(); };
$('btn-restart').onclick = () => { sound.unlock(); sound.click(); startLevel(state.levelIndex); };
$('btn-sound').onclick = () => { sound.unlock(); toggleSound(); };
$('card-replay').onclick = () => { sound.click(); startLevel(state.levelIndex); };
$('card-next').onclick = () => {
  sound.click();
  startLevel((state.levelIndex + 1) % LEVELS.length, true);
};

// ---- screenshot poses --------------------------------------------------------
// ?shot=play&level=2&found=3 pins a mid-game moment (real state, real
// rendering) so the entry's screenshots are reproducible: some differences
// marked, several still hiding, the counter showing how many remain.
// ?shot=complete shows the settlement card over a fully marked scene.
function applyShotPose() {
  const q = new URLSearchParams(location.search);
  if (!q.has('shot')) return;
  const lvl = Math.min(LEVELS.length, Math.max(1, Number(q.get('level') || 1))) - 1;
  state.frozenTime = 12.4;
  startLevel(lvl);
  state.startedAt = state.frozenTime - Number(q.get('time') || 47);
  state.elapsed = Number(q.get('time') || 47);
  const total = level().diffs.length;
  const want = q.get('shot') === 'complete' ? total : Number(q.get('found') || 3);
  for (let i = 0; i < Math.min(want, total); i++) state.found.add(i);
  state.score = state.found.size * 125;
  state.mistakes = 1;
  if (q.get('shot') === 'complete') {
    state.finished = false;
    finishLevel();
  } else {
    message(`✓ ${cap(level().diffs[want - 1].label)}! +125 · ${total - want} to go.`);
  }
  refreshHud();
}

startLevel(0);
applyShotPose();
requestAnimationFrame(frame);
