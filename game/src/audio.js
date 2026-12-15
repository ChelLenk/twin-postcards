// audio.js — generated WebAudio: a soft chime on each find, a low thud on a
// mistake, paper-and-bell sounds for hints and scene changes. No audio files.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (muted) return null;
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.07, delay = 0, slideTo = null) {
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export const sfx = {
  find(combo = 1) {
    const base = 660 + Math.min(combo, 8) * 55;
    tone(base, 0.16, "sine", 0.09);
    tone(base * 1.5, 0.22, "sine", 0.07, 0.07);
    tone(base * 2, 0.3, "triangle", 0.05, 0.14);
  },
  mistake() { tone(190, 0.22, "triangle", 0.09, 0, 120); },
  hint() { tone(880, 0.14, "sine", 0.06); tone(1174, 0.2, "sine", 0.05, 0.1); },
  tick() { tone(1046, 0.06, "square", 0.025); },
  complete() {
    for (const [i, f] of [523, 659, 784, 1046].entries()) tone(f, 0.34, "triangle", 0.08, i * 0.12);
  },
  fail() { tone(392, 0.3, "triangle", 0.08); tone(311, 0.42, "triangle", 0.08, 0.18); },
  select() { tone(587, 0.08, "triangle", 0.05); },
};
