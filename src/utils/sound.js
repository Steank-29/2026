// All sounds are synthesised with WebAudio: no audio files needed.
let ctx;

export function unlockAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = ctx || new AC();
  if (ctx.state === "suspended") ctx.resume();
}

function tone(freq, { start = 0, dur = 0.9, vol = 0.18, type = "sine" } = {}) {
  if (!ctx) return;
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

// soft bell: a note plus a quiet octave above
function bell(freq, opts = {}) {
  tone(freq, opts);
  tone(freq * 2, { ...opts, vol: (opts.vol ?? 0.18) * 0.35, dur: (opts.dur ?? 0.9) * 0.7 });
}

const NOTES = { 3: 523.25, 2: 659.25, 1: 783.99 }; // C5, E5, G5

export function playBeat(n) {
  bell(NOTES[n], { dur: 0.95 });
}

export function playGo() {
  [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) =>
    bell(f, { start: i * 0.09, dur: 1.6, vol: 0.16 })
  );
}

export function playTick() {
  tone(1200, { dur: 0.05, vol: 0.02 });
}
