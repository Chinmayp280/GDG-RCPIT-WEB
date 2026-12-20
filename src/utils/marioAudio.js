/**
 * Lightweight 8-bit Web Audio API synthesizer for subtle Mario-inspired SFX.
 * Only plays on explicit user interactions and safely no-ops if muted or unsupported.
 */

let sharedAudioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  frequency,
  startOffset,
  duration,
  type = 'square',
  volume = 0.055,
  endFrequency
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const marioSfx = {
  coin(enabled) {
    if (!enabled) return;
    playTone(987.77, 0, 0.075, 'square', 0.05);
    playTone(1318.51, 0.075, 0.22, 'square', 0.05);
  },

  warpPipe(enabled) {
    if (!enabled) return;
    playTone(520, 0, 0.12, 'triangle', 0.07, 170);
    playTone(440, 0.13, 0.14, 'triangle', 0.06, 130);
    playTone(659.25, 0.28, 0.11, 'square', 0.04);
    playTone(783.99, 0.39, 0.16, 'square', 0.045);
  },

  backOut(enabled) {
    if (!enabled) return;
    playTone(587.33, 0, 0.08, 'square', 0.045);
    playTone(392.0, 0.08, 0.14, 'square', 0.045);
  },

  powerUp(enabled) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(freq, idx * 0.06, 0.09, 'square', 0.045);
    });
  },
};
