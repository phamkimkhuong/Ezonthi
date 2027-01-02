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
import { Check, GripVertical, Link2, RotateCcw } from 'lucide-react';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { cn } from '@/utils/cn';
import type {
  InteractiveProgressRecord,
  MatchPairItem,
  MatchPairsActivity,
} from '../types';
import {
  getStarsFromAccuracy,
  getXpFromAccuracy,
  recordInteractiveCompletion,
  shuffleItems,
} from '../progress';
import { triggerCelebrationConfetti } from '../gameTheme';
import { playSound } from '../soundFx';
import { useGameTimer } from '../useGameTimer';
import {
  FeedbackDrawer,
  FloatingXpPop,
  GameHud,
  GameResultPanel,
  type GameHudControls,
} from './GameChrome';

export interface GameCompletionMeta {
  elapsedMs: number;
  bestStreak: number;
  earnedXp: number;
  record: InteractiveProgressRecord | null;
}

interface MatchPairsEngineProps {
  activity: MatchPairsActivity;
  hud?: GameHudControls;
  onComplete?: (accuracy: number, meta: GameCompletionMeta) => void;
  onReplay?: () => void;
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

interface WaveDef {
  leftItems: MatchPairItem[];
  rightOptions: RightOption[];
  pairIds: string[];
  distractorCount: number;
}

interface FeedbackState {
  tone: 'success' | 'error';
  title: string;
  detail: string;
}

const WAVE_SIZE = 4;

interface MatchTileProps {
  dndId: string;
  side: 'left' | 'right';
  itemId: string;
  isFlashingMatch: boolean;
  isSelected: boolean;
  isError: boolean;
  shakeKey: number;
  activeDragSide: 'left' | 'right' | null;
  onClick: () => void;
  content: string;
}

const MatchTile: React.FC<MatchTileProps> = ({
  dndId,
  side,
  itemId,
  isFlashingMatch,
  isSelected,
  isError,
  shakeKey,
  activeDragSide,
  onClick,
  content,
}) => {
  const { attributes, listeners, setNodeRef: setDragRef, isDragging } = useDraggable({
    id: dndId,
    disabled: isFlashingMatch,
    data: { side, itemId, content },
  });
  const canAcceptDrop = !isFlashingMatch && activeDragSide !== null && activeDragSide !== side;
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
      disabled={isFlashingMatch}
      layout
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={
        isError
          ? { opacity: 1, scale: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }
          : isFlashingMatch
            ? { opacity: 1, scale: [1, 1.05, 0.96], y: 0, x: 0 }
            : { opacity: 1, scale: 1, y: 0, x: 0 }
      }
      exit={{ opacity: 0, scale: 0.78, transition: { duration: 0.18, ease: 'easeIn' } }}
      whileHover={isFlashingMatch ? undefined : { y: -2 }}
      transition={{
        duration: isError ? 0.34 : isFlashingMatch ? 0.28 : 0.22,
        layout: { type: 'spring', stiffness: 360, damping: 28 },
      }}
      onClick={onClick}
      {...attributes}
      {...listeners}
      aria-pressed={isSelected}
      className={cn(
        'w-full min-h-[76px] sm:min-h-[82px] text-left rounded-2xl border-2 px-4 py-3 text-sm leading-snug transition-colors flex items-center touch-manipulation select-none shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        isFlashingMatch &&
          'border-success border-b-[4px] bg-success text-success-foreground cursor-default',
        !isFlashingMatch &&
          !isSelected &&
          !isError &&
          !(canAcceptDrop && isOver) &&
          side === 'left' &&
          'border-info/35 border-b-[5px] bg-info/[0.05] hover:border-info hover:bg-info/[0.1] text-foreground cursor-pointer active:translate-y-0.5 active:border-b-2',
        !isFlashingMatch &&
          !isSelected &&
          !isError &&
          !(canAcceptDrop && isOver) &&
          side === 'right' &&
          'border-border border-b-[5px] bg-card hover:border-primary/55 hover:bg-primary/[0.05] text-foreground cursor-pointer active:translate-y-0.5 active:border-b-2',
        isSelected &&
          'border-primary border-b-[5px] bg-primary/15 text-foreground ring-2 ring-primary/30 scale-[1.01] cursor-pointer',
        canAcceptDrop &&
          isOver &&
          'border-primary border-dashed border-b-[5px] bg-primary/15 text-foreground scale-[1.02]',
        isError &&
          'border-destructive border-b-[5px] bg-destructive/15 text-destructive cursor-pointer',
        isDragging && 'opacity-30'
      )}
    >
      <div className="flex items-center justify-between gap-2.5 w-full">
        <div className="flex items-center gap-2 min-w-0">
          {!isFlashingMatch && (
            <GripVertical
              size={14}
              className="text-muted-foreground/45 shrink-0 hidden sm:block"
              aria-hidden="true"
            />
          )}
          <div className="min-w-0 font-bold">
            <LatexRenderer text={content} />
          </div>
        </div>
        {isFlashingMatch && <Check size={20} strokeWidth={3} className="shrink-0" />}
      </div>
    </motion.button>
  );
};

