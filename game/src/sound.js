// A tiny synthesized sound layer: every effect is a short Web Audio envelope, no audio files.
// The context is created lazily on the first gesture and every call is a no-op if audio is blocked.

let audio = null;
let muted = false;

function ensureAudio() {
  if (audio) return audio;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audio = new Ctor();
  } catch {
    audio = null;
  }
  return audio;
}

function tone(freq, startAt, length, kind, volume) {
  const ac = ensureAudio();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = kind;
  osc.frequency.setValueAtTime(freq, ac.currentTime + startAt);
  gain.gain.setValueAtTime(0.0001, ac.currentTime + startAt);
  gain.gain.exponentialRampToValueAtTime(volume, ac.currentTime + startAt + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + startAt + length);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime + startAt);
  osc.stop(ac.currentTime + startAt + length + 0.02);
}

/** A bright two-note chime for each find; the chain length lifts the second note higher. */
export function playFind(chain) {
  const lift = 1 + Math.min(chain, 4) * 0.09;
  tone(660, 0, 0.16, 'triangle', 0.16);
  tone(880 * lift, 0.07, 0.22, 'triangle', 0.14);
}

export function playMiss() {
  tone(180, 0, 0.14, 'sawtooth', 0.08);
  tone(140, 0.05, 0.16, 'sawtooth', 0.07);
}

export function playHint() {
  tone(520, 0, 0.2, 'sine', 0.1);
  tone(780, 0.1, 0.3, 'sine', 0.09);
}

export function playClear() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.3, 'triangle', 0.13));
}

export function playTimeout() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.14, 0.32, 'sine', 0.12));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

/** Called from a real user gesture so the browser lets the audio context start. */
export function wakeAudio() {
  const ac = ensureAudio();
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
}
