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
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  GripHorizontal,
  Layers,
  RotateCcw,
  X,
} from 'lucide-react';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { cn } from '@/utils/cn';
import type {
  InteractiveProgressRecord,
  SortingBucketDef,
  SortingBucketItem,
  SortingBucketsActivity,
} from '../types';
import {
  getStarsFromAccuracy,
  getXpFromAccuracy,
  recordInteractiveCompletion,
  shuffleItems,
} from '../progress';
import { getActivityVisualStyle, triggerCelebrationConfetti } from '../gameTheme';
import { playSound } from '../soundFx';
import { useGameTimer } from '../useGameTimer';
import {
  FeedbackDrawer,
  FloatingXpPop,
  GameHud,
  GameResultPanel,
  type GameHudControls,
} from './GameChrome';

export interface SortingCompletionMeta {
  elapsedMs: number;
  bestStreak: number;
  earnedXp: number;
  record: InteractiveProgressRecord | null;
}

interface SortingBucketsEngineProps {
  activity: SortingBucketsActivity;
  hud?: GameHudControls;
  onComplete?: (accuracy: number, meta: SortingCompletionMeta) => void;
  onReplay?: () => void;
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

const SWIPE_THRESHOLD_PX = 95;
const SWIPE_VELOCITY_THRESHOLD = 420;

const BUCKET_ICON_CLASSES = [
  'bg-primary text-primary-foreground',
  'bg-success text-success-foreground',
  'bg-warning text-warning-foreground',
];

/**
 * Thẻ vuốt kiểu Tinder/Reigns dành riêng cho chế độ Đúng / Sai.
 * Kéo phải = Đúng (xanh), kéo trái = Sai (đỏ), kèm con dấu hiện mờ theo lực kéo.
 */
const TrueFalseSwipeCard: React.FC<{
  item: SortingBucketItem;
  remaining: number;
  isError: boolean;
  shakeKey: number;
  disabled: boolean;
  exitDir: -1 | 0 | 1;
  onSwipeCommit: (isTrue: boolean) => void;
}> = ({ item, remaining, isError, shakeKey, disabled, exitDir, onSwipeCommit }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const trueStampOpacity = useTransform(x, [25, 110], [0, 1]);
  const falseStampOpacity = useTransform(x, [-25, -110], [0, 1]);
  const cardGlowBorder = useTransform(x, [-110, 0, 110], [1, 0, 1]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (disabled) return;
    if (info.offset.x > SWIPE_THRESHOLD_PX || info.velocity.x > SWIPE_VELOCITY_THRESHOLD) {
      onSwipeCommit(true);
    } else if (
      info.offset.x < -SWIPE_THRESHOLD_PX ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      onSwipeCommit(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-2xl pt-2 pb-1">
      {/* Xấp thẻ bài xếp lớp phía sau tạo cảm giác bộ bài vật lí */}
      {remaining > 2 && (
        <div
          aria-hidden="true"
          className="absolute inset-x-5 sm:inset-x-8 top-4 bottom-0 rounded-3xl border-2 border-border bg-muted/80 -rotate-2 shadow-xs"
        />
      )}
      {remaining > 1 && (
        <div
          aria-hidden="true"
          className="absolute inset-x-2.5 sm:inset-x-4 top-3 bottom-0.5 rounded-3xl border-2 border-border bg-card/95 rotate-1 shadow-xs"
        />
      )}

      <motion.div
        key={isError ? `${item.id}-err-${shakeKey}` : item.id}
        style={disabled ? undefined : { x, rotate }}
        drag={disabled ? false : 'x'}
        dragSnapToOrigin
        dragElastic={0.65}
        onDragEnd={handleDragEnd}
        custom={exitDir}
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={
          isError
            ? { opacity: 1, scale: 1, y: 0, x: [0, -10, 10, -6, 6, 0] }
            : { opacity: 1, scale: 1, y: 0, x: 0 }
        }
        exit={{
          opacity: 0,
          x: exitDir !== 0 ? exitDir * 420 : 0,
          rotate: exitDir !== 0 ? exitDir * 18 : 0,
          scale: 0.92,
          transition: { duration: 0.22, ease: 'easeIn' },
        }}
        transition={{
          duration: isError ? 0.34 : 0.26,
          type: isError ? 'tween' : 'spring',
          stiffness: 340,
          damping: 26,
        }}
        whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
        className={cn(
          'relative z-10 min-h-[210px] sm:min-h-[235px] rounded-3xl border-2 border-b-[6px] bg-card px-6 py-7 sm:px-9 sm:py-9 shadow-md flex flex-col items-center justify-center text-center gap-4 touch-pan-y select-none transition-colors',
          disabled
            ? isError
              ? 'border-destructive bg-destructive/[0.04] cursor-default'
              : 'cursor-default'
            : 'border-border hover:border-primary/50 cursor-grab'
        )}
      >
        {/* Viền nhấn nhẹ khi đang quẹt */}
        {!disabled && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: cardGlowBorder }}
            className="pointer-events-none absolute inset-0 rounded-3xl ring-2 ring-primary/20"
          />
        )}

        {/* Con dấu ĐÚNG khi kéo sang phải */}
        {!disabled && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: trueStampOpacity }}
            className="pointer-events-none absolute top-5 left-5 -rotate-12 rounded-xl border-4 border-success bg-card/95 px-3.5 py-1 text-base sm:text-lg font-bold tracking-wider text-success shadow-md"
          >
            ĐÚNG ✓
          </motion.div>
        )}

        {/* Con dấu SAI khi kéo sang trái */}
        {!disabled && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: falseStampOpacity }}
            className="pointer-events-none absolute top-5 right-5 rotate-12 rounded-xl border-4 border-destructive bg-card/95 px-3.5 py-1 text-base sm:text-lg font-bold tracking-wider text-destructive shadow-md"
          >
            SAI ✗
          </motion.div>
        )}

        <div className="text-lg sm:text-xl font-bold text-foreground leading-relaxed max-w-xl">
          <LatexRenderer text={item.content} />
        </div>

        {!disabled && (
          <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground inline-flex items-center gap-2 pt-1">
            <ArrowLeft size={12} className="text-destructive" />
            <span>Vuốt trái (Sai) · phải (Đúng) hoặc phím ← / →</span>
            <ArrowRight size={12} className="text-success" />
          </p>
        )}
      </motion.div>
    </div>
  );
};

