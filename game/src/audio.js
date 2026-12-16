// Tiny WebAudio synth: every sound is an oscillator, nothing is loaded.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (muted || !ensure()) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sound = {
  unlock() { ensure(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  click() { tone(660, 0, 0.08, 'triangle', 0.08); },
  found(combo = 1) {
    const base = 523 * Math.pow(1.059, Math.min(combo - 1, 7));
    tone(base, 0, 0.16, 'sine', 0.18);
    tone(base * 1.25, 0.07, 0.18, 'sine', 0.18);
    tone(base * 1.5, 0.14, 0.26, 'triangle', 0.16);
  },
  wrong() {
    tone(196, 0, 0.2, 'square', 0.07);
    tone(147, 0.09, 0.24, 'square', 0.07);
  },
  hint() {
    tone(1047, 0, 0.14, 'sine', 0.12);
    tone(1568, 0.1, 0.2, 'sine', 0.1);
  },
  complete() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.16));
  },
};
