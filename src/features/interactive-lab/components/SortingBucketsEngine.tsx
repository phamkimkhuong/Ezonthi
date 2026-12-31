import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  GripHorizontal,
  Layers,
  Lightbulb,
  RotateCcw,
  Star,
} from 'lucide-react';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import {
  INTERACTIVE_TIER_META,
  type SortingBucketDef,
  type SortingBucketItem,
  type SortingBucketsActivity,
} from '../types';
import {
  getStarsFromAccuracy,
  getXpFromAccuracy,
  recordInteractiveCompletion,
  shuffleItems,
} from '../progress';
import { getActivityVisualStyle, triggerCelebrationConfetti } from '../gameTheme';
import { playSound } from '../soundFx';

interface SortingBucketsEngineProps {
  activity: SortingBucketsActivity;
  onComplete?: (accuracy: number) => void;
  onNextActivity?: () => void;
  nextActivityLabel?: string;
  onPracticeBridge?: () => void;
  practiceBridgeLabel?: string;
}

interface FeedbackState {
  tone: 'success' | 'error';
  title: string;
  detail: string;
}

const DraggableActiveCard: React.FC<{
  item: SortingBucketItem;
  shakeKey: number;
  isError: boolean;
}> = ({ item, shakeKey, isError }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `active:${item.id}`,
    data: { item },
  });
  const tierMeta = INTERACTIVE_TIER_META[item.tier];

  return (
    <motion.div
      ref={setNodeRef}
      key={isError ? `${item.id}-err-${shakeKey}` : item.id}
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={
        isError
          ? { opacity: 1, y: 0, scale: 1, x: [0, -8, 8, -5, 5, 0] }
          : { opacity: 1, y: 0, scale: 1, x: 0 }
      }
      exit={{ opacity: 0, y: -16, scale: 0.94 }}
      transition={{ duration: isError ? 0.34 : 0.24 }}
      {...attributes}
      {...listeners}
      className={cn(
        'rounded-2xl border-2 border-b-4 bg-card p-6 sm:p-7 text-center space-y-3 shadow-sm cursor-grab active:cursor-grabbing touch-manipulation select-none transition-colors',
        isError ? 'border-destructive' : 'border-primary/45',
        isDragging && 'opacity-35'
      )}
    >
      <div className="flex items-center justify-center gap-2">
        <GripHorizontal size={16} className="text-muted-foreground/60" aria-hidden="true" />
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
            tierMeta.badgeClass
          )}
        >
          {tierMeta.label}
        </span>
      </div>
      <div className="text-base sm:text-lg font-bold text-foreground leading-relaxed max-w-2xl mx-auto">
        <LatexRenderer text={item.content} />
      </div>
      <p className="text-xs font-medium text-muted-foreground">
        Kéo thẻ xuống giỏ bên dưới hoặc bấm chọn trực tiếp (phím 1–3)
      </p>
    </motion.div>
  );
};

const DroppableBucket: React.FC<{
  bucket: SortingBucketDef;
  index: number;
  accentClass: string;
  isErrorTarget: boolean;
  shakeKey: number;
  placedItems: SortingBucketItem[];
  onClick: () => void;
}> = ({ bucket, index, accentClass, isErrorTarget, shakeKey, placedItems, onClick }) => {
  const { setNodeRef, isOver } = useDroppable({ id: `bucket:${bucket.id}`, data: { bucketId: bucket.id } });

  return (
    <motion.button
      ref={setNodeRef}
      key={isErrorTarget ? `${bucket.id}-err-${shakeKey}` : bucket.id}
      type="button"
      onClick={onClick}
      animate={isErrorTarget ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.34 }}
      className={cn(
        'rounded-2xl border-2 border-b-4 p-4 text-left transition-all cursor-pointer flex flex-col gap-2.5 min-h-[138px] active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        !isErrorTarget && !isOver && accentClass,
        isOver && 'border-primary border-dashed bg-primary/15 scale-[1.02] shadow-md',
        isErrorTarget && 'border-destructive bg-destructive/10'
      )}
    >
      <div className="flex items-start justify-between gap-2 w-full">
        <div className="min-w-0">
          <p className="text-sm font-bold text-foreground leading-snug">{bucket.label}</p>
          {bucket.subtitle && (
            <p className="text-xs font-medium text-muted-foreground mt-0.5 leading-snug">
              <LatexRenderer text={bucket.subtitle} />
            </p>
          )}
        </div>
        <span className="shrink-0 rounded-lg border border-border bg-card px-2 py-0.5 text-xs font-bold text-muted-foreground tabular-nums shadow-2xs">
          {index + 1}
        </span>
      </div>

      {placedItems.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/50 w-full">
          {placedItems.map((placed) => (
            <motion.span
              key={placed.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="inline-flex items-center gap-1 rounded-lg bg-card border border-success/30 px-2 py-1 text-[11px] font-semibold text-foreground max-w-full shadow-2xs"
            >
              <CheckCircle2 size={12} className="text-success shrink-0" />
              <span className="truncate">
                <LatexRenderer text={placed.content} />
              </span>
            </motion.span>
          ))}
        </div>
      )}
    </motion.button>
  );
};