/**
 * Thẻ kéo-thả vật lí cho chế độ Phân loại 2–3 khay.
 */
const DraggableSortingCard: React.FC<{
  item: SortingBucketItem;
  remaining: number;
  bucketCount: number;
  shakeKey: number;
  isError: boolean;
  disabled: boolean;
}> = ({ item, remaining, bucketCount, shakeKey, isError, disabled }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `active:${item.id}`,
    data: { item },
    disabled,
  });

  return (
    <div className="relative mx-auto w-full max-w-2xl pt-2 pb-1">
      {remaining > 2 && (
        <div
          aria-hidden="true"
          className="absolute inset-x-5 sm:inset-x-8 top-4 bottom-0 rounded-3xl border-2 border-border bg-muted/80 -rotate-2 shadow-xs"
        />
      )}
      {remaining > 1 && (
        <div
          aria-hidden="true"
          className="absolute inset-x-2.5 sm:inset-x-4 top-3 bottom-0.5 rounded-3xl border-2 border-border bg-card/95 rotate-1 shadow-xs"
        />
      )}

      <motion.div
        ref={setNodeRef}
        key={isError ? `${item.id}-err-${shakeKey}` : item.id}
        initial={{ opacity: 0, y: 18, scale: 0.95 }}
        animate={
          isError
            ? { opacity: 1, y: 0, scale: 1, x: [0, -10, 10, -6, 6, 0] }
            : { opacity: 1, y: 0, scale: 1, x: 0 }
        }
        exit={{ opacity: 0, y: -22, scale: 0.92, transition: { duration: 0.18 } }}
        transition={{
          duration: isError ? 0.34 : 0.26,
          type: isError ? 'tween' : 'spring',
          stiffness: 340,
          damping: 26,
        }}
        {...attributes}
        {...listeners}
        className={cn(
          'relative z-10 min-h-[168px] sm:min-h-[188px] rounded-3xl border-2 border-b-[6px] bg-card px-6 py-7 sm:px-8 sm:py-8 text-center flex flex-col items-center justify-center gap-3.5 shadow-md touch-manipulation select-none transition-colors',
          disabled ? 'cursor-default' : 'cursor-grab active:cursor-grabbing hover:border-primary/50',
          isError ? 'border-destructive bg-destructive/[0.04]' : 'border-primary/40',
          isDragging && 'opacity-30'
        )}
      >
        {!disabled && (
          <GripHorizontal size={18} className="text-muted-foreground/50" aria-hidden="true" />
        )}
        <div className="text-lg sm:text-xl font-bold text-foreground leading-relaxed max-w-xl">
          <LatexRenderer text={item.content} />
        </div>
        {!disabled && (
          <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground">
            Kéo thẻ vào khay hoặc bấm phím 1–{bucketCount}
          </p>
        )}
      </motion.div>
    </div>
  );
};

