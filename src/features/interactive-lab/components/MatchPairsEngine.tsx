import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  type DragStartEvent,
} from '@dnd-kit/core';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  GripVertical,
  Lightbulb,
  Link2,
  RotateCcw,
  Star,
} from 'lucide-react';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import {
  INTERACTIVE_TIER_META,
  type MatchPairItem,
  type MatchPairsActivity,
} from '../types';
import {
  getStarsFromAccuracy,
  getXpFromAccuracy,
  recordInteractiveCompletion,
  shuffleItems,
} from '../progress';
import { triggerCelebrationConfetti } from '../gameTheme';
import { playSound } from '../soundFx';

interface MatchPairsEngineProps {
  activity: MatchPairsActivity;
  onComplete?: (accuracy: number) => void;
  onNextActivity?: () => void;
  nextActivityLabel?: string;
  onPracticeBridge?: () => void;
  practiceBridgeLabel?: string;
}

interface RightOption {
  id: string;
  label: string;
  pairId: string | null;
}

interface FeedbackState {
  tone: 'success' | 'error';
  title: string;
  detail: string;
}

interface DraggableMatchCardProps {
  dndId: string;
  side: 'left' | 'right';
  itemId: string;
  disabled: boolean;
  isSelected: boolean;
  isError: boolean;
  shakeKey: number;
  activeDragSide: 'left' | 'right' | null;
  onClick: () => void;
  content: string;
  tierMeta?: { label: string; badgeClass: string };
}

const DraggableMatchCard: React.FC<DraggableMatchCardProps> = ({
  dndId,
  side,
  itemId,
  disabled,
  isSelected,
  isError,
  shakeKey,
  activeDragSide,
  onClick,
  content,
  tierMeta,
}) => {
  const { attributes, listeners, setNodeRef: setDragRef, isDragging } = useDraggable({
    id: dndId,
    disabled,
    data: { side, itemId, content },
  });
  const canAcceptDrop = !disabled && activeDragSide !== null && activeDragSide !== side;
  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: dndId,
    disabled: !canAcceptDrop,
    data: { side, itemId },
  });

  const setRefs = (el: HTMLButtonElement | null) => {
    setDragRef(el);
    setDropRef(el);
  };

  return (
    <motion.button
      ref={setRefs}
      key={isError ? `${dndId}-err-${shakeKey}` : dndId}
      type="button"
      disabled={disabled}
      layout
      animate={
        isError
          ? { x: [0, -6, 6, -4, 4, 0] }
          : disabled
            ? { scale: [1, 1.03, 1] }
            : { x: 0, scale: 1 }
      }
      transition={{ duration: isError ? 0.34 : 0.25 }}
      onClick={onClick}
      {...attributes}
      {...listeners}
      aria-pressed={isSelected}
      className={cn(
        'w-full min-h-[60px] text-left rounded-2xl border-2 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed transition-colors flex items-center touch-manipulation select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        disabled && 'border-success/40 bg-success/10 text-foreground/75 border-b-2 cursor-default',
        !disabled && !isSelected && !isError && !(canAcceptDrop && isOver) && 'border-border border-b-4 bg-card hover:border-primary/50 hover:bg-primary/[0.04] text-foreground cursor-pointer active:translate-y-0.5 active:border-b-2',
        isSelected && 'border-primary border-b-4 bg-primary/10 text-foreground ring-2 ring-primary/25 cursor-pointer',
        canAcceptDrop && isOver && 'border-primary border-dashed bg-primary/15 text-foreground scale-[1.01]',
        isError && 'border-destructive border-b-4 bg-destructive/10 text-foreground cursor-pointer',
        isDragging && 'opacity-40'
      )}
    >
      <div className="flex items-center justify-between gap-2 w-full">
        <div className="flex items-center gap-2 min-w-0">
          {!disabled && (
            <GripVertical
              size={14}
              className="text-muted-foreground/60 shrink-0 hidden sm:block"
              aria-hidden="true"
            />
          )}
          <div className="min-w-0 font-semibold">
            <LatexRenderer text={content} />
          </div>
        </div>
        {disabled ? (
          <CheckCircle2 size={17} className="text-success shrink-0" />
        ) : (
          tierMeta && (
            <span
              className={cn(
                'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap',
                tierMeta.badgeClass
              )}
            >
              {tierMeta.label}
            </span>
          )
        )}
      </div>
    </motion.button>
  );
};

