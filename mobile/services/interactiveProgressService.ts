import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc, increment, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import type { GradeCode, SubjectCode } from '../../src/types';
import type {
  InteractiveActivity,
  InteractiveProgressRecord,
} from '../../src/features/interactive-lab/types';

const STORAGE_KEY = 'ezonthi_mobile_interactive_lab_v1';
const hydratedCache = new Set<string>();

type ProgressMap = Record<string, InteractiveProgressRecord>;

function getSubjectKey(grade: GradeCode, subject: SubjectCode): string {
  return `${grade}_${subject}`;
}

function getKind(activity: InteractiveActivity): 'match' | 'sort' | 'tf' {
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

function mergeMaps(base: ProgressMap, incoming: ProgressMap): { map: ProgressMap; changed: boolean } {
  const next = { ...base };
  let changed = false;
  for (const [id, rec] of Object.entries(incoming)) {
    if (!rec || typeof rec !== 'object' || !rec.completed) continue;
    const prev = next[id];
    if (!prev) {
      next[id] = rec;
      changed = true;
      continue;
    }
    const merged: InteractiveProgressRecord = {
      completed: true,
      bestAccuracy: Math.max(prev.bestAccuracy, rec.bestAccuracy),
      bestTimeMs:
        prev.bestTimeMs !== undefined && rec.bestTimeMs !== undefined
          ? Math.min(prev.bestTimeMs, rec.bestTimeMs)
          : prev.bestTimeMs ?? rec.bestTimeMs,
      bestStreak:
        prev.bestStreak !== undefined && rec.bestStreak !== undefined
          ? Math.max(prev.bestStreak, rec.bestStreak)
          : prev.bestStreak ?? rec.bestStreak,
      attempts: Math.max(prev.attempts, rec.attempts),
      completedAt: prev.completedAt >= rec.completedAt ? prev.completedAt : rec.completedAt,
    };
    if (
      merged.bestAccuracy !== prev.bestAccuracy ||
      merged.bestTimeMs !== prev.bestTimeMs ||
      merged.bestStreak !== prev.bestStreak ||
      merged.attempts !== prev.attempts ||
      merged.completedAt !== prev.completedAt
    ) {
      next[id] = merged;
      changed = true;
    }
  }
  return { map: next, changed };
}

async function readLocal(): Promise<ProgressMap> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ProgressMap) : {};
  } catch {
    return {};
  }
}

async function writeLocal(map: ProgressMap): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Bỏ qua an toàn khi thiếu bộ nhớ cục bộ
  }
}

export async function recordLocalCompletion(
  activityId: string,
  accuracy: number,
  stats?: { elapsedMs?: number; bestStreak?: number }
): Promise<InteractiveProgressRecord> {
  const map = await readLocal();
  const safeAccuracy = Math.max(0, Math.min(100, Math.round(accuracy)));
  const prev = map[activityId];
  const nextTime =
    safeAccuracy >= 80 && typeof stats?.elapsedMs === 'number' && stats.elapsedMs > 0
      ? Math.round(stats.elapsedMs)
      : undefined;

  const updated: InteractiveProgressRecord = {
    completed: true,
    bestAccuracy: prev ? Math.max(prev.bestAccuracy, safeAccuracy) : safeAccuracy,
    bestTimeMs:
      nextTime !== undefined
        ? prev?.bestTimeMs !== undefined
          ? Math.min(prev.bestTimeMs, nextTime)
          : nextTime
        : prev?.bestTimeMs,
    bestStreak:
      typeof stats?.bestStreak === 'number'
        ? Math.max(prev?.bestStreak ?? 0, stats.bestStreak)
        : prev?.bestStreak,
    attempts: (prev?.attempts ?? 0) + 1,
    completedAt: new Date().toISOString(),
  };

  map[activityId] = updated;
  await writeLocal(map);
  return updated;
}

/**
 * Kéo tiến độ Chơi mà học của 1 môn từ Firestore — tối đa 1 Read / (userId, môn) / phiên app.
 */
export async function hydrateInteractiveProgressMobile(
  userId: string | undefined,
  grade: GradeCode,
  subject: SubjectCode
): Promise<ProgressMap | null> {
  if (!userId) return null;
  const subjectKey = getSubjectKey(grade, subject);
  const cacheKey = `${userId}:${subjectKey}`;
  if (hydratedCache.has(cacheKey)) return null;

  try {
    const snap = await getDoc(doc(db, 'users', userId, 'interactiveProgress', subjectKey));
    hydratedCache.add(cacheKey);
    if (!snap.exists()) return null;
    const data = snap.data() as { activities?: ProgressMap };
    if (!data?.activities || typeof data.activities !== 'object') return null;

    const local = await readLocal();
    const { map, changed } = mergeMaps(local, data.activities);
    if (changed) await writeLocal(map);
    return map;
  } catch (err) {
    console.warn(`[InteractiveSync] Chưa đọc được ${subjectKey}:`, err);
    return null;
  }
}

/**
 * Ghi ĐÚNG 1 Write duy nhất khi hoàn thành màn chơi (không ghi mỗi cú chạm thẻ).
 */
export async function syncInteractiveCompletionMobile(params: {
  userId: string | undefined;
  activity: InteractiveActivity;
  accuracy: number;
  elapsedMs: number;
  earnedXp: number;
  record?: InteractiveProgressRecord | null;
}): Promise<void> {
  const { userId, activity, accuracy, elapsedMs, earnedXp, record } = params;
  if (!userId) return;

  const subjectKey = getSubjectKey(activity.grade, activity.subject);
  const nowIso = new Date().toISOString();
  const safeAccuracy = Math.max(0, Math.min(100, Math.round(accuracy)));
  const safeElapsedMs = Math.max(0, Math.min(86_400_000, Math.round(elapsedMs)));
  const safeXp = Math.max(0, Math.round(earnedXp));

  const payload: Record<string, unknown> = {
    grade: activity.grade,
    subject: activity.subject,
    totalAttempts: increment(1),
    totalXpEarned: increment(safeXp),
    lastActivityId: activity.id.slice(0, 160),
    lastActivityTitle: activity.title.slice(0, 160),
    lastKind: getKind(activity),
    lastAccuracy: safeAccuracy,
    lastElapsedMs: safeElapsedMs,
    lastPlayedAt: nowIso,
    updatedAt: nowIso,
  };

  if (activity.isCustomSession) {
    payload.customSessions = increment(1);
  } else if (record) {
    const clean: InteractiveProgressRecord = {
      completed: true,
      bestAccuracy: Math.max(0, Math.min(100, Math.round(record.bestAccuracy))),
      attempts: Math.max(1, Math.round(record.attempts)),
      completedAt: record.completedAt.slice(0, 64),
      ...(typeof record.bestTimeMs === 'number' && Number.isFinite(record.bestTimeMs)
        ? { bestTimeMs: Math.min(86_400_000, Math.max(0, Math.round(record.bestTimeMs))) }
        : {}),
      ...(typeof record.bestStreak === 'number' && Number.isFinite(record.bestStreak)
        ? { bestStreak: Math.max(0, Math.round(record.bestStreak)) }
        : {}),
    };
    payload.activities = { [activity.id]: clean };
  }

  try {
    await setDoc(doc(db, 'users', userId, 'interactiveProgress', subjectKey), payload, {
      merge: true,
    });
  } catch (err) {
    console.warn(`[InteractiveSync] Chưa ghi được ${subjectKey}:`, err);
  }
}
