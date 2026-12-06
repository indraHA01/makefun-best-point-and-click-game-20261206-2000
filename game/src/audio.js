// audio.js — every sound in the game, synthesized live with WebAudio: no
// audio files, no network. A click, a pickup chime, a wrong-move thud, the
// win arpeggio, and a soft wave loop for the night sea.
let ctx = null;
let muted = false;
let waveNodes = null;

export function ensureAudio() {
  if (ctx) return;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ctx = null;
  }
}

export function toggleMute() {
  muted = !muted;
  if (waveNodes) waveNodes.gain.gain.value = muted ? 0 : 0.05;
  return muted;
}

function tone(freq, dur, type, vol, when = 0, slideTo = null) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playClick() { tone(660, 0.07, 'triangle', 0.12); }
export function playPickup() { tone(523, 0.12, 'sine', 0.16); tone(784, 0.18, 'sine', 0.16, 0.08); }
export function playThud() { tone(140, 0.16, 'sawtooth', 0.1, 0, 90); }
export function playTalk() { tone(440, 0.06, 'sine', 0.07); tone(554, 0.06, 'sine', 0.07, 0.07); }
export function playWin() {
  const notes = [523, 659, 784, 1047, 1319];
  notes.forEach((n, i) => tone(n, 0.5, 'sine', 0.14, i * 0.13));
}

export function startWaves() {
  if (!ctx || waveNodes) return;
  try {
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02; // brown-ish noise
      data[i] = last * 3;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    const gain = ctx.createGain();
    gain.gain.value = muted ? 0 : 0.05;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.02;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    lfo.start();
    waveNodes = { gain };
  } catch {
    waveNodes = null;
  }
}