export const MatchPairsEngine: React.FC<MatchPairsEngineProps> = ({
  activity,
  onComplete,
  onNextActivity,
  nextActivityLabel = 'Màn tiếp theo',
  onPracticeBridge,
  practiceBridgeLabel = 'Luyện câu chuẩn đề',
}) => {
  const [roundSeed, setRoundSeed] = useState(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<Set<string>>(() => new Set());
  const [missedPairIds, setMissedPairIds] = useState<Set<string>>(() => new Set());
  const [attemptCount, setAttemptCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [errorLeftId, setErrorLeftId] = useState<string | null>(null);
  const [errorRightId, setErrorRightId] = useState<string | null>(null);
  const [activeDrag, setActiveDrag] = useState<{
    side: 'left' | 'right';
    content: string;
  } | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [recordedRound, setRecordedRound] = useState<number>(-1);
  const errorTimerRef = useRef<number | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 140, tolerance: 6 } }),
    useSensor(KeyboardSensor)
  );

  const pairById = useMemo(
    () => new Map<string, MatchPairItem>(activity.pairs.map((p) => [p.id, p])),
    [activity.pairs]
  );

  const leftItems = useMemo(
    () => shuffleItems(activity.pairs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activity.id, roundSeed]
  );

  const rightOptions = useMemo<RightOption[]>(() => {
    const combined: RightOption[] = [
      ...activity.pairs.map((p) => ({ id: `pair-${p.id}`, label: p.match, pairId: p.id })),
      ...activity.distractors.map((d) => ({ id: `dist-${d.id}`, label: d.label, pairId: null })),
    ];
    return shuffleItems(combined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activity.id, roundSeed]);

  const rightById = useMemo(
    () => new Map(rightOptions.map((r) => [r.id, r])),
    [rightOptions]
  );

  const clearErrorTimer = () => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearErrorTimer();
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedPairIds(new Set());
    setMissedPairIds(new Set());
    setAttemptCount(0);
    setStreak(0);
    setBestStreak(0);
    setErrorLeftId(null);
    setErrorRightId(null);
    setActiveDrag(null);
    setFeedback(null);
    setRecordedRound(-1);
    return clearErrorTimer;
  }, [activity.id]);

  useEffect(() => clearErrorTimer, []);

  const isCompleted = matchedPairIds.size === activity.pairs.length && activity.pairs.length > 0;
  const firstTryCorrectCount = activity.pairs.length - missedPairIds.size;
  const accuracy =
    activity.pairs.length > 0
      ? Math.round((firstTryCorrectCount / activity.pairs.length) * 100)
      : 100;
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

  const evaluateMatch = (leftId: string, rightId: string) => {
    const pair = pairById.get(leftId);
    const right = rightById.get(rightId);
    if (!pair || !right) return;
    if (matchedPairIds.has(leftId)) return;
    if (right.pairId && matchedPairIds.has(right.pairId)) return;

    clearErrorTimer();
    setAttemptCount((prev) => prev + 1);
    setSelectedLeftId(null);
    setSelectedRightId(null);

    if (right.pairId === leftId) {
      playSound('correct');
      const nextMatched = new Set(matchedPairIds);
      nextMatched.add(leftId);
      setMatchedPairIds(nextMatched);
      setErrorLeftId(null);
      setErrorRightId(null);
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((best) => Math.max(best, next));
        return next;
      });
      setFeedback({
        tone: 'success',
        title: 'Chính xác!',
        detail: pair.explanation,
      });
    } else {
      playSound('wrong');
      setMissedPairIds((prev) => {
        const next = new Set(prev);
        next.add(leftId);
        return next;
      });
      setStreak(0);
      setErrorLeftId(leftId);
      setErrorRightId(rightId);
      setShakeKey((prev) => prev + 1);
      setFeedback({
        tone: 'error',
        title: right.pairId === null ? 'Đây là thẻ nhiễu!' : 'Chưa khớp cặp này.',
        detail: pair.hint || pair.explanation,
      });
      errorTimerRef.current = window.setTimeout(() => {
        setErrorLeftId(null);
        setErrorRightId(null);
      }, 650);
    }
  };

  const handleLeftClick = (leftId: string) => {
    if (matchedPairIds.has(leftId)) return;
    if (selectedRightId) {
      evaluateMatch(leftId, selectedRightId);
      return;
    }
    playSound('click');
    setSelectedLeftId((prev) => (prev === leftId ? null : leftId));
  };

  const handleRightClick = (rightId: string) => {
    const right = rightById.get(rightId);
    if (!right || (right.pairId && matchedPairIds.has(right.pairId))) return;
    if (selectedLeftId) {
      evaluateMatch(selectedLeftId, rightId);
      return;
    }
    playSound('click');
    setSelectedRightId((prev) => (prev === rightId ? null : rightId));
  };

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as
      | { side: 'left' | 'right'; content: string }
      | undefined;
    if (data) {
      setActiveDrag({ side: data.side, content: data.content });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const activeData = event.active.data.current as
      | { side: 'left' | 'right'; itemId: string }
      | undefined;
    const overData = event.over?.data.current as
      | { side: 'left' | 'right'; itemId: string }
      | undefined;
    setActiveDrag(null);
    if (!activeData || !overData || activeData.side === overData.side) return;
    if (activeData.side === 'left') {
      evaluateMatch(activeData.itemId, overData.itemId);
    } else {
      evaluateMatch(overData.itemId, activeData.itemId);
    }
  };

  const handleRestart = () => {
    clearErrorTimer();
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedPairIds(new Set());
    setMissedPairIds(new Set());
    setAttemptCount(0);
    setStreak(0);
    setBestStreak(0);
    setErrorLeftId(null);
    setErrorRightId(null);
    setActiveDrag(null);
    setFeedback(null);
    setRoundSeed((prev) => prev + 1);
  };

  const progressPct =
    activity.pairs.length > 0
      ? Math.round((matchedPairIds.size / activity.pairs.length) * 100)
      : 0;

  if (isCompleted) {
    const missedPairs = activity.pairs.filter((p) => missedPairIds.has(p.id));
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-5"
      >
        <div className="rounded-2xl border-2 border-success/35 bg-success/10 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-success text-success-foreground border-b-4 border-foreground/15 flex items-center justify-center shrink-0">
                <CheckCircle2 size={26} />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-foreground">
                  Hoàn thành màn ghép cặp!
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                  Đúng {matchedPairIds.size}/{activity.pairs.length} cặp sau {attemptCount} lần ghép · +{earnedXp} XP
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

        {missedPairs.length > 0 && (
          <div className="rounded-2xl border-2 border-warning/30 bg-warning/10 p-4 space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
              <Lightbulb size={15} className="text-warning shrink-0" />
              Ôn lại {missedPairs.length} cặp vừa nhầm:
            </p>
            <ul className="space-y-2">
              {missedPairs.map((pair) => (
                <li
                  key={pair.id}
                  className="rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed space-y-1"
                >
                  <div className="font-semibold text-foreground">
                    <LatexRenderer text={pair.prompt} /> <span className="text-muted-foreground mx-1">↔</span>{' '}
                    <span className="text-primary">
                      <LatexRenderer text={pair.match} />
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <LatexRenderer text={pair.explanation} />
                  </p>
                </li>
              ))}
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

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveDrag(null)}
    >
      <div className="space-y-4">
        {/* Thanh tiến độ game */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-muted-foreground flex items-center gap-1.5">
              <Link2 size={14} className="text-info shrink-0" />
              Bấm chọn 2 thẻ hoặc kéo-thả để ghép cặp (có {activity.distractors.length} thẻ nhiễu)
            </span>
            <div className="flex items-center gap-2.5 tabular-nums font-bold">
              <span className="rounded-lg bg-muted px-2.5 py-1 text-foreground">
                {matchedPairIds.size}/{activity.pairs.length} cặp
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
              className="h-full rounded-full bg-info"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            />
          </div>
        </div>

        {/* Dải phản hồi động */}
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              key={`${feedback.tone}-${feedback.title}-${attemptCount}`}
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

        {/* Bảng 2 cột ghép cặp rộng rãi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-start">
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-info px-1">
              {activity.leftColumnLabel}
            </p>
            <div className="space-y-2.5">
              {leftItems.map((item) => (
                <DraggableMatchCard
                  key={item.id}
                  dndId={`left:${item.id}`}
                  side="left"
                  itemId={item.id}
                  disabled={matchedPairIds.has(item.id)}
                  isSelected={selectedLeftId === item.id}
                  isError={errorLeftId === item.id}
                  shakeKey={shakeKey}
                  activeDragSide={activeDrag?.side ?? null}
                  onClick={() => handleLeftClick(item.id)}
                  content={item.prompt}
                  tierMeta={INTERACTIVE_TIER_META[item.tier]}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-1">
              {activity.rightColumnLabel}
            </p>
            <div className="space-y-2.5">
              {rightOptions.map((opt) => (
                <DraggableMatchCard
                  key={opt.id}
                  dndId={`right:${opt.id}`}
                  side="right"
                  itemId={opt.id}
                  disabled={Boolean(opt.pairId && matchedPairIds.has(opt.pairId))}
                  isSelected={selectedRightId === opt.id}
                  isError={errorRightId === opt.id}
                  shakeKey={shakeKey}
                  activeDragSide={activeDrag?.side ?? null}
                  onClick={() => handleRightClick(opt.id)}
                  content={opt.label}
                />
              ))}
            </div>
          </div>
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
        {activeDrag ? (
          <div className="rounded-2xl border-2 border-primary bg-card shadow-lg px-4 py-3 text-xs sm:text-sm font-semibold text-foreground opacity-95 max-w-sm">
            <LatexRenderer text={activeDrag.content} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
