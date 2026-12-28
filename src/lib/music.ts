// Gentle background music made in the browser, so there are no audio files to load.
const CHORDS = [
  [261.63, 329.63, 392.0], // C
  [220.0, 261.63, 329.63], // Am
  [174.61, 220.0, 261.63], // F
  [196.0, 246.94, 293.66], // G
];
const MELODY = [523.25, 587.33, 659.25, 783.99, 880.0];
const BAR = 4;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timer: ReturnType<typeof setInterval> | undefined;
let nextBar = 0;
let bar = 0;
let level = 0;
const ducks = new Set<string>();

function note(freq: number, at: number, length: number, peak: number) {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(peak, at + length * 0.3);
  gain.gain.linearRampToValueAtTime(0, at + length);
  osc.connect(gain).connect(master);
  osc.start(at);
  osc.stop(at + length);
}

function schedule() {
  if (!ctx) return;
  while (nextBar < ctx.currentTime + 1) {
    const start = Math.max(nextBar, ctx.currentTime);
    for (const f of CHORDS[bar % CHORDS.length]) note(f, start, BAR * 1.2, 0.04);
    for (let beat = 0; beat < BAR; beat += 1) {
      if (Math.random() < 0.6) note(MELODY[Math.floor(Math.random() * MELODY.length)], start + beat, 1.2, 0.03);
    }
    nextBar = start + BAR;
    bar += 1;
  }
}

function applyVolume() {
  if (ctx && master) master.gain.setTargetAtTime(ducks.size ? 0 : level, ctx.currentTime, 0.2);
}

/** Browsers only let sound start after the player has tapped or typed. */
export function resumeMusic() {
  if (level) void ctx?.resume();
}

export function setMusicLevel(value: number) {
  level = value;
  if (!value) {
    clearInterval(timer);
    timer = undefined;
    void ctx?.suspend();
    return;
  }
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
  }
  resumeMusic();
  applyVolume();
  if (!timer) {
    schedule();
    timer = setInterval(schedule, 500);
  }
}

/** Silences the music while the game voice or the microphone is in use. */
export function duckMusic(source: "voice" | "mic", on: boolean) {
  if (on) ducks.add(source);
  else ducks.delete(source);
  applyVolume();
}
