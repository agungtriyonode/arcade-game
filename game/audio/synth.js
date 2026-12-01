// TASK: synthesized sound effects (WebAudio, created after the first gesture).

let audioCtx = null;
let audioMuted = false;

function unlockAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  } catch (e) {
    audioCtx = null;
  }
}

function isMuted() {
  return audioMuted;
}

function setMuted(m) {
  audioMuted = m;
}

function toneSfx(f0, f1, dur, type, vol, when) {
  const t0 = audioCtx.currentTime + (when || 0);
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t0);
  o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g);
  g.connect(audioCtx.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

function noiseSfx(dur, vol) {
  const len = Math.floor(audioCtx.sampleRate * dur);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  // Seeded noise (tiny LCG): the same burst every time, no unseeded source.
  let s = 123456789;
  for (let i = 0; i < len; i += 1) {
    s = (Math.imul(s, 1103515245) + 12345) | 0;
    data[i] = (((s >>> 0) / 4294967296) * 2 - 1) * (1 - i / len);
  }
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  const g = audioCtx.createGain();
  g.gain.value = vol;
  src.connect(g);
  g.connect(audioCtx.destination);
  src.start();
}

function playSfx(name) {
  if (audioMuted || !audioCtx) return;
  try {
    if (name === 'pulse') toneSfx(880, 440, 0.06, 'square', 0.06, 0);
    else if (name === 'shatter1') { noiseSfx(0.1, 0.1); toneSfx(220, 90, 0.14, 'triangle', 0.1, 0); }
    else if (name === 'shatter2') { noiseSfx(0.12, 0.12); toneSfx(330, 110, 0.16, 'triangle', 0.12, 0); }
    else if (name === 'shatter3') { noiseSfx(0.15, 0.14); toneSfx(440, 130, 0.18, 'triangle', 0.14, 0); }
    else if (name === 'shatter5') { noiseSfx(0.2, 0.18); toneSfx(660, 140, 0.22, 'triangle', 0.16, 0); toneSfx(990, 220, 0.18, 'square', 0.06, 0.02); }
    else if (name === 'hurt') toneSfx(160, 55, 0.28, 'sawtooth', 0.14, 0);
    else if (name === 'wave') { toneSfx(523, 523, 0.09, 'triangle', 0.09, 0); toneSfx(784, 784, 0.12, 'triangle', 0.09, 0.09); }
    else if (name === 'gameover') { toneSfx(392, 392, 0.16, 'triangle', 0.12, 0); toneSfx(311, 311, 0.16, 'triangle', 0.12, 0.16); toneSfx(233, 180, 0.3, 'triangle', 0.12, 0.32); }
  } catch (e) {
    // Audio is decoration: never let it break the game.
  }
}
