"use client";
// Ambient wedding music synthesised with the Web Audio API.
// No external audio files needed - works fully offline.

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let schedulerId: number | null = null;
let nextNoteTime = 0;
let currentStep = 0;
let isPaused = false;

// Romantic chord progression: C – G – Am – F (arpeggiated)
// Each entry: the chord tones (MIDI) + a bass root.
const PATTERN = [
  { chords: [60, 64, 67], root: 48 }, // C  major
  { chords: [59, 62, 67], root: 43 }, // G  major
  { chords: [57, 60, 64], root: 45 }, // A  minor
  { chords: [53, 57, 60], root: 41 }, // F  major
];

const BPM = 74;
const STEP_DURATION = 60 / BPM / 2; // 8th-note grid

function midiToFreq(m: number) {
  if (!Number.isFinite(m)) return 0;
  return 440 * Math.pow(2, (m - 69) / 12);
}

function playTone(freq: number, start: number, duration: number, velocity = 0.12, type: OscillatorType = "sine", when = 0) {
  if (!ctx || !master) return;
  // Guard against non-finite frequencies (NaN / Infinity)
  if (!Number.isFinite(freq) || freq <= 0) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const at = start + when;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(velocity, at + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(at);
  osc.stop(at + duration + 0.15);
}

function scheduleStep(step: number, time: number) {
  const bar = PATTERN[Math.floor(step / 8) % PATTERN.length];
  const posInBar = step % 8;
  const arpIndex = [0, 1, 2, 1, 2, 3, 2, 1][posInBar];

  // Soft pad chord at the start of every bar
  if (posInBar === 0) {
    for (const chordNote of bar.chords) {
      playTone(midiToFreq(chordNote), time, STEP_DURATION * 7.5, 0.035, "triangle");
    }
  }

  // Sparkling arpeggio (one octave up)
  playTone(midiToFreq(bar.chords[arpIndex] + 12), time, STEP_DURATION * 1.2, 0.07, "sine");

  // Gentle bass on beat 1
  if (posInBar === 0) {
    playTone(midiToFreq(bar.root), time, STEP_DURATION * 3.5, 0.09, "triangle");
  }

  // Occasional soft high shimmer
  if (posInBar === 2 || posInBar === 6) {
    playTone(midiToFreq(bar.chords[2] + 24), time, STEP_DURATION * 2.5, 0.025, "sine", STEP_DURATION / 2);
  }
}

function schedulerLoop() {
  if (!ctx) return;
  while (nextNoteTime < ctx.currentTime + 0.6) {
    scheduleStep(currentStep, nextNoteTime);
    nextNoteTime += STEP_DURATION;
    currentStep++;
  }
  schedulerId = window.setTimeout(schedulerLoop, 200);
}

export async function ensureAudioContext() {
  if (typeof window === "undefined") return false;
  if (document.visibilityState !== "visible" || !document.hasFocus()) return false;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch (error) {
      if (error instanceof DOMException && error.name === "NotAllowedError") return false;
      throw error;
    }
  }
  if (document.visibilityState !== "visible" || !document.hasFocus()) {
    if (ctx.state === "running") await ctx.suspend();
    return false;
  }
  return ctx.state === "running";
}

export async function startMusic() {
  const ready = await ensureAudioContext();
  if (!ready || !ctx || !master) return false;
  const wasPaused = isPaused;
  isPaused = false;
  if (schedulerId !== null) return true;
  // Ramp volume back up
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(Math.max(master.gain.value, 0.01), ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.4);
  if (!wasPaused) {
    nextNoteTime = ctx.currentTime + 0.08;
    currentStep = 0;
  } else if (nextNoteTime < ctx.currentTime) {
    nextNoteTime = ctx.currentTime + 0.08;
  }
  schedulerLoop();
  return true;
}

export function stopMusic() {
  isPaused = false;
  currentStep = 0;
  if (schedulerId !== null) {
    clearTimeout(schedulerId);
    schedulerId = null;
  }
  if (!ctx || !master) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
}

export async function pauseMusic() {
  if (!ctx || schedulerId === null) return;
  isPaused = true;
  if (schedulerId !== null) {
    clearTimeout(schedulerId);
    schedulerId = null;
  }
  if (!master) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
  await new Promise<void>(resolve => window.setTimeout(resolve, 400));
  if (isPaused && ctx.state === "running") await ctx.suspend();
}