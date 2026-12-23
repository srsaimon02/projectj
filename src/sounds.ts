// The browser makes every sound while you play, so there are no audio files to load or license

type Note = {
  from: number; // pitch in Hz
  to?: number; // slides to this pitch
  at?: number; // seconds from now
  length?: number;
  volume?: number;
  wave?: OscillatorType;
};

const MUTED_KEY = "job-hopper:muted";
const VOLUME = 0.7;

let audio: AudioContext | undefined;
let output: GainNode;
let muted = false;
try {
  muted = localStorage.getItem(MUTED_KEY) === "yes";
} catch {
  // Storage is blocked, so sound just starts on
}

function playNote({ from, to = from, at = 0, length = 0.15, volume = 0.4, wave = "sine" }: Note) {
  if (!audio) return;
  const start = audio.currentTime + at;
  const pitch = new OscillatorNode(audio, { type: wave, frequency: from });
  pitch.frequency.setValueAtTime(from, start);
  pitch.frequency.exponentialRampToValueAtTime(to, start + length * 0.7);

  // Fade in and out, or every note would click
  const loudness = new GainNode(audio, { gain: 0 });
  loudness.gain.setValueAtTime(0, start);
  loudness.gain.linearRampToValueAtTime(volume, start + 0.008);
  loudness.gain.exponentialRampToValueAtTime(0.0001, start + length);
  loudness.gain.linearRampToValueAtTime(0, start + length + 0.01);

  pitch.connect(loudness).connect(output);
  pitch.start(start);
  pitch.stop(start + length + 0.02);
}

// Like a drop landing in the lake. The pitch changes a little so it doesn't get boring.
const plop = (at = 0, pitch = 1) => {
  const vary = pitch * (0.92 + Math.random() * 0.16);
  playNote({ from: 260 * vary, to: 760 * vary, at, length: 0.13, volume: 0.5 });
};

const chime = (pitches: number[], gap: number, length: number) =>
  pitches.forEach((from, i) => {
    playNote({ from, at: i * gap, length, volume: 0.32, wave: "triangle" });
    playNote({ from: from * 2, at: i * gap, length: length * 0.6, volume: 0.08 });
  });

const SOUNDS = {
  start: () => [0.8, 1, 1.3].forEach((pitch, i) => plop(i * 0.09, pitch)),
  answer: () => plop(),
  back: () => playNote({ from: 620, to: 240, length: 0.13, volume: 0.4 }),
  guess: () => chime([392, 523.25, 659.25], 0.11, 0.5), // G C E, left hanging
  wrong: () => plop(0, 0.6), // a deeper plop than an answer
  won: () => chime([523.25, 659.25, 783.99, 1046.5], 0.1, 0.7),
  lost: () => chime([392, 369.99, 349.23, 261.63], 0.2, 0.45),
  learned: () => chime([659.25, 783.99, 987.77, 1318.5], 0.08, 0.6),
};

export function playSound(name: keyof typeof SOUNDS) {
  if (muted) return;
  try {
    // Browsers only allow sound after a click or tap, so this waits for the first one
    if (!audio) {
      audio = new AudioContext();
      output = new GainNode(audio, { gain: VOLUME });
      output.connect(audio.destination);
    }
    if (audio.state !== "running") audio.resume().catch(() => {});
    SOUNDS[name]();
  } catch {
    // No sound on this browser, but the game still works
  }
}

export const isMuted = () => muted;

export function setMuted(value: boolean) {
  muted = value;
  try {
    localStorage.setItem(MUTED_KEY, value ? "yes" : "no");
  } catch {
    // Can't remember the choice, but it still works for this game
  }
}
