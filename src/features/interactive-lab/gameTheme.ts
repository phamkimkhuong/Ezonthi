import type { InteractiveActivity } from './types';

export interface ActivityVisualStyle {
  kindLabel: string;
  cardBg: string;
  cardBorder: string;
  badgeClass: string;
  iconWrap: string;
  playBtn: string;
  bucketAccent: string[];
}

export function getActivityCategory(
  activity: InteractiveActivity
): 'match' | 'sort' | 'tf' {
  if (activity.kind === 'match_pairs') return 'match';
  if (
    activity.buckets.length === 2 &&
    activity.buckets[0].id === 'true' &&
    activity.buckets[1].id === 'false'
  ) {
    return 'tf';
  }
  return 'sort';
}

export function getActivityVisualStyle(activity: InteractiveActivity): ActivityVisualStyle {
  const category = getActivityCategory(activity);

  if (category === 'match') {
    return {
      kindLabel: 'Ghép cặp',
      cardBg: 'bg-info/[0.06]',
      cardBorder: 'border-info/25 hover:border-info/60',
      badgeClass: 'bg-info/15 text-info border border-info/30',
      iconWrap: 'bg-info text-info-foreground border-b-4 border-info/70',
      playBtn:
        'bg-info hover:bg-info/90 text-info-foreground border-b-4 border-foreground/20 active:translate-y-0.5 active:border-b-0',
      bucketAccent: [
        'border-info/35 bg-info/[0.07] hover:border-info',
      ],
    };
  }

  if (category === 'tf') {
    return {
      kindLabel: 'Quét bẫy Đ/S',
      cardBg: 'bg-warning/[0.07]',
      cardBorder: 'border-warning/30 hover:border-warning/70',
      badgeClass: 'bg-warning/15 text-warning border border-warning/30',
      iconWrap: 'bg-warning text-warning-foreground border-b-4 border-warning/70',
      playBtn:
        'bg-warning hover:bg-warning/90 text-warning-foreground border-b-4 border-foreground/20 active:translate-y-0.5 active:border-b-0',
      bucketAccent: [
        'border-success/40 bg-success/[0.07] hover:border-success hover:bg-success/[0.12]',
        'border-destructive/40 bg-destructive/[0.07] hover:border-destructive hover:bg-destructive/[0.12]',
      ],
    };
  }

  return {
    kindLabel: 'Phân loại',
    cardBg: 'bg-success/[0.06]',
    cardBorder: 'border-success/25 hover:border-success/60',
    badgeClass: 'bg-success/15 text-success border border-success/30',
    iconWrap: 'bg-success text-success-foreground border-b-4 border-success/70',
    playBtn:
      'bg-success hover:bg-success/90 text-success-foreground border-b-4 border-foreground/20 active:translate-y-0.5 active:border-b-0',
    bucketAccent: [
      'border-primary/35 bg-primary/[0.07] hover:border-primary hover:bg-primary/[0.12]',
      'border-success/35 bg-success/[0.07] hover:border-success hover:bg-success/[0.12]',
      'border-warning/40 bg-warning/[0.08] hover:border-warning hover:bg-warning/[0.14]',
    ],
  };
}

export function triggerCelebrationConfetti(): void {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  import('canvas-confetti')
    .then(({ default: confetti }) => {
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.62 },
        colors: ['#0b5cc4', '#047857', '#d97706', '#0284c7'],
      });
    })
    .catch(() => {
      // Bỏ qua an toàn nếu confetti không nạp được
    });
}