const DroppableBucketTray: React.FC<{
  bucket: SortingBucketDef;
  index: number;
  accentClass: string;
  isErrorTarget: boolean;
  isCorrectReveal: boolean;
  isSuccessFlash: boolean;
  isMuted: boolean;
  disabled: boolean;
  shakeKey: number;
  onClick: () => void;
}> = ({
  bucket,
  index,
  accentClass,
  isErrorTarget,
  isCorrectReveal,
  isSuccessFlash,
  isMuted,
  disabled,
  shakeKey,
  onClick,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `bucket:${bucket.id}`,
    data: { bucketId: bucket.id },
    disabled,
  });

  return (
    <motion.button
      ref={setNodeRef}
      key={isErrorTarget ? `${bucket.id}-err-${shakeKey}` : bucket.id}
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      animate={isErrorTarget ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: isErrorTarget ? 0.34 : 0.16 }}
      className={cn(
        'rounded-2xl border-2 border-b-[5px] p-4 sm:p-5 text-left transition-colors flex flex-col justify-between gap-2.5 min-h-[112px] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        disabled
          ? 'cursor-default'
          : 'cursor-pointer active:translate-y-0.5 active:border-b-2',
        !isErrorTarget && !isCorrectReveal && !isSuccessFlash && !isOver && accentClass,
        isOver && !disabled && 'border-primary border-dashed bg-primary/15 scale-[1.03] shadow-md',
        isErrorTarget && 'border-destructive bg-destructive/10',
        (isCorrectReveal || isSuccessFlash) && 'border-success bg-success/15 scale-[1.02]',
        isMuted && 'opacity-45'
      )}
    >
      <div className="flex items-start justify-between gap-2.5 w-full">
        <div className="flex items-start gap-2.5 min-w-0">
          <span
            className={cn(
              'shrink-0 h-8 w-8 rounded-xl border-b-2 border-foreground/20 flex items-center justify-center text-sm font-bold tabular-nums shadow-xs',
              isErrorTarget
                ? 'bg-destructive text-destructive-foreground'
                : isCorrectReveal || isSuccessFlash
                  ? 'bg-success text-success-foreground'
                  : BUCKET_ICON_CLASSES[index % BUCKET_ICON_CLASSES.length]
            )}
          >
            {index + 1}
          </span>
          <div className="min-w-0">
            <p className="text-sm sm:text-[15px] font-bold text-foreground leading-snug">
              <LatexRenderer text={bucket.label} />
            </p>
            {bucket.subtitle && (
              <p className="text-xs font-medium text-muted-foreground mt-0.5 leading-snug">
                <LatexRenderer text={bucket.subtitle} />
              </p>
            )}
          </div>
        </div>
      </div>

      {isErrorTarget && (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-destructive">
          <AlertCircle size={13} /> Chọn nhầm
        </span>
      )}
      {isCorrectReveal && (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-success">
          <CheckCircle2 size={13} /> Đáp án đúng
        </span>
      )}
    </motion.button>
  );
};

