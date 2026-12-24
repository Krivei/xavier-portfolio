let audioCtx: AudioContext | null = null;
const activeOscillators = new Set<OscillatorNode>();

export function initAudioContext(): AudioContext | null {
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

/** Immediately stops any currently scheduled/playing heartbeat oscillators. */
export function stopAllHeartbeatAudio() {
  activeOscillators.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // Already stopped
    }
  });
  activeOscillators.clear();
}

function triggerThump(
  ctx: AudioContext,
  startTime: number,
  startFreq: number,
  endFreq: number,
  peakGain: number,
  durationSec: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(startFreq, startTime);
  osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + durationSec);

  // Subtle triangle harmonic layer for chest-thump warmth
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = "triangle";
  sub.frequency.setValueAtTime(startFreq * 0.95, startTime);
  sub.frequency.exponentialRampToValueAtTime(
    endFreq * 0.9,
    startTime + durationSec
  );

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  subGain.gain.setValueAtTime(0.0001, startTime);
  subGain.gain.exponentialRampToValueAtTime(peakGain * 0.35, startTime + 0.015);
  subGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  sub.connect(subGain);
  subGain.connect(ctx.destination);

  activeOscillators.add(osc);
  activeOscillators.add(sub);

  osc.onended = () => activeOscillators.delete(osc);
  sub.onended = () => activeOscillators.delete(sub);

  osc.start(startTime);
  sub.start(startTime);
  osc.stop(startTime + durationSec + 0.02);
  sub.stop(startTime + durationSec + 0.02);
}

/**
 * Synthesizes a realistic "lub-dub" heartbeat pulse using Web Audio API.
 * Intensity scales from 1 (subtle) -> 2 (deeper/louder) -> 3 (peak).
 */
export function playHeartbeat(intensity: 1 | 2 | 3) {
  const ctx = initAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const lubGain = intensity === 1 ? 0.32 : intensity === 2 ? 0.52 : 0.78;
  const dubGain = lubGain * 0.68;

  const startFreq = intensity === 1 ? 66 : intensity === 2 ? 62 : 58;
  const endFreq = intensity === 1 ? 36 : intensity === 2 ? 33 : 30;

  // "Lub" (first thump)
  triggerThump(ctx, now, startFreq, endFreq, lubGain, 0.16);
  // "Dub" (second softer thump ~180ms later)
  triggerThump(ctx, now + 0.18, startFreq * 0.92, endFreq * 0.95, dubGain, 0.14);
}
