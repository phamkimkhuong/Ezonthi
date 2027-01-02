import React, { useMemo, useState } from 'react';
import { Flame, Gamepad2, Star, Timer, Trophy, Zap } from 'lucide-react';
import { cn } from '../../../utils/cn';
import type { StudentInteractiveSubjectData } from '../../../services/teacherService';

interface StudentInteractiveTabProps {
  interactiveData: StudentInteractiveSubjectData[];
  isLoading?: boolean;
}

const KIND_LABELS: Record<string, string> = {
  match: 'Ghép cặp',
  sort: 'Phân loại',
  tf: 'Đúng / Sai',
};

function formatMs(ms?: number): string {
  if (ms === undefined || ms <= 0) return '—';
  const totalSec = Math.floor(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins > 0) return `${mins}:${String(secs).padStart(2, '0')}`;
  return `${(ms / 1000).toFixed(1)}s`;
}

function formatDateTime(iso?: string): string {
  if (!iso) return 'Chưa chơi';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    });
  } catch {
    return '—';
  }
}

export const StudentInteractiveTab: React.FC<StudentInteractiveTabProps> = ({
  interactiveData,
  isLoading = false,
}) => {
  const firstActive = useMemo(
    () =>
      interactiveData.find((s) => s.totalAttempts > 0 || s.completedCount > 0)?.subjectKey ??
      interactiveData[0]?.subjectKey ??
      '',
    [interactiveData]
  );
  const [selectedSubjectKey, setSelectedSubjectKey] = useState<string>('');

  const effectiveKey =
    selectedSubjectKey && interactiveData.some((s) => s.subjectKey === selectedSubjectKey)
      ? selectedSubjectKey
      : firstActive;

  const activeSubject = useMemo(
    () => interactiveData.find((s) => s.subjectKey === effectiveKey) ?? null,
    [interactiveData, effectiveKey]
  );

  const totals = useMemo(() => {
    let totalAttempts = 0;
    let customSessions = 0;
    let totalXpEarned = 0;
    let completedCount = 0;
    let totalActivities = 0;
    let latestPlayedAt = '';

    for (const s of interactiveData) {
      totalAttempts += s.totalAttempts;
      customSessions += s.customSessions;
      totalXpEarned += s.totalXpEarned;
      completedCount += s.completedCount;
      totalActivities += s.totalActivities;
      if (s.lastPlayedAt && s.lastPlayedAt > latestPlayedAt) {
        latestPlayedAt = s.lastPlayedAt;
      }
    }

    return {
      totalAttempts,
      customSessions,
      totalXpEarned,
      completedCount,
      totalActivities,
      latestPlayedAt,
    };
  }, [interactiveData]);

  if (isLoading) {
    return (
      <div className="py-8 flex flex-col items-center justify-center gap-2 text-muted-foreground">
        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-semibold">Đang tải dữ liệu Chơi mà học...</span>
      </div>
    );
  }

  if (totals.totalAttempts === 0 && totals.completedCount === 0) {
    return (
      <div className="py-8 px-4 text-center space-y-1.5 rounded-xl border border-dashed border-border bg-muted/20">
        <Gamepad2 size={22} className="mx-auto text-muted-foreground/70" />
        <p className="text-xs font-semibold text-foreground">
          Học sinh này chưa hoàn thành màn Chơi mà học nào.
        </p>
        <p className="text-[11px] text-muted-foreground">
          Dữ liệu chỉ được ghi 1 lần khi học sinh chơi xong màn để tiết kiệm chi phí Firestore.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      {/* Thống kê tổng hợp toàn bộ 6 môn Lớp 10 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 tabular-nums">
        <div className="rounded-xl border border-border/50 bg-card px-3 py-2">
          <p className="text-[10px] font-semibold text-muted-foreground">Tổng lượt chơi</p>
          <p className="text-sm font-bold text-foreground mt-0.5">
            {totals.totalAttempts}{' '}
            {totals.customSessions > 0 && (
              <span className="text-[10px] font-medium text-muted-foreground">
                ({totals.customSessions} tự chọn)
              </span>
            )}
          </p>
        </div>
        <div className="rounded-xl border border-border/50 bg-card px-3 py-2">
          <p className="text-[10px] font-semibold text-muted-foreground">Màn cố định</p>
          <p className="text-sm font-bold text-success mt-0.5">
            {totals.completedCount}/{totals.totalActivities}
          </p>
        </div>
        <div className="rounded-xl border border-border/50 bg-card px-3 py-2">
          <p className="text-[10px] font-semibold text-muted-foreground">Tổng XP</p>
          <p className="text-sm font-bold text-primary mt-0.5 inline-flex items-center gap-1">
            <Zap size={12} /> {totals.totalXpEarned}
          </p>
        </div>
        <div className="rounded-xl border border-border/50 bg-card px-3 py-2">
          <p className="text-[10px] font-semibold text-muted-foreground">Chơi gần nhất</p>
          <p className="text-xs font-bold text-foreground mt-0.5">
            {formatDateTime(totals.latestPlayedAt)}
          </p>
        </div>
      </div>

      {/* Chọn môn */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {interactiveData.map((sub) => {
          const isSelected = sub.subjectKey === effectiveKey;
          const pct =
            sub.totalActivities > 0
              ? Math.round((sub.completedCount / sub.totalActivities) * 100)
              : 0;
          const hasActivity = sub.totalAttempts > 0 || sub.completedCount > 0;

          return (
            <button
              key={sub.subjectKey}
              type="button"
              onClick={() => setSelectedSubjectKey(sub.subjectKey)}
              className={cn(
                'flex flex-col items-start p-2.5 rounded-xl border text-left transition-all cursor-pointer select-none',
                isSelected
                  ? 'border-primary bg-primary/10 shadow-xs'
                  : 'border-border/50 bg-card hover:border-border'
              )}
            >
              <div className="flex items-center gap-1.5 w-full mb-1">
                <span className="text-xs shrink-0">{sub.icon}</span>
                <span className="text-[10px] font-bold truncate text-foreground flex-1">
                  {sub.label}
                </span>
              </div>
              <div className="w-full flex items-center justify-between text-[10px] tabular-nums">
                <span className="font-semibold text-muted-foreground">
                  {sub.completedCount}/{sub.totalActivities} màn
                </span>
                <span className={cn('font-bold', hasActivity ? 'text-success' : 'text-muted-foreground')}>
                  {sub.totalAttempts} lượt
                </span>
              </div>
              <div className="w-full bg-muted h-1 rounded-full overflow-hidden mt-1.5">
                <div
                  className="bg-success h-full transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Chi tiết môn đang chọn */}
      {activeSubject && (
        <div className="space-y-2.5 p-3.5 rounded-xl border border-border/50 bg-muted/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
              <span>{activeSubject.icon}</span>
              <span>{activeSubject.label}</span>
              {activeSubject.lastKind && (
                <span className="rounded-md bg-primary/10 text-primary px-2 py-0.5 text-[10px] font-semibold">
                  Gần nhất: {KIND_LABELS[activeSubject.lastKind] ?? activeSubject.lastKind}
                </span>
              )}
            </h5>
            <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
              {activeSubject.totalAttempts} lượt · {activeSubject.customSessions} phiên tự chọn ·{' '}
              {formatDateTime(activeSubject.lastPlayedAt)}
            </span>
          </div>

          {activeSubject.lastActivityTitle && (
            <p className="text-[11px] text-muted-foreground rounded-lg border border-border/40 bg-card px-3 py-2">
              Hoạt động gần nhất:{' '}
              <strong className="text-foreground">{activeSubject.lastActivityTitle}</strong>
              {activeSubject.lastAccuracy !== undefined && (
                <> · Đúng <strong className="text-success">{activeSubject.lastAccuracy}%</strong></>
              )}
              {activeSubject.lastElapsedMs !== undefined && (
                <> · {formatMs(activeSubject.lastElapsedMs)}</>
              )}
            </p>
          )}

          {activeSubject.completedActivities.length === 0 ? (
            <p className="text-[11px] text-muted-foreground py-3 text-center">
              {activeSubject.customSessions > 0
                ? 'Học sinh mới chơi phiên lọc tự chọn ở môn này, chưa hoàn thành màn cố định nào.'
                : 'Chưa có lượt chơi nào ở môn này.'}
            </p>
          ) : (
            <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
              {activeSubject.completedActivities.map((item) => {
                const stars = item.bestAccuracy >= 95 ? 3 : item.bestAccuracy >= 80 ? 2 : item.bestAccuracy >= 50 ? 1 : 0;
                return (
                  <div
                    key={item.activityId}
                    className="flex flex-wrap items-center justify-between gap-2 p-2.5 border border-border/40 bg-card rounded-lg text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground truncate">{item.title}</p>
                      <p className="text-[10px] text-muted-foreground tabular-nums">
                        {item.attempts} lần chơi · {formatDateTime(item.completedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0 tabular-nums text-[11px]">
                      <span className="inline-flex items-center gap-0.5">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            size={11}
                            className={
                              s <= stars ? 'text-warning fill-warning' : 'text-muted-foreground/25'
                            }
                          />
                        ))}
                      </span>
                      <span className="font-bold text-success min-w-[36px] text-right">
                        {item.bestAccuracy}%
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-muted-foreground min-w-[46px]">
                        <Timer size={11} />
                        {formatMs(item.bestTimeMs)}
                      </span>
                      {item.bestStreak !== undefined && item.bestStreak >= 2 && (
                        <span className="inline-flex items-center gap-0.5 text-warning font-semibold">
                          <Flame size={11} />×{item.bestStreak}
                        </span>
                      )}
                      {item.bestAccuracy === 100 && (
                        <Trophy size={12} className="text-warning" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