export const SortingBucketsEngine: React.FC<SortingBucketsEngineProps> = ({
  activity,
  hud,
  onComplete,
  onReplay,
  onNextActivity,
  nextActivityLabel = 'Màn tiếp theo',
  onPracticeBridge,
  practiceBridgeLabel = 'Luyện câu chuẩn đề',
}) => {
  const [roundSeed, setRoundSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [missedIds, setMissedIds] = useState<Set<string>>(() => new Set());
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [xpBurstKey, setXpBurstKey] = useState(0);
  const [lastXpGain, setLastXpGain] = useState(10);
  const [exitDir, setExitDir] = useState<-1 | 0 | 1>(0);
  const [wrongReview, setWrongReview] = useState<{
    selectedBucketId: string;
    correctBucketId: string;
  } | null>(null);
  const [successFlashKey, setSuccessFlashKey] = useState<string | null>(null);
  const [isDraggingOverlay, setIsDraggingOverlay] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [recordedRound, setRecordedRound] = useState(-1);
  const [isNewBestTime, setIsNewBestTime] = useState(false);
  const successTimerRef = useRef<number | null>(null);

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

  const getItemBuckets = useCallback(
    (item: SortingBucketItem) => item.buckets ?? activity.buckets,
    [activity.buckets]
  );

  const findBucket = useCallback(
    (item: SortingBucketItem, bucketId: string) =>
      getItemBuckets(item).find((b) => b.id === bucketId),
    [getItemBuckets]
  );

  const clearTimers = () => {
    if (successTimerRef.current !== null) {
      window.clearTimeout(successTimerRef.current);
      successTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearTimers();
    setCurrentIndex(0);
    setMissedIds(new Set());
    setStreak(0);
    setBestStreak(0);
    setXpBurstKey(0);
    setExitDir(0);
    setWrongReview(null);
    setSuccessFlashKey(null);
    setIsDraggingOverlay(false);
    setFeedback(null);
    setRecordedRound(-1);
    setIsNewBestTime(false);
    return clearTimers;
  }, [activity.id]);

  useEffect(() => clearTimers, []);

  const isCompleted = deck.length > 0 && currentIndex >= deck.length;
  const activeItem = !isCompleted ? deck[currentIndex] : null;
  const activeBuckets = useMemo(
    () => (activeItem ? getItemBuckets(activeItem) : activity.buckets),
    [activeItem, getItemBuckets, activity.buckets]
  );
  const isTrueFalseCard =
    activeBuckets.length === 2 &&
    activeBuckets[0].id === 'true' &&
    activeBuckets[1].id === 'false';
  const activeInstruction = activeItem?.instruction ?? activity.instruction;
  const activeBucketScope = useMemo(
    () => activeBuckets.map((b) => b.id).join('|'),
    [activeBuckets]
  );

  const { elapsedMs } = useGameTimer(!isCompleted && deck.length > 0, `${activity.id}-${roundSeed}`);

  const firstTryCorrect = deck.length - missedIds.size;
  const accuracy =
    deck.length > 0 ? Math.round((firstTryCorrect / deck.length) * 100) : 100;
  const earnedStars = getStarsFromAccuracy(accuracy);
  const earnedXp = getXpFromAccuracy(accuracy);

  useEffect(() => {
    if (isCompleted && recordedRound !== roundSeed) {
      setRecordedRound(roundSeed);
      const prevBest = hud?.previousBestTimeMs;
      let savedRecord: InteractiveProgressRecord | null = null;
      if (!activity.isCustomSession) {
        const updated = recordInteractiveCompletion(activity.id, accuracy, {
          elapsedMs,
          bestStreak,
        });
        savedRecord = updated;
        setIsNewBestTime(
          accuracy >= 80 &&
            updated.bestTimeMs !== undefined &&
            (prevBest === undefined || updated.bestTimeMs < prevBest)
        );
      } else {
        setIsNewBestTime(false);
      }
      playSound('complete');
      if (accuracy >= 80) triggerCelebrationConfetti();
      onComplete?.(accuracy, {
        elapsedMs,
        bestStreak,
        earnedXp,
        record: savedRecord,
      });
    }
  }, [
    isCompleted,
    recordedRound,
    roundSeed,
    activity.id,
    activity.isCustomSession,
    accuracy,
    elapsedMs,
    bestStreak,
    earnedXp,
    hud?.previousBestTimeMs,
    onComplete,
  ]);

  const handleContinueAfterWrong = useCallback(() => {
    if (!wrongReview) return;
    playSound('click');
    setWrongReview(null);
    setFeedback(null);
    setExitDir(0);
    setCurrentIndex((prev) => prev + 1);
  }, [wrongReview]);

  const handlePlace = useCallback(
    (bucketId: string) => {
      if (!activeItem || wrongReview) return;
      clearTimers();

      if (activeItem.bucketId === bucketId) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setBestStreak((best) => Math.max(best, nextStreak));
        playSound('correct', nextStreak);

        const gain = nextStreak >= 5 ? 20 : nextStreak >= 3 ? 15 : 10;
        setLastXpGain(gain);
        setXpBurstKey((prev) => prev + 1);

        const targetBucket = findBucket(activeItem, bucketId);
        setSuccessFlashKey(`${activeBucketScope}:${bucketId}`);
        successTimerRef.current = window.setTimeout(() => {
          setSuccessFlashKey(null);
        }, 500);

        if (isTrueFalseCard) {
          setExitDir(bucketId === 'true' ? 1 : -1);
        } else {
          setExitDir(0);
        }

        setFeedback({
          tone: 'success',
          title: `Thẻ trước đúng — ${targetBucket?.label ?? 'chính xác'}.`,
          detail: activeItem.explanation,
        });
        setCurrentIndex((prev) => prev + 1);
      } else {
        playSound('wrong');
        const correctBucket = findBucket(activeItem, activeItem.bucketId);
        setMissedIds((prev) => {
          const next = new Set(prev);
          next.add(activeItem.id);
          return next;
        });
        setStreak(0);
        setExitDir(0);
        setSuccessFlashKey(null);
        setWrongReview({
          selectedBucketId: bucketId,
          correctBucketId: activeItem.bucketId,
        });
        setShakeKey((prev) => prev + 1);
        setFeedback({
          tone: 'error',
          title: `Chưa đúng — Đáp án là ${correctBucket?.label ?? 'nhóm khác'}.`,
          detail: activeItem.explanation,
        });
      }
    },
    [activeItem, findBucket, activeBucketScope, wrongReview, streak, isTrueFalseCard]
  );

  // Phím tắt:
  // - Đúng / Sai: ← hoặc 1 = Sai; → hoặc 2 = Đúng
  // - Phân loại: 1 / 2 / 3 tương ứng khay
  // - Enter / Space khi đang xem giải thích lỗi (bỏ qua khi focus đang nằm trên BUTTON/A để tránh bắn đôi)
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
      if (wrongReview) {
        if (
          (event.key === 'Enter' || event.key === ' ') &&
          target?.tagName !== 'BUTTON' &&
          target?.tagName !== 'A'
        ) {
          event.preventDefault();
          handleContinueAfterWrong();
        }
        return;
      }

      if (isTrueFalseCard) {
        if (event.key === 'ArrowLeft' || event.key === '1') {
          event.preventDefault();
          handlePlace('false');
        } else if (event.key === 'ArrowRight' || event.key === '2') {
          event.preventDefault();
          handlePlace('true');
        }
        return;
      }

      const idx = Number(event.key) - 1;
      if (Number.isInteger(idx) && idx >= 0 && idx < activeBuckets.length) {
        event.preventDefault();
        handlePlace(activeBuckets[idx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isCompleted,
    activeItem,
    activeBuckets,
    isTrueFalseCard,
    handlePlace,
    wrongReview,
    handleContinueAfterWrong,
  ]);

  const handleDragEnd = (event: DragEndEvent) => {
    setIsDraggingOverlay(false);
    if (wrongReview) return;
    const overData = event.over?.data.current as { bucketId: string } | undefined;
    if (overData?.bucketId) {
      handlePlace(overData.bucketId);
    }
  };

  const handleRestart = () => {
    clearTimers();
    setCurrentIndex(0);
    setMissedIds(new Set());
    setStreak(0);
    setBestStreak(0);
    setXpBurstKey(0);
    setExitDir(0);
    setWrongReview(null);
    setSuccessFlashKey(null);
    setIsDraggingOverlay(false);
    setFeedback(null);
    setIsNewBestTime(false);
    setRoundSeed((prev) => prev + 1);
  };

  const progressPct = deck.length > 0 ? Math.round((currentIndex / deck.length) * 100) : 0;
  const remaining = Math.max(0, deck.length - currentIndex);

  if (isCompleted) {
    const missedItems = activity.items
      .filter((it) => missedIds.has(it.id))
      .map((it) => ({
        id: it.id,
        primary: it.content,
        answerLabel: findBucket(it, it.bucketId)?.label ?? '',
        explanation: it.explanation,
      }));

    return (
      <div className="space-y-4">
        <GameHud
          title={activity.title}
          progressPct={100}
          progressLabel={`${deck.length}/${deck.length}`}
          streak={0}
          elapsedMs={elapsedMs}
          accentBarClass="bg-success"
          hud={hud}
        />
        <GameResultPanel
          headline={
            accuracy === 100
              ? 'Xuất sắc! Không sai thẻ nào!'
              : accuracy >= 80
                ? 'Làm tốt lắm!'
                : 'Đã hoàn thành lượt chơi!'
          }
          subline={`Hoàn thành ${deck.length}/${deck.length} thẻ · giữ phong độ để phá kỷ lục thời gian.`}
          accuracy={accuracy}
          earnedStars={earnedStars}
          earnedXp={earnedXp}
          bestStreak={bestStreak}
          elapsedMs={elapsedMs}
          isNewBestTime={isNewBestTime}
          missedItems={missedItems}
          missedHeading="Xem lại các thẻ vừa nhầm"
          onRestart={() => {
            onReplay?.();
            handleRestart();
          }}
          onPracticeBridge={onPracticeBridge}
          practiceBridgeLabel={practiceBridgeLabel}
          onNextActivity={onNextActivity}
          nextActivityLabel={nextActivityLabel}
          onBack={hud?.onBack}
        />
      </div>
    );
  }

  const gridColsClass = activeBuckets.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3';

  return (
    <div className="space-y-4 sm:space-y-5">
      <FloatingXpPop burstKey={xpBurstKey} xp={lastXpGain} combo={streak} />

      <GameHud
        title={activity.title}
        progressPct={progressPct}
        progressLabel={`${currentIndex + 1}/${deck.length}`}
        streak={streak}
        elapsedMs={elapsedMs}
        accentBarClass={isTrueFalseCard ? 'bg-warning' : 'bg-success'}
        hud={hud}
      />

      {/* Dòng nhắc siêu ngắn 1 hàng — chỉ nói đúng thao tác */}
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground font-semibold px-0.5">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Layers size={14} className={isTrueFalseCard ? 'text-warning' : 'text-success'} />
          <span className="truncate">
            <LatexRenderer text={activeInstruction} />
          </span>
        </span>
        <button
          type="button"
          onClick={handleRestart}
          className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
        >
          <RotateCcw size={12} /> Làm lại
        </button>
      </div>

      {/* Khu vực chơi chính */}
      {isTrueFalseCard ? (
        <div className="space-y-5">
          <div className="overflow-x-clip py-1">
            <AnimatePresence mode="wait" custom={exitDir}>
              {activeItem && (
                <TrueFalseSwipeCard
                  key={activeItem.id}
                  item={activeItem}
                  remaining={remaining}
                  isError={Boolean(wrongReview)}
                  shakeKey={shakeKey}
                  disabled={Boolean(wrongReview)}
                  exitDir={exitDir}
                  onSwipeCommit={(isTrue) => handlePlace(isTrue ? 'true' : 'false')}
                />
              )}
            </AnimatePresence>
          </div>

          {/* 2 nút khối 3D cực rõ: Trái = Sai (đỏ), Phải = Đúng (xanh) */}
          <div className="grid grid-cols-2 gap-3.5 max-w-2xl mx-auto">
            {(() => {
              const isFalseErr = wrongReview?.selectedBucketId === 'false';
              const isFalseReveal = wrongReview?.correctBucketId === 'false';
              const isFalseFlash =
                !wrongReview && successFlashKey === `${activeBucketScope}:false`;
              const isTrueErr = wrongReview?.selectedBucketId === 'true';
              const isTrueReveal = wrongReview?.correctBucketId === 'true';
              const isTrueFlash =
                !wrongReview && successFlashKey === `${activeBucketScope}:true`;
              const locked = Boolean(wrongReview);

              return (
                <>
                  <motion.button
                    type="button"
                    disabled={locked}
                    whileHover={locked ? undefined : { y: -2 }}
                    whileTap={locked ? undefined : { scale: 0.97 }}
                    onClick={() => handlePlace('false')}
                    className={cn(
                      'rounded-2xl border-2 border-b-[5px] px-4 py-4 flex items-center justify-center gap-2.5 font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/50',
                      locked ? 'cursor-default' : 'cursor-pointer active:translate-y-0.5 active:border-b-2',
                      isFalseErr && 'border-destructive bg-destructive text-destructive-foreground',
                      isFalseReveal && 'border-success bg-success/15 text-success',
                      isFalseFlash && 'border-success bg-success text-success-foreground',
                      !locked && !isFalseFlash && 'border-destructive/45 bg-destructive/10 text-destructive hover:bg-destructive/15',
                      locked && !isFalseErr && !isFalseReveal && 'opacity-40 border-border bg-card text-muted-foreground'
                    )}
                  >
                    <X size={22} strokeWidth={3} />
                    <span>Sai</span>
                    <kbd className="hidden sm:inline-flex items-center justify-center rounded-md border border-current/25 bg-card/60 px-1.5 py-0.5 text-[10px] font-bold">
                      ←
                    </kbd>
                  </motion.button>

                  <motion.button
                    type="button"
                    disabled={locked}
                    whileHover={locked ? undefined : { y: -2 }}
                    whileTap={locked ? undefined : { scale: 0.97 }}
                    onClick={() => handlePlace('true')}
                    className={cn(
                      'rounded-2xl border-2 border-b-[5px] px-4 py-4 flex items-center justify-center gap-2.5 font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success/50',
                      locked ? 'cursor-default' : 'cursor-pointer active:translate-y-0.5 active:border-b-2',
                      isTrueErr && 'border-destructive bg-destructive text-destructive-foreground',
                      isTrueReveal && 'border-success bg-success/15 text-success',
                      isTrueFlash && 'border-success bg-success text-success-foreground',
                      !locked && !isTrueFlash && 'border-success/45 bg-success/10 text-success hover:bg-success/15',
                      locked && !isTrueErr && !isTrueReveal && 'opacity-40 border-border bg-card text-muted-foreground'
                    )}
                  >
                    <Check size={22} strokeWidth={3} />
                    <span>Đúng</span>
                    <kbd className="hidden sm:inline-flex items-center justify-center rounded-md border border-current/25 bg-card/60 px-1.5 py-0.5 text-[10px] font-bold">
                      →
                    </kbd>
                  </motion.button>
                </>
              );
            })()}
          </div>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          onDragStart={() => setIsDraggingOverlay(true)}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setIsDraggingOverlay(false)}
        >
          <div className="space-y-5">
            <AnimatePresence mode="wait">
              {activeItem && (
                <DraggableSortingCard
                  key={activeItem.id}
                  item={activeItem}
                  remaining={remaining}
                  bucketCount={activeBuckets.length}
                  shakeKey={shakeKey}
                  isError={Boolean(wrongReview)}
                  disabled={Boolean(wrongReview)}
                />
              )}
            </AnimatePresence>

            <div className={cn('grid grid-cols-1 gap-3.5', gridColsClass)}>
              {activeBuckets.map((bucket, idx) => {
                const isErrorTarget = wrongReview?.selectedBucketId === bucket.id;
                const isCorrectReveal = wrongReview?.correctBucketId === bucket.id;
                const isSuccessFlash =
                  !wrongReview && successFlashKey === `${activeBucketScope}:${bucket.id}`;
                const isMuted = Boolean(wrongReview && !isErrorTarget && !isCorrectReveal);

                return (
                  <DroppableBucketTray
                    key={`${activeBucketScope}:${bucket.id}`}
                    bucket={bucket}
                    index={idx}
                    accentClass={
                      visualStyle.bucketAccent[idx % visualStyle.bucketAccent.length]
                    }
                    isErrorTarget={isErrorTarget}
                    isCorrectReveal={isCorrectReveal}
                    isSuccessFlash={isSuccessFlash}
                    isMuted={isMuted}
                    disabled={Boolean(wrongReview)}
                    shakeKey={shakeKey}
                    onClick={() => handlePlace(bucket.id)}
                  />
                );
              })}
            </div>
          </div>

          <DragOverlay>
            {isDraggingOverlay && activeItem ? (
              <div className="rounded-2xl border-2 border-primary bg-card shadow-2xl px-5 py-4 text-sm font-bold text-foreground max-w-md opacity-95 rotate-2 scale-105">
                <LatexRenderer text={activeItem.content} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      {/* Ngăn phản hồi gọn ở đáy: Đúng = toast 1 dòng mỏng; Sai = drawer + nút Tiếp theo */}
      <AnimatePresence mode="wait">
        {feedback && (
          <FeedbackDrawer
            key={`${feedback.tone}-${currentIndex}-${shakeKey}`}
            tone={feedback.tone}
            title={feedback.title}
            detail={feedback.detail}
            actionLabel={
              wrongReview
                ? currentIndex + 1 >= deck.length
                  ? 'Xem kết quả'
                  : 'Tiếp theo'
                : undefined
            }
            onAction={wrongReview ? handleContinueAfterWrong : undefined}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
