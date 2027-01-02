import { doc, getDoc, increment, setDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';
import type { GradeCode, SubjectCode } from '@/types';
import { logger } from '@/utils/logger';
import { mergeInteractiveProgressRecords } from './progress';
import { getInteractiveKind, getInteractiveSubjectKey } from './telemetry';
import type { InteractiveActivity, InteractiveProgressRecord } from './types';

/**
 * Bộ nhớ đệm phiên trình duyệt: mỗi cặp (userId, subjectKey) chỉ đọc Firestore TỐI ĐA 1 lần.
 */
const hydratedSubjectsCache = new Set<string>();

function buildCleanRecord(record: InteractiveProgressRecord): InteractiveProgressRecord {
  const clean: InteractiveProgressRecord = {
    completed: true,
    bestAccuracy: Math.max(0, Math.min(100, Math.round(record.bestAccuracy))),
    attempts: Math.max(1, Math.round(record.attempts)),
    completedAt: record.completedAt.slice(0, 64),
  };
  if (typeof record.bestTimeMs === 'number' && Number.isFinite(record.bestTimeMs) && record.bestTimeMs >= 0) {
    clean.bestTimeMs = Math.min(86400000, Math.round(record.bestTimeMs));
  }
  if (typeof record.bestStreak === 'number' && Number.isFinite(record.bestStreak) && record.bestStreak >= 0) {
    clean.bestStreak = Math.max(0, Math.round(record.bestStreak));
  }
  return clean;
}

/**
 * Kéo tiến độ Chơi mà học của 1 môn từ Firestore và gộp vào localStorage.
 * Tốn tối đa 1 Read / môn / phiên; bỏ qua khi chưa đăng nhập.
 */
export async function hydrateInteractiveProgress(
  userId: string | undefined,
  grade: GradeCode,
  subject: SubjectCode
): Promise<Record<string, InteractiveProgressRecord> | null> {
  if (!userId) return null;
  const subjectKey = getInteractiveSubjectKey(grade, subject);
  const cacheKey = `${userId}:${subjectKey}`;
  if (hydratedSubjectsCache.has(cacheKey)) return null;

  try {
    const ref = doc(db, 'users', userId, 'interactiveProgress', subjectKey);
    const snap = await getDoc(ref);
    logger.dbRead(`Đồng bộ Chơi mà học (${subjectKey})`, 1);
    hydratedSubjectsCache.add(cacheKey);
    if (!snap.exists()) return null;

    const data = snap.data() as {
      activities?: Record<string, InteractiveProgressRecord>;
    };
    if (!data?.activities || typeof data.activities !== 'object') return null;
    return mergeInteractiveProgressRecords(data.activities);
  } catch (err) {
    logger.error(`Đọc interactiveProgress/${subjectKey}`, err);
    return null;
  }
}

export interface SyncCompletionInput {
  userId: string | undefined;
  activity: InteractiveActivity;
  accuracy: number;
  elapsedMs: number;
  earnedXp: number;
  record?: InteractiveProgressRecord | null;
}

/**
 * Ghi ĐÚNG 1 Write duy nhất khi học sinh HOÀN THÀNH 1 màn chơi.
 * Tuyệt đối không ghi khi mở tab, bắt đầu, click thẻ, trả lời sai hoặc chơi dở.
 */
export async function syncInteractiveCompletion({
  userId,
  activity,
  accuracy,
  elapsedMs,
  earnedXp,
  record,
}: SyncCompletionInput): Promise<void> {
  if (!userId) return;
  const subjectKey = getInteractiveSubjectKey(activity.grade, activity.subject);
  const nowIso = new Date().toISOString();
  const safeAccuracy = Math.max(0, Math.min(100, Math.round(accuracy)));
  const safeElapsedMs = Math.max(0, Math.min(86400000, Math.round(elapsedMs)));
  const safeXp = Math.max(0, Math.round(earnedXp));

  const payload: Record<string, unknown> = {
    grade: activity.grade,
    subject: activity.subject,
    totalAttempts: increment(1),
    totalXpEarned: increment(safeXp),
    lastActivityId: activity.id.slice(0, 160),
    lastActivityTitle: activity.title.slice(0, 160),
    lastKind: getInteractiveKind(activity),
    lastAccuracy: safeAccuracy,
    lastElapsedMs: safeElapsedMs,
    lastPlayedAt: nowIso,
    updatedAt: nowIso,
  };

  if (activity.isCustomSession) {
    payload.customSessions = increment(1);
  } else if (record) {
    payload.activities = {
      [activity.id]: buildCleanRecord(record),
    };
  }

  try {
    const ref = doc(db, 'users', userId, 'interactiveProgress', subjectKey);
    await setDoc(ref, payload, { merge: true });
    logger.dbWrite(`Lưu hoàn thành Chơi mà học (${subjectKey})`, 1);
  } catch (err) {
    logger.error(`Ghi interactiveProgress/${subjectKey}`, err);
  }
}
