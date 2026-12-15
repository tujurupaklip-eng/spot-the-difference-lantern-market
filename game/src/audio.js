// Tiny generated sound effects with the WebAudio API: no audio files are
// loaded, so the game still plays completely offline. Sounds are created
// lazily after the first user gesture, as browsers require.

let audioCtx = null;
let muted = false;

function ensureContext() {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? window.webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) audioCtx = new Ctor();
  if (audioCtx.state === "suspended") void audioCtx.resume();
  return audioCtx;
}

function tone({ freq, endFreq, at, dur, type = "sine", gain = 0.16 }) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const vol = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
  vol.gain.setValueAtTime(gain, t0);
  vol.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(vol).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function playFound(combo = 1) {
  const base = 520 + Math.min(combo, 8) * 40;
  tone({ freq: base, endFreq: base * 1.5, at: 0, dur: 0.16, type: "triangle" });
  tone({ freq: base * 1.5, endFreq: base * 2, at: 0.07, dur: 0.2, type: "triangle", gain: 0.12 });
}

export function playMiss() {
  tone({ freq: 180, endFreq: 120, at: 0, dur: 0.18, type: "square", gain: 0.07 });
}

export function playHint() {
  tone({ freq: 880, at: 0, dur: 0.12, type: "sine", gain: 0.1 });
  tone({ freq: 1174, at: 0.1, dur: 0.16, type: "sine", gain: 0.1 });
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) =>
    tone({ freq: f, at: i * 0.09, dur: 0.22, type: "triangle", gain: 0.14 }),
  );
}

export function playLose() {
  [392, 330, 262].forEach((f, i) =>
    tone({ freq: f, at: i * 0.12, dur: 0.2, type: "triangle", gain: 0.12 }),
  );
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}