export const SortingBucketsEngine: React.FC<SortingBucketsEngineProps> = ({
  activity,
  onComplete,
  onNextActivity,
  nextActivityLabel = 'Màn tiếp theo',
  onPracticeBridge,
  practiceBridgeLabel = 'Luyện câu chuẩn đề',
}) => {
  const [roundSeed, setRoundSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [placedByBucket, setPlacedByBucket] = useState<Record<string, string[]>>({});
  const [missedIds, setMissedIds] = useState<Set<string>>(() => new Set());
  const [attemptTick, setAttemptTick] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [errorBucketId, setErrorBucketId] = useState<string | null>(null);
  const [isDraggingOverlay, setIsDraggingOverlay] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [recordedRound, setRecordedRound] = useState(-1);
  const errorTimerRef = useRef<number | null>(null);

  const visualStyle = useMemo(() => getActivityVisualStyle(activity), [activity]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 140, tolerance: 6 } }),
    useSensor(KeyboardSensor)
  );

  const deck = useMemo(
    () => shuffleItems(activity.items),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activity.id, roundSeed]
  );

  const itemById = useMemo(
    () => new Map(activity.items.map((it) => [it.id, it])),
    [activity.items]
  );

  const bucketById = useMemo(
    () => new Map(activity.buckets.map((b) => [b.id, b])),
    [activity.buckets]
  );

  const clearErrorTimer = () => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearErrorTimer();
    setCurrentIndex(0);
    setPlacedByBucket({});
    setMissedIds(new Set());
    setAttemptTick(0);
    setStreak(0);
    setBestStreak(0);
    setErrorBucketId(null);
    setIsDraggingOverlay(false);
    setFeedback(null);
    setRecordedRound(-1);
    return clearErrorTimer;
  }, [activity.id]);

  useEffect(() => clearErrorTimer, []);

  const isCompleted = deck.length > 0 && currentIndex >= deck.length;
  const activeItem = !isCompleted ? deck[currentIndex] : null;
  const firstTryCorrect = deck.length - missedIds.size;
  const accuracy =
    deck.length > 0 ? Math.round((firstTryCorrect / deck.length) * 100) : 100;
  const earnedStars = getStarsFromAccuracy(accuracy);
  const earnedXp = getXpFromAccuracy(accuracy);

  useEffect(() => {
    if (isCompleted && recordedRound !== roundSeed) {
      setRecordedRound(roundSeed);
      if (!activity.isCustomSession) {
        recordInteractiveCompletion(activity.id, accuracy);
      }
      playSound('complete');
      if (accuracy >= 80) triggerCelebrationConfetti();
      onComplete?.(accuracy);
    }
  }, [isCompleted, recordedRound, roundSeed, activity.id, activity.isCustomSession, accuracy, onComplete]);

  const handlePlace = useCallback(
    (bucketId: string) => {
      if (!activeItem) return;
      clearErrorTimer();
      setAttemptTick((prev) => prev + 1);

      if (activeItem.bucketId === bucketId) {
        playSound('correct');
        const targetBucket = bucketById.get(bucketId);
        setPlacedByBucket((prev) => ({
          ...prev,
          [bucketId]: [...(prev[bucketId] ?? []), activeItem.id],
        }));
        setErrorBucketId(null);
        setStreak((prev) => {
          const next = prev + 1;
          setBestStreak((best) => Math.max(best, next));
          return next;
        });
        setFeedback({
          tone: 'success',
          title: `Đúng — ${targetBucket?.label ?? 'nhóm này'}.`,
          detail: activeItem.explanation,
        });
        setCurrentIndex((prev) => prev + 1);
      } else {
        playSound('wrong');
        setMissedIds((prev) => {
          const next = new Set(prev);
          next.add(activeItem.id);
          return next;
        });
        setStreak(0);
        setErrorBucketId(bucketId);
        setShakeKey((prev) => prev + 1);
        setFeedback({
          tone: 'error',
          title: 'Chưa đúng nhóm.',
          detail: activeItem.hint || activeItem.explanation,
        });
        errorTimerRef.current = window.setTimeout(() => {
          setErrorBucketId(null);
        }, 650);
      }
    },
    [activeItem, bucketById]
  );

  // Phím tắt 1 / 2 / 3 trên laptop
  useEffect(() => {
    if (isCompleted || !activeItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const idx = Number(event.key) - 1;
      if (Number.isInteger(idx) && idx >= 0 && idx < activity.buckets.length) {
        event.preventDefault();
        handlePlace(activity.buckets[idx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCompleted, activeItem, activity.buckets, handlePlace]);

  const handleDragEnd = (event: DragEndEvent) => {
    setIsDraggingOverlay(false);
    const overData = event.over?.data.current as { bucketId: string } | undefined;
    if (overData?.bucketId) {
      handlePlace(overData.bucketId);
    }
  };

  const handleRestart = () => {
    clearErrorTimer();
    setCurrentIndex(0);
    setPlacedByBucket({});
    setMissedIds(new Set());
    setAttemptTick(0);
    setStreak(0);
    setBestStreak(0);
    setErrorBucketId(null);
    setIsDraggingOverlay(false);
    setFeedback(null);
    setRoundSeed((prev) => prev + 1);
  };

  const progressPct = deck.length > 0 ? Math.round((currentIndex / deck.length) * 100) : 0;

  if (isCompleted) {
    const missedItems = activity.items.filter((it) => missedIds.has(it.id));
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-5"
      >
        <div className="rounded-2xl border-2 border-success/35 bg-success/10 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-success text-success-foreground border-b-4 border-foreground/15 flex items-center justify-center shrink-0">
                <CheckCircle2 size={26} />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-foreground">
                  Hoàn thành màn phân loại!
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                  Đã xếp đúng {deck.length}/{deck.length} thẻ · +{earnedXp} XP
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 tabular-nums">
              <div className="flex items-center gap-1 rounded-xl border-2 border-warning/35 bg-card px-3 py-2">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    size={18}
                    className={
                      s <= earnedStars
                        ? 'text-warning fill-warning'
                        : 'text-muted-foreground/30'
                    }
                  />
                ))}
              </div>
              <div className="rounded-xl border-2 border-border bg-card px-3.5 py-1.5 text-center">
                <p className="text-[10px] font-semibold text-muted-foreground">Lần đầu đúng</p>
                <p className="text-base font-bold text-success">{accuracy}%</p>
              </div>
              <div className="rounded-xl border-2 border-border bg-card px-3.5 py-1.5 text-center">
                <p className="text-[10px] font-semibold text-muted-foreground">Chuỗi đỉnh</p>
                <p className="text-base font-bold text-primary">{bestStreak}</p>
              </div>
            </div>
          </div>
        </div>

        {missedItems.length > 0 && (
          <div className="rounded-2xl border-2 border-warning/30 bg-warning/10 p-4 space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
              <Lightbulb size={15} className="text-warning shrink-0" />
              Các bẫy cần lưu ý lại ({missedItems.length} thẻ):
            </p>
            <ul className="space-y-2">
              {missedItems.map((it) => {
                const target = bucketById.get(it.bucketId);
                return (
                  <li
                    key={it.id}
                    className="rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed space-y-1"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-foreground">
                        <LatexRenderer text={it.content} />
                      </span>
                      <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[11px] font-semibold">
                        → {target?.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <LatexRenderer text={it.explanation} />
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={handleRestart}
            className="gap-1.5 rounded-xl border-b-4 active:translate-y-0.5 active:border-b-0 cursor-pointer"
          >
            <RotateCcw size={15} /> Chơi lại
          </Button>
          {onPracticeBridge && (
            <Button
              type="button"
              variant="outline"
              onClick={onPracticeBridge}
              className="gap-1.5 rounded-xl border-primary/40 text-primary hover:bg-primary/10 border-b-4 active:translate-y-0.5 active:border-b-0 cursor-pointer"
            >
              {practiceBridgeLabel} <ArrowRight size={15} />
            </Button>
          )}
          {onNextActivity && (
            <Button
              type="button"
              onClick={onNextActivity}
              className="gap-1.5 rounded-xl border-b-4 border-foreground/20 active:translate-y-0.5 active:border-b-0 cursor-pointer"
            >
              {nextActivityLabel} <ArrowRight size={15} />
            </Button>
          )}
        </div>
      </motion.div>
    );
  }

  const gridColsClass = activity.buckets.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3';

  return (
    <DndContext
      sensors={sensors}
      onDragStart={() => setIsDraggingOverlay(true)}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setIsDraggingOverlay(false)}
    >
      <div className="space-y-4">
        {/* Tiến độ */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-muted-foreground flex items-center gap-1.5">
              <Layers size={14} className="text-success shrink-0" />
              {activity.instruction}
            </span>
            <div className="flex items-center gap-2.5 tabular-nums font-bold">
              <span className="rounded-lg bg-muted px-2.5 py-1 text-foreground">
                Thẻ {currentIndex + 1}/{deck.length}
              </span>
              <AnimatePresence>
                {streak >= 2 && (
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className="rounded-full bg-warning text-warning-foreground px-2.5 py-0.5 text-[11px] font-bold"
                  >
                    Combo ×{streak}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="h-3 w-full rounded-full bg-muted overflow-hidden p-0.5">
            <motion.div
              className="h-full rounded-full bg-success"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            />
          </div>
        </div>

        {/* Phản hồi tức thì */}
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              key={`${feedback.tone}-${attemptTick}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className={cn(
                'rounded-2xl border-2 px-4 py-3 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5',
                feedback.tone === 'success'
                  ? 'border-success/35 bg-success/10 text-foreground'
                  : 'border-destructive/35 bg-destructive/10 text-foreground'
              )}
            >
              {feedback.tone === 'success' ? (
                <CheckCircle2 size={16} className="text-success shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={16} className="text-destructive shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <span className="font-bold mr-1.5">{feedback.title}</span>
                <span className="text-foreground/90 font-medium">
                  <LatexRenderer text={feedback.detail} />
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thẻ đang xét */}
        <AnimatePresence mode="wait">
          {activeItem && (
            <DraggableActiveCard
              key={activeItem.id}
              item={activeItem}
              shakeKey={shakeKey}
              isError={Boolean(errorBucketId)}
            />
          )}
        </AnimatePresence>

        {/* Các giỏ phân loại — KHÔNG hiện số lượng cố định */}
        <div className={cn('grid grid-cols-1 gap-3.5', gridColsClass)}>
          {activity.buckets.map((bucket, idx) => {
            const placedIds = placedByBucket[bucket.id] ?? [];
            const placedItems = placedIds
              .map((pid) => itemById.get(pid))
              .filter((x): x is SortingBucketItem => Boolean(x));
            return (
              <DroppableBucket
                key={bucket.id}
                bucket={bucket}
                index={idx}
                accentClass={
                  visualStyle.bucketAccent[idx % visualStyle.bucketAccent.length]
                }
                isErrorTarget={errorBucketId === bucket.id}
                shakeKey={shakeKey}
                placedItems={placedItems}
                onClick={() => handlePlace(bucket.id)}
              />
            );
          })}
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          >
            <RotateCcw size={13} /> Xáo trộn & làm lại
          </button>
        </div>
      </div>

      <DragOverlay>
        {isDraggingOverlay && activeItem ? (
          <div className="rounded-2xl border-2 border-primary bg-card shadow-xl px-5 py-4 text-sm font-bold text-foreground max-w-md opacity-95">
            <LatexRenderer text={activeItem.content} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
