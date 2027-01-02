import type { InteractiveProgressRecord } from './types';

const STORAGE_KEY = 'ezonthi_interactive_lab_v1';

type ProgressMap = Record<string, InteractiveProgressRecord>;

function readProgressMap(): ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ProgressMap) : {};
  } catch {
    return {};
  }
}

function writeProgressMap(map: ProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Bỏ qua an toàn khi trình duyệt chặn localStorage (ẩn danh/đầy bộ nhớ)
  }
}

export function getStarsFromAccuracy(accuracy: number): 0 | 1 | 2 | 3 {
  if (accuracy >= 95) return 3;
  if (accuracy >= 80) return 2;
  if (accuracy >= 50) return 1;
  return 0;
}

export function getXpFromAccuracy(accuracy: number): number {
  if (accuracy >= 95) return 60;
  if (accuracy >= 80) return 45;
  return 30;
}

export function getInteractiveProgress(activityId: string): InteractiveProgressRecord | null {
  const map = readProgressMap();
  return map[activityId] ?? null;
}

export function getAllInteractiveProgress(): ProgressMap {
  return readProgressMap();
}

export function formatElapsedTime(ms: number): string {
  const safe = Math.max(0, ms);
  const totalSec = Math.floor(safe / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins > 0) {
    return `${mins}:${String(secs).padStart(2, '0')}`;
  }
  return `${(safe / 1000).toFixed(1)}s`;
}

export function recordInteractiveCompletion(
  activityId: string,
  accuracy: number,
  stats?: { elapsedMs?: number; bestStreak?: number }
): InteractiveProgressRecord {
  const map = readProgressMap();
  const safeAccuracy = Math.max(0, Math.min(100, Math.round(accuracy)));
  const existing = map[activityId];
  const nextTime =
    safeAccuracy >= 80 && typeof stats?.elapsedMs === 'number' && stats.elapsedMs > 0
      ? Math.round(stats.elapsedMs)
      : undefined;
  const bestTimeMs =
    nextTime !== undefined
      ? existing?.bestTimeMs !== undefined
        ? Math.min(existing.bestTimeMs, nextTime)
        : nextTime
      : existing?.bestTimeMs;
  const bestStreak =
    typeof stats?.bestStreak === 'number'
      ? Math.max(existing?.bestStreak ?? 0, stats.bestStreak)
      : existing?.bestStreak;

  const updated: InteractiveProgressRecord = {
    completed: true,
    bestAccuracy: existing ? Math.max(existing.bestAccuracy, safeAccuracy) : safeAccuracy,
    bestTimeMs,
    bestStreak,
    attempts: (existing?.attempts ?? 0) + 1,
    completedAt: new Date().toISOString(),
  };
  map[activityId] = updated;
  writeProgressMap(map);
  return updated;
}

export function mergeInteractiveProgressRecords(
  incoming: Record<string, InteractiveProgressRecord>
): Record<string, InteractiveProgressRecord> {
  const map = readProgressMap();
  let changed = false;
  for (const [id, rec] of Object.entries(incoming)) {
    if (!rec || typeof rec !== 'object' || !rec.completed) continue;
    const existing = map[id];
    if (!existing) {
      map[id] = rec;
      changed = true;
      continue;
    }
    const merged: InteractiveProgressRecord = {
      completed: true,
      bestAccuracy: Math.max(existing.bestAccuracy, rec.bestAccuracy),
      bestTimeMs:
        existing.bestTimeMs !== undefined && rec.bestTimeMs !== undefined
          ? Math.min(existing.bestTimeMs, rec.bestTimeMs)
          : existing.bestTimeMs ?? rec.bestTimeMs,
      bestStreak:
        existing.bestStreak !== undefined && rec.bestStreak !== undefined
          ? Math.max(existing.bestStreak, rec.bestStreak)
          : existing.bestStreak ?? rec.bestStreak,
      attempts: Math.max(existing.attempts, rec.attempts),
      completedAt:
        existing.completedAt >= rec.completedAt ? existing.completedAt : rec.completedAt,
    };
    if (
      merged.bestAccuracy !== existing.bestAccuracy ||
      merged.bestTimeMs !== existing.bestTimeMs ||
      merged.bestStreak !== existing.bestStreak ||
      merged.attempts !== existing.attempts ||
      merged.completedAt !== existing.completedAt
    ) {
      map[id] = merged;
      changed = true;
    }
  }
  if (changed) writeProgressMap(map);
  return map;
}

/** Fisher–Yates shuffle ổn định, không thay đổi mảng gốc */
export function shuffleItems<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}
