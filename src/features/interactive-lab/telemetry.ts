import type { GradeCode, SubjectCode } from '@/types';
import { logCustomEvent } from '@/services/firebase';
import { getActivityCategory } from './gameTheme';
import type { InteractiveActivity, InteractiveFocusMode } from './types';
import type { ScopeMode } from './sessionBuilder';

export type InteractiveKind = 'match' | 'sort' | 'tf';

export function getInteractiveSubjectKey(grade: GradeCode, subject: SubjectCode): string {
  return `${grade}_${subject}`;
}

export function getInteractiveKind(activity: InteractiveActivity): InteractiveKind {
  return getActivityCategory(activity);
}

/**
 * 5 sự kiện phễu cốt lõi gửi lên Firebase Analytics (GA4) — chi phí Firestore = 0đ.
 * Mọi lỗi do adblock / trình duyệt chặn analytics đều được bỏ qua im lặng.
 */
export function trackInteractiveHubView(grade: GradeCode, subject: SubjectCode): void {
  try {
    logCustomEvent('interactive_hub_view', { grade, subject });
  } catch {
    // Bỏ qua an toàn khi Analytics bị chặn
  }
}

export function trackInteractiveStart(params: {
  activity: InteractiveActivity;
  scope: ScopeMode;
  focus: InteractiveFocusMode;
}): void {
  try {
    logCustomEvent('interactive_start', {
      grade: params.activity.grade,
      subject: params.activity.subject,
      activity_id: params.activity.id,
      kind: getInteractiveKind(params.activity),
      is_custom: Boolean(params.activity.isCustomSession),
      scope: params.scope,
      focus: params.focus,
    });
  } catch {
    // Bỏ qua an toàn
  }
}

export function trackInteractiveComplete(params: {
  activity: InteractiveActivity;
  accuracy: number;
  elapsedMs: number;
  bestStreak: number;
}): void {
  try {
    logCustomEvent('interactive_complete', {
      grade: params.activity.grade,
      subject: params.activity.subject,
      activity_id: params.activity.id,
      kind: getInteractiveKind(params.activity),
      is_custom: Boolean(params.activity.isCustomSession),
      accuracy: Math.round(params.accuracy),
      elapsed_ms: Math.round(params.elapsedMs),
      best_streak: params.bestStreak,
    });
  } catch {
    // Bỏ qua an toàn
  }
}

export function trackInteractiveReplay(activity: InteractiveActivity): void {
  try {
    logCustomEvent('interactive_replay', {
      grade: activity.grade,
      subject: activity.subject,
      activity_id: activity.id,
      kind: getInteractiveKind(activity),
      is_custom: Boolean(activity.isCustomSession),
    });
  } catch {
    // Bỏ qua an toàn
  }
}

export function trackInteractivePracticeBridge(params: {
  activity: InteractiveActivity;
  targetQuestionTypeId: string;
}): void {
  try {
    logCustomEvent('interactive_bridge_practice', {
      grade: params.activity.grade,
      subject: params.activity.subject,
      activity_id: params.activity.id,
      kind: getInteractiveKind(params.activity),
      target_qt_id: params.targetQuestionTypeId,
    });
  } catch {
    // Bỏ qua an toàn
  }
}
