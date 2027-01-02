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

type SoundEffect = 'click' | 'correct' | 'wrong' | 'complete' | 'pop';

const COMBO_MULTIPLIERS = [1, 1.06, 1.12, 1.26, 1.33, 1.5, 1.68, 1.78];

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
 * Hỗ trợ nâng cao độ theo chuỗi Combo để tạo cảm giác "vào nhịp" như game thật.
 * Tự động bỏ qua nếu người dùng tắt tiếng hoặc trình duyệt không hỗ trợ.
 */
export function playSound(effect: SoundEffect, combo = 1): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const pitch = COMBO_MULTIPLIERS[Math.min(Math.max(0, combo - 1), COMBO_MULTIPLIERS.length - 1)];
  try {
    switch (effect) {
      case 'click':
        playTone(ctx, 520, 0, 0.05, 0.04, 'triangle');
        break;
      case 'pop':
        playTone(ctx, 640 * pitch, 0, 0.06, 0.05, 'sine');
        break;
      case 'correct':
        playTone(ctx, 523.25 * pitch, 0, 0.09, 0.075, 'sine');
        playTone(ctx, 783.99 * pitch, 0.06, 0.14, 0.09, 'sine');
        if (combo >= 3) {
          playTone(ctx, 1046.5 * pitch, 0.11, 0.16, 0.07, 'triangle');
        }
        break;
      case 'wrong':
        playTone(ctx, 220, 0, 0.14, 0.07, 'triangle');
        playTone(ctx, 175, 0.08, 0.19, 0.06, 'triangle');
        break;
      case 'complete':
        playTone(ctx, 523.25, 0, 0.12, 0.08, 'sine');
        playTone(ctx, 659.25, 0.09, 0.12, 0.08, 'sine');
        playTone(ctx, 783.99, 0.18, 0.14, 0.09, 'sine');
        playTone(ctx, 1046.5, 0.28, 0.3, 0.11, 'sine');
        break;
    }
  } catch {
    // Im lặng khi Web Audio bị chặn
  }
}