export const MatchPairsEngine: React.FC<MatchPairsEngineProps> = ({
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
  const [waveIndex, setWaveIndex] = useState(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [flashingPairIds, setFlashingPairIds] = useState<Set<string>>(() => new Set());
  const [clearedPairIds, setClearedPairIds] = useState<Set<string>>(() => new Set());
  const [missedPairIds, setMissedPairIds] = useState<Set<string>>(() => new Set());
  const [attemptCount, setAttemptCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xpBurstKey, setXpBurstKey] = useState(0);
  const [lastXpGain, setLastXpGain] = useState(10);
  const [shakeKey, setShakeKey] = useState(0);
  const [errorLeftId, setErrorLeftId] = useState<string | null>(null);
  const [errorRightId, setErrorRightId] = useState<string | null>(null);
  const [activeDrag, setActiveDrag] = useState<{
    side: 'left' | 'right';
    content: string;
  } | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [recordedRound, setRecordedRound] = useState(-1);
  const [isNewBestTime, setIsNewBestTime] = useState(false);
  const errorTimerRef = useRef<number | null>(null);
  const matchTimersRef = useRef<number[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 140, tolerance: 6 } }),
    useSensor(KeyboardSensor)
  );

  const pairById = useMemo(
    () => new Map<string, MatchPairItem>(activity.pairs.map((p) => [p.id, p])),
    [activity.pairs]
  );

  // Chia đợt tối đa 4 cặp để toàn bộ bàn ghép nằm gọn 1 màn hình, KHÔNG phải cuộn dài
  const waves = useMemo<WaveDef[]>(() => {
    const shuffledPairs = shuffleItems(activity.pairs);
    const shuffledDistractors = shuffleItems(activity.distractors);
    const chunks: MatchPairItem[][] = [];
    for (let i = 0; i < shuffledPairs.length; i += WAVE_SIZE) {
      chunks.push(shuffledPairs.slice(i, i + WAVE_SIZE));
    }
    if (chunks.length === 0) return [];

    // Phân bổ thẻ nhiễu đều các đợt (tối đa 1 thẻ nhiễu/đợt đầu, phần dư dồn vào đợt cuối)
    return chunks.map((chunk, idx) => {
      const distForWave =
        chunks.length === 1
          ? shuffledDistractors
          : idx < chunks.length - 1
            ? shuffledDistractors.slice(idx, idx + 1)
            : shuffledDistractors.slice(chunks.length - 1);
      const rightCombined: RightOption[] = [
        ...chunk.map((p) => ({ id: `pair-${p.id}`, label: p.match, pairId: p.id })),
        ...distForWave.map((d) => ({ id: `dist-${d.id}`, label: d.label, pairId: null })),
      ];
      return {
        leftItems: chunk,
        rightOptions: shuffleItems(rightCombined),
        pairIds: chunk.map((p) => p.id),
        distractorCount: distForWave.length,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activity.id, roundSeed]);

  const currentWave = waves[waveIndex] ?? null;
  const rightById = useMemo(
    () => new Map((currentWave?.rightOptions ?? []).map((r) => [r.id, r])),
    [currentWave]
  );

  const clearAllTimers = () => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
    for (const id of matchTimersRef.current) {
      window.clearTimeout(id);
    }
    matchTimersRef.current = [];
  };

  useEffect(() => {
    clearAllTimers();
    setWaveIndex(0);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setFlashingPairIds(new Set());
    setClearedPairIds(new Set());
    setMissedPairIds(new Set());
    setAttemptCount(0);
    setStreak(0);
    setBestStreak(0);
    setXpBurstKey(0);
    setErrorLeftId(null);
    setErrorRightId(null);
    setActiveDrag(null);
    setFeedback(null);
    setRecordedRound(-1);
    setIsNewBestTime(false);
    return clearAllTimers;
  }, [activity.id]);

  useEffect(() => clearAllTimers, []);

  // Tự chuyển sang đợt tiếp theo ngay khi đợt hiện tại sạch bóng
  useEffect(() => {
    if (!currentWave || waveIndex >= waves.length - 1) return;
    const waveCleared = currentWave.pairIds.every((id) => clearedPairIds.has(id));
    if (waveCleared) {
      playSound('pop', streak);
      setSelectedLeftId(null);
      setSelectedRightId(null);
      setErrorLeftId(null);
      setErrorRightId(null);
      setWaveIndex((prev) => prev + 1);
    }
  }, [currentWave, waveIndex, waves.length, clearedPairIds, streak]);

  const totalMatched = clearedPairIds.size;
  const isCompleted = activity.pairs.length > 0 && totalMatched === activity.pairs.length;

  const { elapsedMs } = useGameTimer(
    !isCompleted && activity.pairs.length > 0,
    `${activity.id}-${roundSeed}`
  );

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

  const evaluateMatch = (leftId: string, rightId: string) => {
    const pair = pairById.get(leftId);
    const right = rightById.get(rightId);
    if (!pair || !right) return;
    if (clearedPairIds.has(leftId) || flashingPairIds.has(leftId)) return;
    if (right.pairId && (clearedPairIds.has(right.pairId) || flashingPairIds.has(right.pairId))) {
      return;
    }

    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
    setAttemptCount((prev) => prev + 1);
    setSelectedLeftId(null);
    setSelectedRightId(null);

    if (right.pairId === leftId) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((best) => Math.max(best, nextStreak));
      playSound('correct', nextStreak);

      const gain = nextStreak >= 5 ? 20 : nextStreak >= 3 ? 15 : 10;
      setLastXpGain(gain);
      setXpBurstKey((prev) => prev + 1);

      setFlashingPairIds((prev) => {
        const next = new Set(prev);
        next.add(leftId);
        return next;
      });
      setErrorLeftId(null);
      setErrorRightId(null);
      setFeedback({
        tone: 'success',
        title: 'Khớp cặp!',
        detail: pair.explanation,
      });

      const tid = window.setTimeout(() => {
        setFlashingPairIds((prev) => {
          const next = new Set(prev);
          next.delete(leftId);
          return next;
        });
        setClearedPairIds((prev) => {
          const next = new Set(prev);
          next.add(leftId);
          return next;
        });
      }, 340);
      matchTimersRef.current.push(tid);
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
    if (clearedPairIds.has(leftId) || flashingPairIds.has(leftId)) return;
    if (selectedRightId) {
      evaluateMatch(leftId, selectedRightId);
      return;
    }
    playSound('click');
    setSelectedLeftId((prev) => (prev === leftId ? null : leftId));
  };

  const handleRightClick = (rightId: string) => {
    const right = rightById.get(rightId);
    if (
      !right ||
      (right.pairId && (clearedPairIds.has(right.pairId) || flashingPairIds.has(right.pairId)))
    ) {
      return;
    }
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
    clearAllTimers();
    setWaveIndex(0);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setFlashingPairIds(new Set());
    setClearedPairIds(new Set());
    setMissedPairIds(new Set());
    setAttemptCount(0);
    setStreak(0);
    setBestStreak(0);
    setXpBurstKey(0);
    setErrorLeftId(null);
    setErrorRightId(null);
    setActiveDrag(null);
    setFeedback(null);
    setIsNewBestTime(false);
    setRoundSeed((prev) => prev + 1);
  };

  const progressPct =
    activity.pairs.length > 0
      ? Math.round(((totalMatched + flashingPairIds.size) / activity.pairs.length) * 100)
      : 0;

  if (isCompleted) {
    const missedPairs = activity.pairs
      .filter((p) => missedPairIds.has(p.id))
      .map((p) => ({
        id: p.id,
        primary: p.prompt,
        answerLabel: p.match,
        explanation: p.explanation,
      }));

    return (
      <div className="space-y-4">
        <GameHud
          title={activity.title}
          progressPct={100}
          progressLabel={`${activity.pairs.length}/${activity.pairs.length}`}
          streak={0}
          elapsedMs={elapsedMs}
          accentBarClass="bg-success"
          hud={hud}
        />
        <GameResultPanel
          headline={
            accuracy === 100
              ? 'Ghép chuẩn tuyệt đối!'
              : accuracy >= 80
                ? 'Phản xạ rất nhanh!'
                : 'Đã hoàn thành lượt ghép!'
          }
          subline={`Khớp đủ ${activity.pairs.length} cặp sau ${attemptCount} lần thử · chơi lại để phá kỷ lục thời gian.`}
          accuracy={accuracy}
          earnedStars={earnedStars}
          earnedXp={earnedXp}
          bestStreak={bestStreak}
          elapsedMs={elapsedMs}
          isNewBestTime={isNewBestTime}
          missedItems={missedPairs}
          missedHeading="Ôn lại các cặp vừa nhầm"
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

  const visibleLeft = (currentWave?.leftItems ?? []).filter((it) => !clearedPairIds.has(it.id));
  const visibleRight = (currentWave?.rightOptions ?? []).filter(
    (opt) => !(opt.pairId && clearedPairIds.has(opt.pairId))
  );

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveDrag(null)}
    >
      <div className="space-y-4">
        <FloatingXpPop burstKey={xpBurstKey} xp={lastXpGain} combo={streak} />

        <GameHud
          title={activity.title}
          progressPct={progressPct}
          progressLabel={`${totalMatched + flashingPairIds.size}/${activity.pairs.length}`}
          streak={streak}
          elapsedMs={elapsedMs}
          accentBarClass="bg-info"
          hud={hud}
        />

        {/* Thanh thông tin đợt gọn 1 dòng */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted-foreground px-0.5">
          <span className="inline-flex items-center gap-1.5">
            <Link2 size={14} className="text-info shrink-0" />
            Chọn 2 thẻ hoặc kéo ghép
            {currentWave && currentWave.distractorCount > 0 && (
              <span className="text-muted-foreground/80">
                (có {currentWave.distractorCount} thẻ nhiễu)
              </span>
            )}
          </span>
          <div className="flex items-center gap-3">
            {waves.length > 1 && (
              <span className="rounded-full bg-info/15 text-info px-2.5 py-0.5 text-[11px] font-bold tabular-nums">
                Đợt {waveIndex + 1}/{waves.length}
              </span>
            )}
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            >
              <RotateCcw size={12} /> Làm lại
            </button>
          </div>
        </div>

        {/* Bàn Match Rush gọn trọn 1 màn hình: tối đa 4 cặp / đợt, ghép đúng là tan biến */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${roundSeed}-wave-${waveIndex}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-5 items-start"
          >
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-info px-1">
                <LatexRenderer text={activity.leftColumnLabel} />
              </p>
              <div className="space-y-2.5">
                <AnimatePresence mode="popLayout">
                  {visibleLeft.map((item) => (
                    <MatchTile
                      key={item.id}
                      dndId={`left:${item.id}`}
                      side="left"
                      itemId={item.id}
                      isFlashingMatch={flashingPairIds.has(item.id)}
                      isSelected={selectedLeftId === item.id}
                      isError={errorLeftId === item.id}
                      shakeKey={shakeKey}
                      activeDragSide={activeDrag?.side ?? null}
                      onClick={() => handleLeftClick(item.id)}
                      content={item.prompt}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-1">
                <LatexRenderer text={activity.rightColumnLabel} />
              </p>
              <div className="space-y-2.5">
                <AnimatePresence mode="popLayout">
                  {visibleRight.map((opt) => (
                    <MatchTile
                      key={opt.id}
                      dndId={`right:${opt.id}`}
                      side="right"
                      itemId={opt.id}
                      isFlashingMatch={Boolean(opt.pairId && flashingPairIds.has(opt.pairId))}
                      isSelected={selectedRightId === opt.id}
                      isError={errorRightId === opt.id}
                      shakeKey={shakeKey}
                      activeDragSide={activeDrag?.side ?? null}
                      onClick={() => handleRightClick(opt.id)}
                      content={opt.label}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Phản hồi gọn ở đáy — không xô đẩy lưới thẻ phía trên */}
        <AnimatePresence mode="wait">
          {feedback && (
            <FeedbackDrawer
              key={`${feedback.tone}-${attemptCount}`}
              tone={feedback.tone}
              title={feedback.title}
              detail={feedback.detail}
            />
          )}
        </AnimatePresence>
      </div>

      <DragOverlay>
        {activeDrag ? (
          <div className="rounded-2xl border-2 border-primary bg-card shadow-2xl px-4 py-3.5 text-sm font-bold text-foreground opacity-95 max-w-sm rotate-2 scale-105">
            <LatexRenderer text={activeDrag.content} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
