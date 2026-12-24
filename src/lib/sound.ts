let audioCtx: AudioContext | null = null;
const audioCache = new Map<string, HTMLAudioElement>();
const missingFiles = new Set<string>();

/** Preload local audio file so there is zero delay on first trigger. */
export function preloadGenjutsuAudio() {
  if (typeof window === "undefined" || missingFiles.has("/sounds/genjutsu.mp3")) {
    return;
  }
  if (!audioCache.has("/sounds/genjutsu.mp3")) {
    const audio = new Audio("/sounds/genjutsu.mp3");
    audio.preload = "auto";
    audio.addEventListener("error", () => {
      missingFiles.add("/sounds/genjutsu.mp3");
    });
    audio.load();
    audioCache.set("/sounds/genjutsu.mp3", audio);
  }
}

/**
 * Tries playing a local sound file from /public/sounds/<name>.mp3.
 * Falls back cleanly to the synthesized Web Audio SFX if the file isn't present.
 */
function tryPlayLocalAudio(path: string, volume = 0.8): Promise<boolean> {
  if (typeof window === "undefined" || missingFiles.has(path)) {
    return Promise.resolve(false);
  }
  let audio = audioCache.get(path);
  if (!audio) {
    audio = new Audio(path);
    audio.preload = "auto";
    audio.addEventListener("error", () => {
      missingFiles.add(path);
    });
    audioCache.set(path, audio);
  }
  audio.volume = volume;
  audio.currentTime = 0;
  return audio
    .play()
    .then(() => true)
    .catch(() => false);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {
      // Ignore autoplay blocks
    });
  }
  return audioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function triggerSnap(
  ctx: AudioContext,
  startTime: number,
  freq: number,
  q: number,
  gainPeak: number,
  duration: number
) {
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, duration);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(freq, startTime);
  filter.frequency.exponentialRampToValueAtTime(freq * 0.45, startTime + duration);
  filter.Q.setValueAtTime(q, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(startTime);
  noise.stop(startTime + duration + 0.02);
}

/** Synthesized glass / hairline crack SFX across 3 escalating crack phases. */
export function playCrackSfx(phase: 1 | 2 | 3) {
  tryPlayLocalAudio(`/sounds/crack-${phase}.mp3`, 0.75).then((played) => {
    if (played) return;
    playSynthCrackSfx(phase);
  });
}

function playSynthCrackSfx(phase: 1 | 2 | 3) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (phase === 1) {
    // Small brittle hairline crack
    triggerSnap(ctx, now, 3600, 3.4, 0.22, 0.07);
    triggerSnap(ctx, now + 0.032, 5400, 4.0, 0.12, 0.05);
  } else if (phase === 2) {
    // Medium branching crack + light stress knock
    triggerSnap(ctx, now, 2700, 2.6, 0.26, 0.1);
    triggerSnap(ctx, now + 0.045, 4500, 3.4, 0.18, 0.08);
    triggerSnap(ctx, now + 0.09, 2000, 2.2, 0.16, 0.12);

    const thump = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thump.type = "triangle";
    thump.frequency.setValueAtTime(145, now);
    thump.frequency.exponentialRampToValueAtTime(55, now + 0.14);

    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    thump.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thump.start(now);
    thump.stop(now + 0.18);
  } else {
    // Phase 3: heavy spreading fracture web right before shattering
    triggerSnap(ctx, now, 2200, 1.9, 0.32, 0.14);
    triggerSnap(ctx, now + 0.038, 3900, 2.8, 0.26, 0.11);
    triggerSnap(ctx, now + 0.085, 1600, 1.7, 0.24, 0.16);
    triggerSnap(ctx, now + 0.14, 5100, 3.2, 0.2, 0.12);

    const thump = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thump.type = "triangle";
    thump.frequency.setValueAtTime(125, now);
    thump.frequency.exponentialRampToValueAtTime(38, now + 0.24);

    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.24, now + 0.012);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

    thump.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thump.start(now);
    thump.stop(now + 0.28);
  }
}

/**
 * Plays /sounds/genjutsu.mp3 if present, otherwise falls back to a
 * copyright-free Sharingan-style synthesized genjutsu illusion SFX.
 */
export function playGenjutsuSfx() {
  tryPlayLocalAudio("/sounds/genjutsu.mp3", 0.85).then((played) => {
    if (played) return;
    playSynthGenjutsuSfx();
  });
}

function playSynthGenjutsuSfx() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1. Sharp glass shatter + eye-flash transient
  triggerSnap(ctx, now, 3800, 1.4, 0.24, 0.2);
  triggerSnap(ctx, now + 0.025, 7200, 3.0, 0.16, 0.18);

  // 2. High piercing metallic "shiiing" harmonic
  const ring1 = ctx.createOscillator();
  const ring2 = ctx.createOscillator();
  const ringGain = ctx.createGain();
  const ringFilter = ctx.createBiquadFilter();

  ring1.type = "sine";
  ring2.type = "triangle";

  // Classic descending dissonant illusion glide
  ring1.frequency.setValueAtTime(1320, now);
  ring1.frequency.exponentialRampToValueAtTime(660, now + 0.18);
  ring1.frequency.exponentialRampToValueAtTime(880, now + 0.42);
  ring1.frequency.exponentialRampToValueAtTime(310, now + 1.25);

  ring2.frequency.setValueAtTime(1396, now); // minor-2nd tension
  ring2.frequency.exponentialRampToValueAtTime(698, now + 0.18);
  ring2.frequency.exponentialRampToValueAtTime(932, now + 0.42);
  ring2.frequency.exponentialRampToValueAtTime(329, now + 1.25);

  // Fast fluttering wobble like spinning tomoe / hypnotic distortion
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(22, now);
  lfo.frequency.exponentialRampToValueAtTime(7, now + 1.2);
  lfoGain.gain.setValueAtTime(32, now);
  lfoGain.gain.exponentialRampToValueAtTime(8, now + 1.2);
  lfo.connect(lfoGain);
  lfoGain.connect(ring1.frequency);
  lfoGain.connect(ring2.frequency);

  ringFilter.type = "bandpass";
  ringFilter.frequency.setValueAtTime(2200, now);
  ringFilter.frequency.exponentialRampToValueAtTime(720, now + 1.25);
  ringFilter.Q.setValueAtTime(3.2, now);

  ringGain.gain.setValueAtTime(0.0001, now);
  ringGain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
  ringGain.gain.exponentialRampToValueAtTime(0.11, now + 0.45);
  ringGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.38);

  ring1.connect(ringFilter);
  ring2.connect(ringFilter);
  ringFilter.connect(ringGain);
  ringGain.connect(ctx.destination);

  lfo.start(now);
  ring1.start(now);
  ring2.start(now);
  lfo.stop(now + 1.42);
  ring1.stop(now + 1.42);
  ring2.stop(now + 1.42);

  // 3. Deep reality-bend sub drop ("bwwooooom")
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(190, now);
  sub.frequency.exponentialRampToValueAtTime(42, now + 0.95);

  subGain.gain.setValueAtTime(0.0001, now);
  subGain.gain.exponentialRampToValueAtTime(0.32, now + 0.03);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

  sub.connect(subGain);
  subGain.connect(ctx.destination);
  sub.start(now);
  sub.stop(now + 1.25);
}
