// Synthesized Web Audio sound effects & holiday music-box player (no external assets required)

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playClick(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.09);
}

export function playFlap(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

export function playScore(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [659.25, 880]; // E5 -> A5
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + i * 0.06);
    gain.gain.setValueAtTime(0.09, now + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.06);
    osc.stop(now + i * 0.06 + 0.15);
  });
}

export function playStar(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [783.99, 1046.5, 1318.5]; // G5 -> C6 -> E6 chime
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.045);
    gain.gain.setValueAtTime(0.1, now + i * 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.045);
    osc.stop(now + i * 0.045 + 0.22);
  });
}

export function playHit(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(75, now + 0.22);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

export interface TrackSpec {
  id: string;
  title: string;
  artist: string;
  tempoMs: number;
  notes: (number | null)[];
}

export const HOLIDAY_TRACKS: TrackSpec[] = [
  {
    id: 'jingle',
    title: 'Jingle Wish Box',
    artist: 'Kitzch Pop Synth',
    tempoMs: 220,
    notes: [
      659, 659, 659, null,
      659, 659, 659, null,
      659, 784, 523, 587, 659, null, null, null,
      698, 698, 698, 698,
      698, 659, 659, 659,
      659, 587, 587, 659, 587, null, 784, null,
    ],
  },
  {
    id: 'starlight',
    title: 'Starlight Sleigh',
    artist: 'Cosmo & Wanda FM',
    tempoMs: 250,
    notes: [
      523, 659, 784, 1046, 880, 784, 659, null,
      587, 698, 880, 987, 880, 698, 587, null,
      659, 784, 987, 1175, 1046, 880, 784, 659,
      587, 784, 659, 523, null, null, null, null,
    ],
  },
  {
    id: 'twilight',
    title: 'Fairy Frost Waltz',
    artist: 'North Pole Lo-Fi',
    tempoMs: 290,
    notes: [
      587, 784, 987, 784, 880, 659, 587, null,
      523, 659, 784, 659, 698, 587, 523, null,
      659, 784, 1046, 987, 880, 784, 659, null,
      587, 698, 880, 784, null, null, null, null,
    ],
  },
];

export class HolidayMusicPlayer {
  private timer: number | null = null;
  private step = 0;
  private trackIndex = 0;
  private volume = 0.25;
  private playing = false;

  start(trackIndex: number, volume: number) {
    this.stop();
    this.trackIndex = trackIndex;
    this.volume = volume;
    this.playing = true;
    const track = HOLIDAY_TRACKS[this.trackIndex] ?? HOLIDAY_TRACKS[0];
    this.step = 0;
    this.tick();
    this.timer = window.setInterval(() => this.tick(), track.tempoMs);
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  stop() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  isPlaying() {
    return this.playing;
  }

  private tick() {
    if (!this.playing || this.volume <= 0.001) return;
    const ctx = getCtx();
    if (!ctx) return;
    const track = HOLIDAY_TRACKS[this.trackIndex] ?? HOLIDAY_TRACKS[0];
    const freq = track.notes[this.step % track.notes.length];
    this.step += 1;
    if (!freq) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.06 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + track.tempoMs / 900);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + track.tempoMs / 850);
  }
}
