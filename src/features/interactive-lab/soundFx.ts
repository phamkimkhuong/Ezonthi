const SOUND_PREF_KEY = 'ezonthi_interactive_sound_v1';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const val = window.localStorage.getItem(SOUND_PREF_KEY);
    return val !== '0';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, enabled ? '1' : '0');
  } catch {
    // Bỏ qua an toàn khi trình duyệt chặn localStorage
  }
}

type SoundEffect = 'click' | 'correct' | 'wrong' | 'complete';

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine'
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + startOffset + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.02);
}

/**
 * Âm thanh phản hồi tinh tế bằng Web Audio API (0 KB tệp ngoài).
 * Tự động bỏ qua nếu người dùng tắt tiếng hoặc trình duyệt không hỗ trợ.
 */
export function playSound(effect: SoundEffect): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    switch (effect) {
      case 'click':
        playTone(ctx, 520, 0, 0.055, 0.04, 'triangle');
        break;
      case 'correct':
        playTone(ctx, 587.33, 0, 0.1, 0.08, 'sine'); // D5
        playTone(ctx, 880, 0.07, 0.16, 0.09, 'sine'); // A5
        break;
      case 'wrong':
        playTone(ctx, 220, 0, 0.14, 0.07, 'triangle');
        playTone(ctx, 185, 0.08, 0.18, 0.06, 'triangle');
        break;
      case 'complete':
        playTone(ctx, 523.25, 0, 0.12, 0.08, 'sine'); // C5
        playTone(ctx, 659.25, 0.09, 0.12, 0.08, 'sine'); // E5
        playTone(ctx, 783.99, 0.18, 0.14, 0.09, 'sine'); // G5
        playTone(ctx, 1046.5, 0.28, 0.28, 0.1, 'sine'); // C6
        break;
    }
  } catch {
    // Im lặng khi Web Audio bị chặn
  }
}
